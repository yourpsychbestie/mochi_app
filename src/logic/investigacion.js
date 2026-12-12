// Donación anónima de respuestas para investigación.
//
// Consentimiento: UNO solo, al instalar la app (AvisoInicio), junto con el aviso de privacidad.
// No se pide por test ni por ejercicio. Se puede retirar en "Solo para ti → Ayuda a la ciencia".
//
// Reglas de anonimato:
// - Nada que identifique: sin uid, email, nombres, código de pareja ni texto libre.
// - Cada donación es un documento nuevo con id al azar (addDoc). Por eso no se pueden borrar a pedido.
// - Para estudiar PAREJAS, las donaciones llevan `pareja`: un número al azar creado en el teléfono.
//   Viaja al teléfono de la pareja por su documento compartido y se BORRA de ahí cuando los dos lo tienen,
//   así que después nada en Firebase liga ese número con una cuenta o un código de pareja.
// - `sesion` liga el test de una vez con su reto (si lo hizo o no). También es al azar.
// - Fecha solo por mes. Datos generales solo por rangos y siempre con "prefiero no decir".
import { MINI_IPIP, ECR_RS, IPIP_VIA, SCS_SF, CSI_4, disponible } from "../content/tests";
import { calcularBigFive, calcularApego, calcularFortalezas, calcularAutocompasion, calcularCSI, completo } from "./tests";

// Apagado hasta revisar consentimiento y ética, y publicar firestore.rules y privacidad.html.
// En false: no aparece "Ayuda a la ciencia" y no se envía ninguna donación.
export const INVESTIGACION_ACTIVA = false;

export const CONSENTIMIENTO_VERSION = 2;

const TODOS_LOS_TESTS = [
  { id: "bigfive", label: "Tus 5 rasgos (Big Five)", privado: false },
  { id: "attachment", label: "Apego en pareja", privado: false },
  { id: "strengths", label: "Fortalezas de carácter", privado: false },
  { id: "autocompasion", label: "¿Cómo te tratas? (autocompasión)", privado: true },
  { id: "csi", label: "¿Cómo estamos? (check-in mensual)", privado: true },
];

// Solo los que no esperan permiso de sus autores
export const TESTS_INVESTIGACION = TODOS_LOS_TESTS.filter((t) => disponible(t.id));

const INSTRUMENTOS = {
  bigfive: { nombre: "mini-ipip", items: MINI_IPIP, puntaje: (r) => Object.fromEntries(Object.entries(calcularBigFive(r)).map(([k, v]) => [k, v.score])) },
  attachment: { nombre: "ecr-rs-pareja", items: ECR_RS, puntaje: (r) => { const a = calcularApego(r); return { ansiedad: a.anxiety, evitacion: a.avoidance }; } },
  strengths: { nombre: "ipip-via-corto", items: IPIP_VIA, puntaje: (r) => ({ top: calcularFortalezas(r).top }) },
  autocompasion: { nombre: "scs-sf", items: SCS_SF, puntaje: (r) => ({ media: calcularAutocompasion(r).media }) },
  csi: { nombre: "csi-4", items: CSI_4, puntaje: (r) => ({ total: calcularCSI(r).total }) },
};

export const DEMO_OPCIONES = {
  edad: { label: "Edad", opciones: ["18–24", "25–29", "30–34", "35–44", "45+"] },
  tiempo: { label: "Tiempo juntos", opciones: ["Menos de 1 año", "1–3 años", "3–5 años", "5–10 años", "Más de 10 años"] },
  genero: { label: "Género", opciones: ["Mujer", "Hombre", "No binario", "Otro"] },
  convivencia: { label: "¿Viven juntos?", opciones: ["Sí", "No", "A distancia"] },
};
export const NO_DECIR = "Prefiero no decir";

export const CONSENTIMIENTO_VACIO = { version: 0, aviso: false, investigacion: false, demo: {} };

// Aceptó el aviso de privacidad vigente (sin esto no se entra a la app cuando INVESTIGACION_ACTIVA)
export const avisoAceptado = c => !!c && c.version === CONSENTIMIENTO_VERSION && c.aviso === true;

// Aceptó además que sus respuestas se usen para investigación (casilla aparte en el mismo aviso)
export function puedeDonar(consentimiento) {
  return avisoAceptado(consentimiento) && consentimiento.investigacion === true;
}

export function nuevoConsentimiento({ investigacion, demo = {}, ahora = Date.now() }) {
  return { version: CONSENTIMIENTO_VERSION, fecha: new Date(ahora).toISOString().slice(0, 10), aviso: true, investigacion: !!investigacion, demo };
}

// Número al azar de 16 caracteres hex (pareja, sesión). No sale de ningún dato de la cuenta.
export function idAzar() {
  const b = new Uint8Array(8);
  globalThis.crypto.getRandomValues(b);
  return Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
}
const esIdAzar = v => typeof v === "string" && /^[0-9a-f]{16}$/.test(v);

// Solo deja pasar valores de la lista; cualquier otra cosa se vuelve "Prefiero no decir".
export function limpiarDemo(demo) {
  return Object.fromEntries(Object.entries(DEMO_OPCIONES).map(([k, d]) => [k, d.opciones.includes(demo?.[k]) ? demo[k] : NO_DECIR]));
}

// Devuelve el documento a guardar, o null si no hay consentimiento o el test está incompleto.
export function armarDonacion({ testId, respuestas, consentimiento, fecha }) {
  const inst = INSTRUMENTOS[testId];
  if (!inst || !disponible(testId) || !puedeDonar(consentimiento) || !completo(inst.items, respuestas)) return null;
  return {
    test: inst.nombre,
    consentimiento: CONSENTIMIENTO_VERSION,
    mes: fecha.slice(0, 7),
    respuestas: inst.items.map((_, i) => Number(respuestas[i])),
    puntaje: inst.puntaje(respuestas),
    demo: limpiarDemo(consentimiento.demo),
  };
}

// ── Semilla no.6 ──
// Test: respuestas en orden a1–a5, e1–e5 (no en el orden intercalado en que se muestran).
// Incluye lo compartible (baile, meAyuda) y el gesto elegido. Nunca conQuienSeguro.
export function armarDonacionApego({ test, resultado, consentimiento, fecha, pareja, rol, vez, sesion }) {
  if (!puedeDonar(consentimiento) || !resultado?.resultado) return null;
  const ids = [...test.dimensiones.ansiedad, ...test.dimensiones.evitacion];
  if (!ids.every(id => Number.isInteger(resultado.respuestasTest?.[id]))) return null;
  const out = {
    test: "semilla6-apego",
    consentimiento: CONSENTIMIENTO_VERSION,
    mes: fecha.slice(0, 7),
    respuestas: ids.map(id => resultado.respuestasTest[id]),
    puntaje: { ansiedad: resultado.ansiedad, evitacion: resultado.evitacion, resultado: resultado.resultado },
    demo: limpiarDemo(consentimiento.demo),
    vez: Number.isInteger(vez) && vez > 0 ? vez : 1,
  };
  if (esIdAzar(pareja)) out.pareja = pareja;
  if (rol === "owner" || rol === "partner") out.rol = rol;
  if (esIdAzar(sesion)) out.sesion = sesion;
  if (typeof resultado.baile === "string") out.baile = resultado.baile;
  if (Array.isArray(resultado.meAyuda)) out.meAyuda = resultado.meAyuda.filter(x => typeof x === "string");
  if (typeof resultado.gesto === "string") out.gesto = resultado.gesto;
  if (typeof resultado.cuando === "string") out.cuando = resultado.cuando;
  return out;
}

// Reto: si lo hizo o no. Se liga con su test por `sesion`.
export function armarDonacionReto({ reto, consentimiento, fecha, pareja }) {
  if (!puedeDonar(consentimiento) || !esIdAzar(reto?.sesionInv) || !["hecho", "no_pude"].includes(reto.estado)) return null;
  const out = {
    test: "semilla6-reto",
    consentimiento: CONSENTIMIENTO_VERSION,
    mes: fecha.slice(0, 7),
    sesion: reto.sesionInv,
    estado: reto.estado,
  };
  if (esIdAzar(pareja)) out.pareja = pareja;
  if (typeof reto.gesto === "string") out.gesto = reto.gesto;
  if (typeof reto.cuando === "string") out.cuando = reto.cuando;
  return out;
}
