// Semilla no.10 "Detectives de ideas": el caso del visto, las tarjetas del tablero y el caso que se guarda. Sin interfaz.
import { textoListo, nuevoId } from "./leccionFlow";

const limpio = t => String(t || "").trim().replace(/\s+/g, " ");
const sinPunto = t => limpio(t).replace(/[.…]+$/, "");
const mayuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
const oNull = t => (textoListo(t) ? limpio(t) : null);

// ── El caso del visto ── { piensa, siente, hace, animo } de la idea elegida; null si todavía no elige
export function visto(p, r = {}) {
  if (r.visto !== "otra") return p.opciones.find(o => o.id === r.visto) || null;
  const e = p.emociones.find(x => x.id === r.vistoEmocion);
  return { piensa: mayuscula(sinPunto(r.vistoOtra)), siente: e?.siente || null, hace: e?.hace || null, animo: e?.animo || "duda" };
}
export const vistoListo = (p, r) => { const v = visto(p, r); return !!(v?.piensa && v.siente); };

// ── Los 5 trucos ── el último que tocó está abierto; el primero ya viene abierto como ejemplo
export const trucosVistos = (p, r = {}) => [...new Set([p.trucos[0].id, ...(r.trucosVistos || [])])];
export const trucoAbierto = (p, r = {}) => p.trucos.find(t => t.id === r.truco) || p.trucos[0];
export const abrirTruco = (p, r, id) => ({ truco: id, trucosVistos: [...new Set([...trucosVistos(p, r), id])] });

// ── ¿Pista o suposición? ──
// Lo que pasó y lo que pensó ya vienen en el tablero; r.lados guarda las que cambió de lado
export const MAX_CARTAS = 6;
export const cartas = (r = {}) => [
  { id: "paso", texto: limpio(r.loQuePaso), va: "pista" },
  { id: "idea", texto: limpio(r.pensamiento), va: "suposicion" },
  ...(r.cartas || []).map(c => ({ ...c, propia: true })),
].filter(c => c.texto).map(c => ({ ...c, va: r.lados?.[c.id] || c.va }));
export const tableroLleno = (r = {}) => (r.cartas || []).length >= MAX_CARTAS;
export function agregarCarta(r = {}, va, id = nuevoId()) {
  const texto = mayuscula(sinPunto(r.borrador));
  if (!texto || tableroLleno(r)) return {};
  if (cartas(r).some(c => c.texto.toLowerCase() === texto.toLowerCase())) return { borrador: "" };
  return { cartas: [...(r.cartas || []), { id, texto, va }], borrador: "" };
}
export function moverCarta(r = {}, id) {
  const c = cartas(r).find(x => x.id === id);
  return c ? { lados: { ...(r.lados || {}), [id]: c.va === "pista" ? "suposicion" : "pista" } } : {};
}
export function quitarCarta(r = {}, id) {
  const { [id]: _, ...lados } = r.lados || {};
  return { cartas: (r.cartas || []).filter(c => c.id !== id), lados };
}

// ── Cierre ──
export function cambio(antes, ahora) {
  if (!antes || !ahora) return "";
  return ahora < antes ? `Bajó de ${antes} a ${ahora}` : ahora === antes ? `Sigue en ${ahora}` : `Subió de ${antes} a ${ahora}`;
}
// "Ahora veo": lo que hay que hablar no se tapa con la explicación amable
export function ahoraVeo(p, r = {}) {
  const o = p.opciones.find(x => x.id === r.tipo);
  return (r.tipo === "malentendido" && oNull(r.otraExplicacion)) || o?.ahora || "";
}
// A quien tiene algo que hablar se le propone prepararlo; se puede cambiar
export const habitoElegido = (p, r = {}) =>
  p.habitos.find(h => h.id === r.habito) || p.habitos.find(h => h.siTipo && h.siTipo === r.tipo) || p.habitos[0];

// ── El caso que se guarda ── (sin undefined: Firestore no los acepta)
// Conserva los nombres de la versión anterior: "Mis casos" y la Semilla no.13 leen los dos
export function caso(r = {}, ahora = Date.now()) {
  const lado = va => cartas(r).filter(c => c.va === va).map(c => c.texto);
  return {
    loQuePaso: oNull(r.loQuePaso),
    pensamiento: oNull(r.pensamiento) || "",
    intensidadAntes: r.intensidadAntes ?? null,
    pistas: lado("pista"),
    suposiciones: lado("suposicion"),
    amiga: oNull(r.sobres?.amistad),
    suDia: oNull(r.sobres?.dia),
    razon: oNull(r.sobres?.razon),
    otraExplicacion: oNull(r.otraExplicacion),
    intensidadDespues: r.intensidadDespues ?? null,
    tipo: r.tipo ?? null,
    fecha: new Date(ahora).toISOString(),
  };
}
// Repetir la semilla suma el caso nuevo; nunca borra los que ya tenía
export const unirCasos = (previas, nuevas) => ({ ...(previas || {}), ...nuevas, investigaciones: [...(previas?.investigaciones || []), ...(nuevas.investigaciones || [])] });

// Quien iba a la mitad de la versión anterior conserva el pensamiento que ya había escrito
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  const vieja = r.lecturaIdx != null || r.triangulo || r.quiz || (r.pensamiento && typeof r.pensamiento === "object");
  if (!vieja) return r;
  const out = {};
  if (oNull(r.pensamiento?.texto)) out.pensamiento = limpio(r.pensamiento.texto);
  if (r.intensidadAntes) out.intensidadAntes = r.intensidadAntes;
  if (oNull(r.otraExplicacion?.texto)) out.otraExplicacion = limpio(r.otraExplicacion.texto);
  return out;
}
