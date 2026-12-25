// Semilla no.8 "El cochinito del cariño": las monedas del juego, el plan de cada día y las dos alcancías. Sin interfaz.
import { estadoEscenas, textoListo } from "./leccionFlow";

export const MONEDAS_JUEGO = 5; // con cuántas empieza el cochinito del juego

// Monedas en el cochinito: cuenta lo que cada situación hace de verdad, no lo que la persona contestó
export function monedasJuego(p, r = {}) {
  const dadas = r[p.campo]?.respuestas || {}, { idx } = estadoEscenas(p, r);
  return p.escenas.filter((e, i) => i <= idx && dadas[e.id]).reduce((n, e) => n + (e.correcta === "mete" ? 1 : -1), MONEDAS_JUEGO);
}

export const faltan = (lista, max) => max - (Array.isArray(lista) ? lista.length : 0);
export const textoFaltan = n => (n === 1 ? "Te falta 1 moneda" : `Te faltan ${n} monedas`);

// ── Tu moneda de cada día ── { accion, momento }; la idea propia solo cuenta si escribió algo
export function planElegido(p, r = {}) {
  const momento = p.momentos.find(m => m.id === r.momento) || null;
  const idea = textoListo(r.idea) ? r.idea.trim().replace(/\s+/g, " ") : "";
  const accion = r.accion === "propia"
    ? (idea ? { id: "propia", label: idea.charAt(0).toUpperCase() + idea.slice(1), icon: p.propia.icon } : null)
    : p.acciones.find(a => a.id === r.accion) || null;
  return { accion, momento };
}
// "Al vernos en la tarde, / le voy a preguntar cómo le fue". La idea propia va tal cual la escribió
export function fraseDelPlan({ accion, momento }) {
  if (!accion || !momento) return null;
  return accion.plan ? [`${momento.label},`, accion.plan] : [`${momento.label}:`, accion.label];
}

// ── Los dos cochinitos abiertos ── a cuáles le atinó de las que eligió su pareja
export const atinadas = (adivino, suyas) => (Array.isArray(adivino) ? adivino : []).filter(id => (suyas || []).includes(id));

// La primera que aplique, según qué tan lleno lo siente cada quien (1 a 5)
export function retroCochinitos(textos, a, b) {
  if (!a || !b) return null;
  if (a <= 2 && b <= 2) return textos.bajito;
  return Math.abs(a - b) >= 2 ? textos.distinto : textos.parecido;
}

// Quien iba a la mitad de la versión anterior conserva qué tan llena sentía la cuenta; lo demás empieza de nuevo
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  const esAnterior = ["lecturaIdx", "clasificar", "mapas", "interpretacion"].some(k => k in r);
  return esAnterior ? (r.saldo ? { saldo: r.saldo } : {}) : r;
}
