import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, deleteUser, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore, doc, setDoc, updateDoc, getDoc, collection, addDoc, onSnapshot, query, where, serverTimestamp, orderBy, runTransaction, getDocs, writeBatch, deleteDoc, limit, arrayUnion, Bytes } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBkKnVX0kStBOrujGMFA_mUCmQmt2P245g",
  authDomain: "mochi-9e33a.firebaseapp.com",
  projectId: "mochi-9e33a",
  storageBucket: "mochi-9e33a.firebasestorage.app",
  messagingSenderId: "1019141628721",
  appId: "1:1019141628721:web:0c7d4b73b0f993e7390610"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Keep users signed in across app restarts until they explicitly log out.
setPersistence(auth, browserLocalPersistence).catch(() => {});

// ─── AUTH ───────────────────────────────────────────────
export const fbRegister = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);
export const fbLogin = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);
export const fbLogout = () => { fotosVistas.clear(); return signOut(auth); };
export const fbOnAuthChange = (cb) => onAuthStateChanged(auth, cb);
export const fbDeleteCurrentUser = () =>
  auth.currentUser ? deleteUser(auth.currentUser) : Promise.resolve();

const deleteByCoupleCode = async (collectionName, coupleCode) => {
  while (true) {
    const q = query(
      collection(db, collectionName),
      where("coupleCode", "==", coupleCode),
      limit(200)
    );
    const snap = await getDocs(q);
    if (snap.empty) break;

    const batch = writeBatch(db);
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();

    if (snap.size < 200) break;
  }
};

// Cleanup Firestore data before deleting the authenticated account.
// - Owner: removes couple-scoped documents and the code document.
// - Partner: only unlinks partner slot from code to avoid deleting the owner's data.
export const fbCleanupBeforeAccountDelete = async ({ uid, code, isOwner }) => {
  if (!uid) return;

  // El perfil y el código van al final: las reglas los usan para comprobar que
  // esta persona es parte de la pareja y puede borrar lo demás.
  const borrarPerfil = () => Promise.allSettled([
    deleteDoc(doc(db, "users", uid)),
    deleteDoc(doc(db, "progress", uid)),
  ]);

  if (!code) { await borrarPerfil(); return; }

  if (isOwner) {
    await borrarSobres(uid).catch(() => {});
    await siHayPermisoDeFotos(() => deleteByCoupleCode("momentoFotos", code));

    const coupleCollections = [
      "messages",
      "gratitud",
      "momentos",
      "conoce",
      "lessons",
      "burbuja",
      "notifs",
      "streakInteractions",
      "ventanitas",
    ];

    for (const name of coupleCollections) {
      await deleteByCoupleCode(name, code);
    }
    await Promise.allSettled([
      deleteDoc(doc(db, "bamboo", code)),
      deleteDoc(doc(db, "garden", code)),
      deleteDoc(doc(db, "tests", code)),
      deleteDoc(doc(db, "streaks", code)),
    ]);
    await Promise.allSettled([deleteDoc(doc(db, "codes", code))]);
    await borrarPerfil();
    return;
  }

  await siHayPermisoDeFotos(() => borrarFotosDe(uid, code));

  const codeRef = doc(db, "codes", code);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(codeRef);
    if (!snap.exists()) return;

    const data = snap.data() || {};
    if (data.partnerUid && data.partnerUid !== uid) return;

    const ownerName = String(data.names || "Nosotros").split(" & ")[0].trim() || "Nosotros";
    tx.set(codeRef, {
      partnerUid: null,
      partnerEmail: null,
      names: `${ownerName} & ?`,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  });
  await borrarPerfil();
};

// ─── USER PROFILE ──────────────────────────────────────
export const fbSaveUser = (uid, data) =>
  setDoc(doc(db, "users", uid), data, { merge: true });
export const fbGetUser = async (uid) => {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
};

// ─── COUPLE CODES ──────────────────────────────────────
export const fbSaveCode = (code, data) =>
  setDoc(doc(db, "codes", code), data, { merge: true });
export const fbGetCode = async (code) => {
  const snap = await getDoc(doc(db, "codes", code));
  return snap.exists() ? snap.data() : null;
};
export const fbListenCode = (code, cb) => {
  if (!code) return () => {};
  return onSnapshot(doc(db, "codes", code), (snap) => {
    cb(snap.exists() ? snap.data() : null);
  }, () => cb(null));
};

export const fbFindCodeByUid = async (uid) => {
  if (!uid) return null;

  const ownerQ = query(collection(db, "codes"), where("ownerUid", "==", uid), limit(1));
  const ownerSnap = await getDocs(ownerQ);
  if (!ownerSnap.empty) {
    const d = ownerSnap.docs[0];
    return { code: d.id, ...(d.data() || {}) };
  }

  const partnerQ = query(collection(db, "codes"), where("partnerUid", "==", uid), limit(1));
  const partnerSnap = await getDocs(partnerQ);
  if (!partnerSnap.empty) {
    const d = partnerSnap.docs[0];
    return { code: d.id, ...(d.data() || {}) };
  }

  return null;
};

// Create an owner code only when it does not already exist.
export const fbCreateCodeOwner = async (code, data) => {
  const ref = doc(db, "codes", code);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists()) throw new Error("CODE_TAKEN");
    tx.set(ref, { ...data, updatedAt: serverTimestamp() }, { merge: false });
    return { code, ...data };
  });
};

// Claim partner slot atomically, preventing accidental overwrite by a third account.
// Note: Using getDoc + setDoc instead of runTransaction to avoid permission issues
// with unauthenticated users trying to join.
export const fbClaimPartnerCode = async (code, partner) => {
  const ref = doc(db, "codes", code);
  
  // First, read the document (con sesión, y solo si el lugar sigue libre)
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error("CODE_NOT_FOUND");

  const data = snap.data() || {};
  if (data.ownerUid && data.ownerUid === partner.partnerUid) throw new Error("CODE_OWN");
  if (data.partnerUid && data.partnerUid !== partner.partnerUid) {
    throw new Error("CODE_ALREADY_LINKED");
  }

  const ownerName = String(data.names || "?").split(" & ")[0].trim() || "?";
  const partnerName = String(partner.partnerName || "?").trim() || "?";
  const names = `${ownerName} & ${partnerName}`;

  // Then, write the update (this will be allowed by the rules for new partners)
  await setDoc(ref, {
    names,
    partnerEmail: partner.partnerEmail,
    partnerUid: partner.partnerUid,
    updatedAt: serverTimestamp(),
  }, { merge: true });

  return {
    ...data,
    names,
    ownerUid: data.ownerUid || null,
    since: data.since || "Juntos desde hoy",
  };
};

// ─── INVITACIÓN CON SOBRECITO ──────────────────────────
// Quien tenga el enlace puede leerlo hasta que la pareja se une (firestore.rules). Solo lleva la frase, el nombre y el código.
export const fbGuardarSobre = (llave, { code, uid, nombre, frase }) =>
  setDoc(doc(db, "invitaciones", llave), { code, ownerUid: uid, nombre, frase, createdAt: serverTimestamp() });
// null = no existe o ya se usó; si no hay internet, truena
export const fbLeerSobre = async (llave) => {
  try {
    const snap = await getDoc(doc(db, "invitaciones", llave));
    return snap.exists() ? snap.data() : null;
  } catch (e) {
    if (e?.code === "permission-denied") return null;
    throw e;
  }
};
const borrarSobres = async (uid) => {
  const snap = await getDocs(query(collection(db, "invitaciones"), where("ownerUid", "==", uid), limit(200)));
  await Promise.allSettled(snap.docs.map(d => deleteDoc(d.ref)));
};

// ─── PROGRESS ──────────────────────────────────────────
export const fbSaveProgress = (uid, data) =>
  setDoc(doc(db, "progress", uid), { ...data, updatedAt: serverTimestamp() }, { merge: true });
export const fbGetProgress = async (uid) => {
  const snap = await getDoc(doc(db, "progress", uid));
  return snap.exists() ? snap.data() : null;
};

// ─── MESSAGES ──────────────────────────────────────────
export const fbSendMessage = (coupleCode, msg) =>
  addDoc(collection(db, "messages"), { ...msg, coupleCode, createdAt: serverTimestamp() });

export const fbListenMessages = (coupleCode, cb) => {
  const q = query(collection(db, "messages"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, (snap) => {
    const msgs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    msgs.sort((a, b) => {
      const aTime = a?.time ? new Date(a.time).getTime() : 0;
      const bTime = b?.time ? new Date(b.time).getTime() : 0;
      return bTime - aTime;
    });
    cb(msgs);
  }, () => {
    cb(null);
  });
};

// ─── RELATIONSHIP TEST ─────────────────────────────────
export const fbSaveTestAnswers = (coupleCode, who, scores) =>
  setDoc(doc(db, "tests", coupleCode), { [who]: scores, [`${who}Done`]: true, updatedAt: serverTimestamp() }, { merge: true });
export const fbGetTest = async (coupleCode) => {
  const snap = await getDoc(doc(db, "tests", coupleCode));
  return snap.exists() ? snap.data() : null;
};
export const fbListenTest = (coupleCode, cb) => {
  return onSnapshot(doc(db, "tests", coupleCode), snap => {
    cb(snap.exists() ? snap.data() : null);
  }, () => {
    cb(null);
  });
};
export const fbResetTest = (coupleCode) =>
  setDoc(doc(db, "tests", coupleCode), { owner: {}, partner: {}, ownerDone: false, partnerDone: false }, { merge: true });

// ─── EXERCISE SESSIONS ─────────────────────────────────
export const fbListenExSession = (coupleCode, exId, cb) => {
  return onSnapshot(doc(db, "exSessions", `${coupleCode}_${exId}`), snap => {
    cb(snap.exists() ? snap.data() : null);
  }, () => {
    cb(null);
  });
};
export const fbSendExMessage = (coupleCode, exId, msgData) =>
  setDoc(doc(db, "exSessions", `${coupleCode}_${exId}`), {
    coupleCode,
    messages: msgData.messages || [],
    step: msgData.step,
    starterRole: msgData.starterRole,
    updatedAt: serverTimestamp()
  }, { merge: true });
export const fbStartExSession = (coupleCode, exId, totalSteps, starterRole) =>
  setDoc(doc(db, "exSessions", `${coupleCode}_${exId}`), {
    coupleCode,
    messages: [], step: 0, totalSteps, done: false, starterRole, startedAt: serverTimestamp()
  }, { merge: true });
export const fbCompleteExSession = (coupleCode, exId) =>
  setDoc(doc(db, "exSessions", `${coupleCode}_${exId}`), { coupleCode, done: true }, { merge: true });

// ─── SHARED BAMBOO (couple bank) ──────────────────────
export const fbListenBamboo = (coupleCode, cb) => {
  return onSnapshot(doc(db, "bamboo", coupleCode), snap => {
    cb(snap.exists() ? (snap.data().total || 0) : null);
  }, () => cb(null));
};
export const fbAddBamboo = (coupleCode, amount) =>
  setDoc(doc(db, "bamboo", coupleCode), {
    total: amount, updatedAt: serverTimestamp()
  }, { merge: false });
export const fbGetBamboo = async (coupleCode) => {
  const snap = await getDoc(doc(db, "bamboo", coupleCode));
  return snap.exists() ? (snap.data().total || 0) : 0;
};
// Increment bamboo with a Firestore transaction to avoid lost updates.
export const fbIncrementBamboo = async (coupleCode, delta) => {
  const ref = doc(db, "bamboo", coupleCode);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const current = snap.exists() ? (snap.data().total || 0) : 0;
    const newTotal = Math.max(0, current + delta);
    tx.set(ref, { total: newTotal, updatedAt: serverTimestamp() }, { merge: true });
    return newTotal;
  });
};

// Spend bamboo atomically; throws "INSUFFICIENT_BAMBOO" when funds are not enough.
export const fbSpendBamboo = async (coupleCode, amount) => {
  const ref = doc(db, "bamboo", coupleCode);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const current = snap.exists() ? (snap.data().total || 0) : 0;
    if (current < amount) throw new Error("INSUFFICIENT_BAMBOO");
    const newTotal = current - amount;
    tx.set(ref, { total: newTotal, updatedAt: serverTimestamp() }, { merge: true });
    return newTotal;
  });
};

// ─── SHARED GARDEN STATE ──────────────────────────────
export const fbSaveGardenState = (coupleCode, data) =>
  setDoc(doc(db, "garden", coupleCode), {
    ...data,
    coupleCode,
    updatedAt: serverTimestamp()
  }, { merge: true });

export const fbListenGardenState = (coupleCode, cb) =>
  onSnapshot(doc(db, "garden", coupleCode), snap => {
    cb(snap.exists() ? snap.data() : null);
  }, () => cb(null));

export const fbPurchaseGardenUpdate = async (coupleCode, amount, data) => {
  const bambooRef = doc(db, "bamboo", coupleCode);
  const gardenRef = doc(db, "garden", coupleCode);
  return runTransaction(db, async (tx) => {
    const bambooSnap = await tx.get(bambooRef);
    const current = bambooSnap.exists() ? (bambooSnap.data().total || 0) : 0;
    if (current < amount) throw new Error("INSUFFICIENT_BAMBOO");
    const newTotal = current - amount;
    tx.set(bambooRef, { total: newTotal, updatedAt: serverTimestamp() }, { merge: true });
    tx.set(gardenRef, {
      ...data,
      coupleCode,
      updatedAt: serverTimestamp()
    }, { merge: true });
    return newTotal;
  });
};

// Deshace el paso al Jardín Mochi una sola vez por pareja: `ajuste(g)` recibe el documento
// del jardín y dice cuánto bambú sumar (o restar). El saldo nunca queda negativo.
export const fbRevertirJardinMochi = async (coupleCode, ajuste) => {
  const bambooRef = doc(db, "bamboo", coupleCode);
  const gardenRef = doc(db, "garden", coupleCode);
  return runTransaction(db, async (tx) => {
    const gardenSnap = await tx.get(gardenRef);
    const bambooSnap = await tx.get(bambooRef);
    const g = gardenSnap.exists() ? gardenSnap.data() : {};
    if (!g.jm?.v || g.jm.revertido) return null;
    const delta = ajuste(g);
    const total = Math.max(0, (bambooSnap.exists() ? (bambooSnap.data().total || 0) : 0) + delta);
    tx.set(bambooRef, { total, updatedAt: serverTimestamp() }, { merge: true });
    tx.set(gardenRef, { jm: { ...g.jm, revertido: true }, updatedAt: serverTimestamp() }, { merge: true });
    return { delta, total };
  });
};

// Quita las flores retiradas de la tienda y devuelve su bambú en un solo paso: `calcular(g)` recibe
// el documento del jardín. Si la pareja ya lo hizo desde su teléfono, no encuentra nada y regresa null.
export const fbDevolverFlores = async (coupleCode, calcular) => {
  const bambooRef = doc(db, "bamboo", coupleCode);
  const gardenRef = doc(db, "garden", coupleCode);
  return runTransaction(db, async (tx) => {
    const gardenSnap = await tx.get(gardenRef);
    const bambooSnap = await tx.get(bambooRef);
    const r = gardenSnap.exists() ? calcular(gardenSnap.data()) : null;
    if (!r) return null;
    const total = (bambooSnap.exists() ? (bambooSnap.data().total || 0) : 0) + r.bambu;
    tx.set(bambooRef, { total, updatedAt: serverTimestamp() }, { merge: true });
    tx.set(gardenRef, { garden: r.quitadas, updatedAt: serverTimestamp() }, { merge: true });
    return { ...r, total };
  });
};

// ─── ÁLBUM DE ESTAMPAS (Logros) ───────────────────────
// Vive en el documento del jardín; merge conserva lo que pegó la pareja.
export const fbPegarEstampa = (coupleCode, id, nivel) =>
  setDoc(doc(db, "garden", coupleCode), { coupleCode, album: { pegadas: { [id]: nivel } }, updatedAt: serverTimestamp() }, { merge: true });

// Entrega el premio de una página una sola vez: `calcular(g)` recibe el documento del jardín.
// null = la pareja ya lo recogió desde su teléfono.
export const fbRecogerPremioAlbum = async (coupleCode, paginaId, calcular) => {
  const bambooRef = doc(db, "bamboo", coupleCode);
  const gardenRef = doc(db, "garden", coupleCode);
  return runTransaction(db, async (tx) => {
    const gardenSnap = await tx.get(gardenRef);
    const bambooSnap = await tx.get(bambooRef);
    const r = calcular(gardenSnap.exists() ? gardenSnap.data() : {});
    if (!r) return null;
    if (r.bambu) tx.set(bambooRef, { total: (bambooSnap.exists() ? (bambooSnap.data().total || 0) : 0) + r.bambu, updatedAt: serverTimestamp() }, { merge: true });
    tx.set(gardenRef, { coupleCode, album: { premios: { [paginaId]: true } }, ...(r.item ? { garden: { [r.item]: true } } : {}), updatedAt: serverTimestamp() }, { merge: true });
    return r;
  });
};

// Entrega los regalos de las lecciones una sola vez por pareja: `calcular(g)` recibe el documento del jardín.
// null = ya llegaron (desde el otro teléfono).
export const fbEntregarRegalos = async (coupleCode, calcular) => {
  const bambooRef = doc(db, "bamboo", coupleCode);
  const gardenRef = doc(db, "garden", coupleCode);
  return runTransaction(db, async (tx) => {
    const gardenSnap = await tx.get(gardenRef);
    const bambooSnap = await tx.get(bambooRef);
    const r = calcular(gardenSnap.exists() ? gardenSnap.data() : {});
    if (!r) return null;
    if (r.bambu) tx.set(bambooRef, { total: (bambooSnap.exists() ? (bambooSnap.data().total || 0) : 0) + r.bambu, updatedAt: serverTimestamp() }, { merge: true });
    tx.set(gardenRef, { coupleCode, album: { regalos: r.entregados }, ...(Object.keys(r.garden).length ? { garden: r.garden } : {}), updatedAt: serverTimestamp() }, { merge: true });
    return r;
  });
};

// ─── GRATITUD (synced entries) ─────────────────────────
export const fbAddGratitud = (coupleCode, entry) =>
  addDoc(collection(db, "gratitud"), { ...entry, coupleCode, createdAt: serverTimestamp() });
export const fbSaveGratitudEntry = (entryId, coupleCode, data) =>
  setDoc(doc(db, "gratitud", entryId), { ...data, coupleCode, updatedAt: serverTimestamp() }, { merge: true });
export const fbListenGratitud = (coupleCode, cb) => {
  const q = query(collection(db, "gratitud"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    cb(items);
  }, () => cb([]));
};

// ─── MOMENTOS (synced entries) ─────────────────────────
export const fbAddMomento = (coupleCode, entry) =>
  addDoc(collection(db, "momentos"), { ...entry, coupleCode, createdAt: serverTimestamp() });
export const fbListenMomentos = (coupleCode, cb) => {
  const q = query(collection(db, "momentos"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    // Si la pareja quitó una foto, se olvida aquí también (y si luego agrega otra, se baja la nueva)
    items.forEach(m => { if (!m.tieneFoto) fotosVistas.delete(m.id); });
    cb(items);
  }, () => cb([]));
};

// ─── FOTOS DE MOMENTOS ─────────────────────────────────
// Cada foto (unos 50 KB) vive aparte, en momentoFotos/{id del momento}, y se descarga solo al verse.
// El momento únicamente lleva la marca `tieneFoto`.
const fotosVistas = new Map(); // id del momento → promesa con la foto; se vacía al cerrar sesión
export const recordarFotoMomento = (momentoId, foto) => fotosVistas.set(String(momentoId), Promise.resolve(foto));

const guardarConFoto = async (ref, datos, opciones, coupleCode, foto, uid) => {
  const batch = writeBatch(db);
  batch.set(ref, { ...datos, tieneFoto: true, coupleCode }, opciones);
  batch.set(doc(db, "momentoFotos", ref.id), {
    coupleCode,
    autorUid: uid,
    foto: Bytes.fromBase64String(foto.slice(foto.indexOf(",") + 1)),
    createdAt: serverTimestamp(),
  });
  recordarFotoMomento(ref.id, foto);
  try {
    await batch.commit();
  } catch (e) {
    fotosVistas.delete(ref.id);
    throw e;
  }
};

export const fbAddMomentoConFoto = (coupleCode, entry, foto, uid) =>
  guardarConFoto(doc(collection(db, "momentos")), { ...entry, createdAt: serverTimestamp() }, {}, coupleCode, foto, uid);

// Foto para un momento que ya estaba guardado
export const fbAgregarFotoMomento = (momentoId, coupleCode, foto, uid) =>
  guardarConFoto(doc(db, "momentos", momentoId), { updatedAt: serverTimestamp() }, { merge: true }, coupleCode, foto, uid);

export const fbGetFotoMomento = (momentoId) => {
  const id = String(momentoId);
  if (!fotosVistas.has(id)) {
    const pedido = getDoc(doc(db, "momentoFotos", id)).then(snap =>
      snap.exists() ? `data:image/jpeg;base64,${snap.data().foto.toBase64()}` : null);
    pedido.catch(() => fotosVistas.delete(id)); // si falló la red, se puede volver a intentar
    fotosVistas.set(id, pedido);
  }
  return fotosVistas.get(id);
};

export const fbQuitarFotoMomento = async (momentoId, coupleCode) => {
  const batch = writeBatch(db);
  batch.delete(doc(db, "momentoFotos", momentoId));
  batch.set(doc(db, "momentos", momentoId), { tieneFoto: false, coupleCode, updatedAt: serverTimestamp() }, { merge: true });
  await batch.commit();
  fotosVistas.delete(momentoId);
};

// Cuando se va quien se unió al jardín, se lleva sus fotos; los momentos se quedan con su pareja.
const borrarFotosDe = async (uid, coupleCode) => {
  const snap = await getDocs(query(collection(db, "momentoFotos"), where("coupleCode", "==", coupleCode), where("autorUid", "==", uid)));
  for (const d of snap.docs) await fbQuitarFotoMomento(d.id, coupleCode);
};

// Si las reglas de fotos aún no están publicadas no puede existir ninguna foto,
// así que ese "sin permiso" no debe impedir que alguien elimine su cuenta.
const siHayPermisoDeFotos = async (accion) => {
  try { await accion(); } catch (e) { if (e?.code !== "permission-denied") throw e; }
};

// ─── DIARIO PERSONAL (private — solo para el usuario) ─────────────────────────
export const fbAddDiarioEntry = (uid, entry) =>
  addDoc(collection(db, "diario"), { ...entry, uid, createdAt: serverTimestamp() });
export const fbUpdateDiarioEntry = (entryId, uid, data) =>
  setDoc(doc(db, "diario", entryId), { ...data, uid, updatedAt: serverTimestamp() }, { merge: true });
export const fbDeleteDiarioEntry = (entryId) =>
  deleteDoc(doc(db, "diario", entryId));
export const fbListenDiario = (uid, cb) => {
  const q = query(collection(db, "diario"), where("uid", "==", uid));
  return onSnapshot(q, snap => {
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    cb(items);
  }, () => cb([]));
};

// ─── CONOCETE (synced Q&A) ─────────────────────────────
export const fbSaveConoce = (coupleCode, key, data) =>
  setDoc(doc(db, "conoce", `${coupleCode}_${key}`), { ...data, coupleCode, key, updatedAt: serverTimestamp() }, { merge: true });
export const fbListenConoce = (coupleCode, cb) => {
  const q = query(collection(db, "conoce"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const map = {};
    snap.docs.forEach(d => { map[d.data().key] = d.data(); });
    cb(map);
  }, () => cb({}));
};

// ─── LESSONS (both must read) ─────────────────────────
export const fbSaveLessonRead = (coupleCode, lessonId, who) =>
  setDoc(doc(db, "lessons", `${coupleCode}_${lessonId}`), {
    coupleCode, lessonId, [who]: true, updatedAt: serverTimestamp()
  }, { merge: true });
// Respuestas compartibles de una semilla (mitad del mochi). Mismo documento que el "leído",
// así que no hacen falta reglas nuevas; merge conserva la mitad de la pareja.
export const fbSaveLessonRespuestas = (coupleCode, lessonId, who, respuestas) =>
  setDoc(doc(db, "lessons", `${coupleCode}_${lessonId}`), {
    coupleCode, lessonId, respuestas: { [who]: respuestas }, updatedAt: serverTimestamp()
  }, { merge: true });
export const fbListenLessons = (coupleCode, cb) => {
  const q = query(collection(db, "lessons"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const map = {};
    snap.docs.forEach(d => { map[d.data().lessonId] = d.data(); });
    cb(map);
  }, () => cb({}));
};

// ─── BURBUJA (synced agreements workflow) ─────────────
export const fbSaveBurbuja = (coupleCode, key, data) =>
  setDoc(doc(db, "burbuja", `${coupleCode}_${key}`), {
    ...data,
    coupleCode,
    key,
    updatedAt: serverTimestamp()
  }, { merge: true });

export const fbListenBurbuja = (coupleCode, cb) => {
  const q = query(collection(db, "burbuja"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const map = {};
    snap.docs.forEach(d => {
      const data = d.data();
      if (data?.key) map[data.key] = data;
    });
    cb(map);
  }, () => cb({}));
};

// ─── VENTANITAS (Semilla no.14) ─────────────────────────
// Solo las ENVIADAS viven aquí (las guardadas "solo para mí" están en progress/{uid}). Nunca se guarda si la
// pareja la abrió o la leyó, ni si quien la envió la ocultó. La pareja solo puede poner una de las tres respuestas.
export const fbCrearVentanita = (coupleCode, v) =>
  setDoc(doc(db, "ventanitas", v.id), { ...v, coupleCode });
export const fbResponderVentanita = (id, respuesta) =>
  updateDoc(doc(db, "ventanitas", id), { respuesta, respondidaEn: new Date().toISOString() });
export const fbListenVentanitas = (coupleCode, cb) => {
  const q = query(collection(db, "ventanitas"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => cb(snap.docs.map(d => ({ ...d.data(), id: d.id }))), () => cb([]));
};

// ─── NOTIFICATIONS ─────────────────────────────────────
export const fbSendNotif = (coupleCode, notif) =>
  addDoc(collection(db, "notifs"), { ...notif, coupleCode, createdAt: serverTimestamp(), read: false });
export const fbListenNotifs = (coupleCode, cb) => {
  const q = query(collection(db, "notifs"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    cb(items);
  }, () => cb([]));
};
export const fbMarkNotifRead = (notifId) =>
  setDoc(doc(db, "notifs", notifId), { read: true }, { merge: true });

// ─── STREAKS (daily interactions + summary profile) ───────────────
export const fbSaveStreakInteraction = (coupleCode, date, type, completed = true, extra = {}) =>
  setDoc(doc(db, "streakInteractions", `${coupleCode}_${date}_${type}`), {
    coupleCode,
    date,
    type,
    completed,
    ...extra,
    updatedAt: serverTimestamp()
  }, { merge: true });

export const fbListenStreakInteractions = (coupleCode, cb) => {
  const q = query(collection(db, "streakInteractions"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    cb(items);
  }, () => cb([]));
};

export const fbSaveStreakProfile = (coupleCode, data) =>
  setDoc(doc(db, "streaks", coupleCode), {
    ...data,
    coupleCode,
    updatedAt: serverTimestamp()
  }, { merge: true });

export const fbListenStreakProfile = (coupleCode, cb) =>
  onSnapshot(doc(db, "streaks", coupleCode), snap => {
    cb(snap.exists() ? snap.data() : null);
  }, () => cb(null));

// ─── DAILY SEED (Semilla del día) ─────────────────────
const dailyQuestionRef = (coupleCode, dateKey) =>
  doc(db, "dailyQuestions", `${coupleCode}_${dateKey}`);

export const fbGetDailyQuestion = async (coupleCode, dateKey) => {
  const snap = await getDoc(dailyQuestionRef(coupleCode, dateKey));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const fbListenDailyQuestion = (coupleCode, dateKey, cb) =>
  onSnapshot(dailyQuestionRef(coupleCode, dateKey), snap => {
    cb(snap.exists() ? { id: snap.id, ...snap.data() } : null);
  }, () => cb(null));

// Atomically create the daily question document if it doesn't exist.
export const fbCreateDailyQuestion = async (coupleCode, dateKey, { questionId, questionText, category }) => {
  const ref = dailyQuestionRef(coupleCode, dateKey);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists()) return { id: snap.id, ...snap.data() };
    const data = {
      coupleCode,
      date: dateKey,
      questionId,
      questionText,
      category: category || "general",
      answers: {},
      bambooEarned: 10,
      createdAt: serverTimestamp(),
    };
    tx.set(ref, data);
    return { id: ref.id, ...data };
  });
};

export const fbSaveDailyAnswer = async (coupleCode, dateKey, userId, role, text) => {
  const ref = dailyQuestionRef(coupleCode, dateKey);
  return updateDoc(ref, {
    coupleCode,
    [`answers.${role}`]: {
      userId,
      text,
      timestamp: serverTimestamp(),
    },
    updatedAt: serverTimestamp(),
  });
};

// ─── RAÍCES "NOSOTROS" (hábitos compartidos; los de "yo" viven en progress/{uid}) ───
export const fbSaveRaicesNos = (coupleCode, role, data) =>
  setDoc(doc(db, "raices", `${coupleCode}_${role}`), {
    ...data, coupleCode, role, updatedAt: serverTimestamp()
  }, { merge: true });

// La pareja marca "Lo noté" en mi documento
export const fbNotarRaiz = (coupleCode, role, fecha, habitoId) =>
  setDoc(doc(db, "raices", `${coupleCode}_${role}`), {
    coupleCode, role, notados: { [fecha]: arrayUnion(habitoId) }, updatedAt: serverTimestamp()
  }, { merge: true });

// Un hábito de semilla en la rutina "Nosotros" de mi pareja (también lo ve y decide en su teléfono)
export const fbAgregarRaizSemilla = (coupleCode, role, habito) =>
  setDoc(doc(db, "raices", `${coupleCode}_${role}`), {
    coupleCode, role, custom: arrayUnion(habito), seleccion: arrayUnion(habito.id), updatedAt: serverTimestamp()
  }, { merge: true });

export const fbListenRaicesNos = (coupleCode, cb) => {
  const q = query(collection(db, "raices"), where("coupleCode", "==", coupleCode));
  return onSnapshot(q, snap => {
    const map = {};
    snap.docs.forEach(d => { const data = d.data(); if (data?.role) map[data.role] = data; });
    cb(map);
  }, () => cb({}));
};

// ─── INVESTIGACIÓN (anónima) ──────────────────────────
// Documento con id al azar y sin uid, email ni código de pareja. Solo escritura:
// las reglas impiden leerlo desde la app. Ver src/logic/investigacion.js.
export const fbDonarInvestigacion = (donacion) =>
  addDoc(collection(db, "investigacion"), donacion);
