// Semilla no.9 "De sol a luna": las estrellas de su día, la nube y el gesto que va a la rutina "Yo". Sin interfaz.
import { textoListo } from "./leccionFlow";

// Cuánto se prende la estrella de cada respuesta
export const LUZ = { siempre: 1, a_veces: 0.5, todavia_no: 0 };
export const DEL_DIA = ["salir", "dia", "volver", "dormir"];
export const DE_LA_SEMANA = ["cita", "platica"];
export const ESTRELLAS = [...DEL_DIA, ...DE_LA_SEMANA];

// ── Responder ── respuestas.dia = { idx, respuestas: { [momento]: valor } }; el juego usa la misma forma
export const responder = (p, r = {}, id, valor) => {
  const q = r[p.campo] || {};
  return { [p.campo]: { ...q, respuestas: { ...(q.respuestas || {}), [id]: valor } } };
};
// Las 6 estrellas juntas: { salir, dia, volver, dormir, cita, platica }; sin las que no ha contestado
export function estrellasDe(r = {}) {
  const todas = { ...(r.dia?.respuestas || {}), ...(r.semana || {}) };
  return Object.fromEntries(ESTRELLAS.filter(id => todas[id] in LUZ).map(id => [id, todas[id]]));
}

export const hayLuz = estrellas => Object.values(estrellas || {}).some(v => LUZ[v] > 0);

// ── La nube ── se despeja un poco con cada gesto
export const alternarGesto = (lista = [], id) => (lista.includes(id) ? lista.filter(x => x !== id) : [...lista, id]);
export const faltanGestos = (p, r = {}) => p.gestos.length - (r[p.campo] || []).length;

// ── El gesto que más le llena ──
export const favoritoListo = r => !!r?.favorito && (r.favorito !== "propio" || textoListo(r.favoritoPropio));
export function textoFavorito(p, id, propio) {
  if (id === "propio") return textoListo(propio) ? String(propio).trim() : "";
  return p.opciones.find(o => o.id === id)?.label || "";
}

// ── Su gesto para la rutina ──
// El momento que se sugiere: el primero que todavía no tiene estrella; si no hay, el primero "a veces". Con todas prendidas, ninguno
export function momentoSugerido(r) {
  const e = estrellasDe(r);
  return DEL_DIA.find(id => e[id] === "todavia_no") || DEL_DIA.find(id => e[id] === "a_veces") || null;
}
export const momentoDe = r => r?.momento || momentoSugerido(r);
// { gesto, momento } con el texto que le queda al gesto en ese momento
export function gestoElegido(p, r = {}) {
  const momento = p.momentos.find(m => m.id === momentoDe(r)) || null;
  const g = p.gestos.find(x => x.id === r.miGesto) || null;
  return { gesto: g && { ...g, label: etiquetaGesto(g, momento?.id) }, momento };
}
export const etiquetaGesto = (g, momento) => g.segun?.[momento] || g.label;

// ── El cielo del final ── cinco estrellas y la nueva, que ocupa el lugar del momento que eligió
export const cieloFinal = momento => [...DEL_DIA.filter(id => id !== momento).slice(0, 3), ...DE_LA_SEMANA];

// ── Respuestas de la versión anterior ("las 6 horas mágicas") ──
const DE_ANTES = { salir: "despedidas", dia: "admiracion", volver: "reencuentros", dormir: "carino", cita: "cita", platica: "charla" };
const VALOR_ANTES = { ya: "siempre", a_veces: "a_veces", todavia_no: "todavia_no" };
const horasAEstrellas = horas => Object.fromEntries(ESTRELLAS.filter(id => VALOR_ANTES[horas?.[DE_ANTES[id]]]).map(id => [id, VALOR_ANTES[horas[DE_ANTES[id]]]]));
// Lo que terminó cualquiera de los dos, con la versión que haya sido
export function cieloTerminado(x) {
  if (!x) return null;
  return { estrellas: x.estrellas || horasAEstrellas(x.horas), gesto: x.gesto || null, gestoPropio: x.gestoPropio || "" };
}
// Quien iba a la mitad de la versión anterior conserva lo que ya había contestado
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  if (!r.horas && !r.gesto) return r;
  const e = horasAEstrellas(r.horas);
  const solo = ids => Object.fromEntries(ids.filter(id => e[id]).map(id => [id, e[id]]));
  return { dia: { respuestas: solo(DEL_DIA) }, semana: solo(DE_LA_SEMANA), ...(r.gesto ? { favorito: r.gesto } : {}) };
}
