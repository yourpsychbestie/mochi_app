// Semilla no.6 "Apego y calma": el río (test), las tablas del puente y el gesto que va a la rutina "Yo". Sin interfaz.
import { calcularApego6, primeraPendiente } from "./apego";

// ── El río ── respuestas.rio = { idx, respuestas: { [fraseId]: 1–5 } }
export const respuestasRio = (r = {}) => ({ ...(r.rio?.respuestas || {}) });
export const responderPiedra = (p, r = {}, id, valor) => {
  const q = r[p.campo] || {};
  return { [p.campo]: { ...q, respuestas: { ...(q.respuestas || {}), [id]: valor } } };
};
// "busca", "se_aleja"… o null si faltan piedras
export const resultadoDe = (test, r) => calcularApego6(test, respuestasRio(r))?.resultado || null;

// ── La alarma ── solo tocó "Sigo con lo mío"
export const soloSigue = (ids = []) => ids.length === 1 && ids[0] === "sigo";

// ── Las tablas ── en el orden en que las eligió, sin ids desconocidos
export const tablasDe = (p, ids) => (Array.isArray(ids) ? ids : []).map(id => p.opciones.find(o => o.id === id)).filter(Boolean);
export const cosasQueAyudan = n => (n > 1 ? `Estas ${n} cosas te ayudan` : "Esto te ayuda");

// ── El gesto ── { gesto, momento } con el texto del momento que le queda a ese gesto
export function gestoPuente(p, r = {}) {
  const gesto = p.gestos.find(g => g.id === r.gesto) || null;
  const m = p.momentos.find(x => x.id === r.momentoGesto) || null;
  return { gesto, momento: m && { ...m, ...(gesto?.momentos?.[m.id] || {}) } };
}
export const textoGesto = (gesto, momento) => `${momento.detalle || momento.label}, ${gesto.rutina}`;

// Quien iba a la mitad de la versión anterior conserva sus respuestas del test y lo que le ayuda
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  if (r.rio || !(r.respuestasTest || r.meAyuda)) return r;
  const out = {};
  if (r.respuestasTest) {
    const orden = ["a1", "e1", "a2", "e2", "a3", "e3", "a4", "e4", "a5", "e5"];
    out.rio = { idx: primeraPendiente({ orden }, r.respuestasTest), respuestas: { ...r.respuestasTest } };
  }
  if (Array.isArray(r.meAyuda)) out.meAyuda = r.meAyuda;
  return out;
}
