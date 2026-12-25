// "Eliminar cuenta" sin llevarse lo de la otra persona. Aprobado por Johana el 25 dic 2026.
// - Si la pareja sigue en el jardín: se borra lo privado de quien se va, los recuerdos se quedan
//   y el jardín se cierra (cerrado: true) para que nadie vuelva a entrar con el código anterior.
// - Si ya no queda nadie más: se borra todo.
// Recibe `db` para poder probarse contra el simulador de Firebase.
import { collection, deleteDoc, deleteField, doc, getDoc, getDocs, limit, query, runTransaction, serverTimestamp, updateDoc, where, writeBatch } from "firebase/firestore";

const LISTAS = ["momentoFotos", "messages", "gratitud", "momentos", "conoce", "lessons", "burbuja", "notifs", "streakInteractions", "ventanitas", "raices", "exSessions", "dailyQuestions"];
const UNICOS = ["bamboo", "garden", "tests", "streaks"];

const hay = v => typeof v === "string" && v !== "";
const ocupado = (datos, rol) => hay(datos[`${rol}Uid`]) || hay(datos[`${rol}Email`]);

// "owner", "partner" o null. El correo solo cuenta en códigos viejos sin uid, igual que en las reglas.
export const rolEnJardin = (datos, { uid, email }) =>
  ["owner", "partner"].find(rol => datos[`${rol}Uid`] === uid)
  || ["owner", "partner"].find(rol => !hay(datos[`${rol}Uid`]) && hay(email) && datos[`${rol}Email`] === email)
  || null;
export const quedaAlguien = (datos, rol) => ocupado(datos, rol === "owner" ? "partner" : "owner");

const deLaPareja = async (db, lista, code) => (await getDocs(query(collection(db, lista), where("coupleCode", "==", code)))).docs;

const borrarRefs = async (db, refs) => {
  for (let i = 0; i < refs.length; i += 200) {
    const lote = writeBatch(db);
    refs.slice(i, i + 200).forEach(ref => lote.delete(ref));
    await lote.commit();
  }
};

const borrarSuyos = async (db, lista, campo, uid) =>
  borrarRefs(db, (await getDocs(query(collection(db, lista), where(campo, "==", uid)))).docs.map(d => d.ref));

const borrarJardin = async (db, code) => {
  for (const lista of LISTAS) await borrarRefs(db, (await deLaPareja(db, lista, code)).map(d => d.ref));
  for (const lista of UNICOS) await deleteDoc(doc(db, lista, code));
  await deleteDoc(doc(db, "codes", code)); // al final: las reglas lo usan para saber quién puede borrar
};

// Se borra siempre: sus resultados de test, su rutina y los avisos que mandó
const borrarLoPrivado = async (db, { uid, code, rol }) => {
  const test = await getDoc(doc(db, "tests", code));
  if (test.exists()) await updateDoc(test.ref, { [rol]: deleteField(), [`${rol}Done`]: false });
  // Se busca antes: las reglas no dejan borrar un documento que no existe
  await borrarRefs(db, (await deLaPareja(db, "raices", code)).filter(d => d.id === `${code}_${rol}`).map(d => d.ref));
  const avisos = await deLaPareja(db, "notifs", code);
  await borrarRefs(db, avisos.filter(d => d.data().fromUid === uid).map(d => d.ref));
};

// Solo si lo pide: lo que escribió para los dos. Los acuerdos se quedan, porque son de ambos.
const borrarLoEscrito = async (db, { uid, email, code, rol }) => {
  const fotos = await deLaPareja(db, "momentoFotos", code);
  const fotosAjenas = new Set(fotos.filter(d => d.data().autorUid !== uid).map(d => d.id));
  const misFotos = fotos.filter(d => d.data().autorUid === uid);
  for (const d of await deLaPareja(db, "momentos", code)) {
    const mio = d.data().authorUid === uid;
    if (mio && !fotosAjenas.has(d.id)) await deleteDoc(d.ref);
    // El momento es suyo pero la foto la puso su pareja: se va el texto y se queda la foto
    else if (mio) await updateDoc(d.ref, { title: "Un momento", text: "", authorName: "", authorUid: null });
    else if (misFotos.some(f => f.id === d.id)) await updateDoc(d.ref, { tieneFoto: false });
  }
  await borrarRefs(db, misFotos.map(d => d.ref));

  const suyos = { messages: d => hay(email) && d.senderEmail === email, gratitud: d => d.authorUid === uid, ventanitas: d => d.autorUid === uid };
  for (const [lista, esSuyo] of Object.entries(suyos))
    await borrarRefs(db, (await deLaPareja(db, lista, code)).filter(d => esSuyo(d.data())).map(d => d.ref));

  const respuestas = { conoce: rol, lessons: `respuestas.${rol}`, dailyQuestions: `answers.${rol}` };
  for (const [lista, campo] of Object.entries(respuestas))
    for (const d of await deLaPareja(db, lista, code)) await updateDoc(d.ref, { [campo]: deleteField() });

  for (const d of await deLaPareja(db, "exSessions", code)) {
    const mensajes = d.data().messages;
    if (Array.isArray(mensajes)) await updateDoc(d.ref, { messages: mensajes.filter(m => m?.role !== rol) });
  }
};

// Se puede repetir si se cortó a la mitad: el acceso y el perfil son lo último que se pierde.
export async function salirDelJardin(db, { uid, email = "", code, quitarLoEscrito = false }) {
  await borrarSuyos(db, "invitaciones", "ownerUid", uid);
  if (!code) return "sin-jardin";
  const ref = doc(db, "codes", code);
  let snap;
  try { snap = await getDoc(ref); } catch (e) {
    if (e?.code === "permission-denied") return "sin-jardin"; // ya había salido en un intento anterior
    throw e;
  }
  const datos = snap.data();
  const rol = datos && rolEnJardin(datos, { uid, email });
  if (!rol) return "sin-jardin";
  if (!quedaAlguien(datos, rol)) { await borrarJardin(db, code); return "todo"; }

  if (quitarLoEscrito) await borrarLoEscrito(db, { uid, email, code, rol });
  await borrarLoPrivado(db, { uid, code, rol });

  const sigue = await runTransaction(db, async tx => {
    const ahora = (await tx.get(ref)).data() || {};
    if (!quedaAlguien(ahora, rol)) return false; // la otra persona se fue mientras tanto
    const nombres = String(ahora.names || "? & ?").split(" & ");
    nombres[rol === "owner" ? 0 : 1] = "?";
    tx.update(ref, { [`${rol}Uid`]: null, [`${rol}Email`]: null, names: nombres.join(" & "), cerrado: true, updatedAt: serverTimestamp() });
    return true;
  });
  if (!sigue) { await borrarJardin(db, code); return "todo"; }
  return "salio";
}

export async function borrarPerfil(db, uid) {
  await borrarSuyos(db, "diario", "uid", uid);
  await deleteDoc(doc(db, "progress", uid));
  await deleteDoc(doc(db, "users", uid));
}
