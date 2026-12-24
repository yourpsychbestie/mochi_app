// Semilla no.2 "El fuerte de cobijas": cojines, plan de rescate y el ratito que va a la rutina. Sin interfaz.
import { textoListo, nuevoId } from "./leccionFlow";

export const MAX_COJINES = 5; // uno por foquito

const limpio = t => String(t || "").trim().replace(/\s+/g, " ").replace(/[.…]+$/, "");
const mayuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
const igual = t => limpio(t).toLowerCase();

// ── Cojines ── respuestas.cojines = [id] en el orden en que se metieron; respuestas.propios = [{ id, texto }]
export const cojinesElegidos = (p, r = {}) => (r.cojines || [])
  .map(id => p.opciones.find(o => o.id === id) || (r.propios || []).filter(x => x.id === id).map(x => ({ id, label: x.texto }))[0])
  .filter(Boolean);

export function alternarCojin(r = {}, id) {
  const lista = r.cojines || [];
  if (lista.includes(id)) return { cojines: lista.filter(x => x !== id), propios: (r.propios || []).filter(x => x.id !== id) };
  return lista.length >= MAX_COJINES ? {} : { cojines: [...lista, id] };
}

export function meterPropio(p, r = {}, texto, id = nuevoId()) {
  const t = limpio(texto), lista = r.cojines || [];
  if (!t || lista.length >= MAX_COJINES || cojinesElegidos(p, r).some(x => igual(x.label) === igual(t))) return {};
  const mismo = p.opciones.find(o => igual(o.label) === igual(t));
  if (mismo) return { cojines: [...lista, mismo.id] };
  return { cojines: [...lista, id], propios: [...(r.propios || []), { id, texto: mayuscula(t) }] };
}

// ── A dormir, celulares ──
export const celsDormidos = (p, r = {}) => p.cels.every(c => (r.dormidos || []).includes(c.id));
export const lugarElegido = (p, r = {}) => r.lugar || p.lugares[0].id;

// ── Plan de rescate ── { si, entonces } de lo que los frena, o null
export function planRescate(p, r = {}) {
  if (r.freno === "otro") return textoListo(r.frenoOtro) ? { si: p.planOtro.si.replace("{freno}", limpio(r.frenoOtro)), entonces: p.planOtro.entonces } : null;
  const o = p.opciones.find(x => x.id === r.freno);
  return o ? { si: o.si, entonces: o.entonces } : null;
}

// ── El ratito ──
// Lo que metió al fuerte va primero; si son menos de 3, se completa con las de siempre
export function opcionesQue(cojines, r = {}) {
  const suyos = cojinesElegidos(cojines, r);
  const resto = cojines.opciones.filter(o => !suyos.some(x => x.id === o.id));
  return [...suyos, ...resto.slice(0, Math.max(0, 3 - suyos.length))];
}

// "Cenar" solo puede ser al cenar (`soloCuando`): al elegirlo, el momento queda puesto
export function ratito(cojines, p, r = {}) {
  const que = opcionesQue(cojines, r).find(o => o.id === r.que) || null;
  const cuando = p.cuandos.find(o => o.id === (que?.soloCuando || r.cuando)) || null;
  const cuanto = p.cuantos.find(o => o.id === (r.cuanto || p.cuantos[0].id));
  return { que, cuando, cuanto };
}
export const ratitoListo = (cojines, p, r) => { const x = ratito(cojines, p, r); return !!x.que && !!x.cuando; };

// "Platicar al cenar · 10 min"
export function detalleRatito({ que, cuando, cuanto }) {
  const frase = que?.soloCuando ? que.enPlan : [que?.label, cuando?.label.toLowerCase()].filter(Boolean).join(" ");
  return [mayuscula(frase), cuanto?.label].filter(Boolean).join(" · ");
}

// Si ese momento de hoy ya pasó, se estrena mañana
export function cuandoEstrenan(cuando, ahora = new Date()) {
  const hoy = ahora.getHours() < cuando.hasta;
  return hoy ? `Hoy ${cuando.label.toLowerCase()} lo estrenan` : `Mañana ${cuando.manana || cuando.label.toLowerCase()} lo estrenan`;
}

// Quien iba a la mitad de la versión anterior: los momentos que ya había elegido aparecen como cojines
const ANTES = { peliculas: "serie", caminar: "caminar", platicar_comiendo: "platicar", bailar: "bailar", cenar: "cenar" };
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  if (r.cojines || !Array.isArray(r.momentosFavoritos)) return r;
  const propio = r.momentosFavoritos.includes("otro") && textoListo(r.momentoOtro) ? [{ id: "antes_otro", texto: mayuscula(limpio(r.momentoOtro)) }] : [];
  return { cojines: [...r.momentosFavoritos.map(id => ANTES[id]).filter(Boolean), ...propio.map(x => x.id)].slice(0, MAX_COJINES), propios: propio };
}
