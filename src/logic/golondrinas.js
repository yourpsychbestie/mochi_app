// Semilla no.7 "Golondrinas en tu ventana": descubrir, llenar el nido, sus llamaditos, el aviso y el hábito. Sin interfaz.
import { textoListo } from "./leccionFlow";

// ── Descubrir ── respuestas.descubiertas = [id]
export const descubrir = (r = {}, id) => ({ descubiertas: [...new Set([...(r.descubiertas || []), id])] });
export const porDescubrir = (p, r = {}) => p.tarjetas.filter(t => !(r.descubiertas || []).includes(t.id)).length;

// ── El nido ── respuestas.nido = { cola: [id], dentro: [id], elegida: opcionId, vuelta: n }
// La golondrina que no se atiende se va al final de la cola y vuelve a pasar: nunca se pierde.
export function estadoNido(p, r = {}) {
  const q = r[p.campo] || {};
  const cola = q.cola?.length ? q.cola : p.golondrinas.map(g => g.id);
  const golondrina = p.golondrinas.find(g => g.id === cola[0]);
  const elegida = golondrina.opciones.find(o => o.id === q.elegida) || null;
  const dentro = elegida?.alNido ? [...(q.dentro || []), golondrina.id] : q.dentro || [];
  return { cola, golondrina, elegida, dentro, vuelta: q.vuelta || 0, lleno: dentro.length === p.golondrinas.length };
}
export const contestar = (p, r = {}, opcionId) => ({ [p.campo]: { ...(r[p.campo] || {}), elegida: opcionId } });
// La siguiente golondrina; null cuando el nido ya se llenó y toca la siguiente pantalla
export function siguienteGolondrina(p, r = {}) {
  const { cola, golondrina, elegida, dentro, vuelta, lleno } = estadoNido(p, r);
  if (!elegida || lleno) return null;
  return { [p.campo]: { cola: [...cola.slice(1), ...(elegida.alNido ? [] : [golondrina.id])], dentro, vuelta: vuelta + 1 } };
}

// ── Sus llamaditos ── respuestas.comoHagoOfertas = [id]; lo que escribió va en respuestas.otraOferta con el id "otra"
export function alternarLlamadito(p, r = {}, id) {
  const lista = r[p.campo] || [];
  if (lista.includes(id)) return { [p.campo]: lista.filter(x => x !== id), ...(id === "otra" ? { otraOferta: "" } : {}) };
  return lista.length >= p.max ? {} : { [p.campo]: [...lista, id] };
}
export function escribirLlamadito(p, r = {}, texto) {
  const lista = r[p.campo] || [];
  if (!textoListo(texto) || (!lista.includes("otra") && lista.length >= p.max)) return {};
  const t = texto.trim().replace(/\s+/g, " ");
  return { otraOferta: t.charAt(0).toUpperCase() + t.slice(1), [p.campo]: lista.includes("otra") ? lista : [...lista, "otra"] };
}
// Para dibujarlos: { id, label, i }. También los de quien terminó la versión anterior (`anteriores`)
export const llamaditosDe = (p, x) => (x?.[p.campo] || []).map(id => {
  if (id === "otra") return textoListo(x.otraOferta) ? { id, label: x.otraOferta, i: p.opciones.length } : null;
  const i = p.opciones.findIndex(o => o.id === id);
  if (i >= 0) return { ...p.opciones[i], i };
  return p.anteriores?.[id] ? { id, label: p.anteriores[id], i: p.opciones.length + 1 } : null;
}).filter(Boolean);

// ── El aviso ── { que, cuando } y la frase completa cuando ya están los dos
export function avisoArmado(p, r = {}) {
  const que = p.que.find(o => o.id === r.avisoQue) || null;
  const cuando = p.cuando.find(o => o.id === r.avisoCuando) || null;
  return { que, cuando, listo: !!(que && cuando) };
}

// ── El hábito ──
export const habitoElegido = (p, r = {}) => ({
  habito: p.habitos.find(h => h.id === r.habito) || null,
  momento: p.momentos.find(m => m.id === r.momentoHabito) || null,
});

// Quien iba a la mitad de la versión anterior empieza en la portada y conserva los llamaditos que siguen existiendo
export function retomarAnterior(p, guardado) {
  const { clasificar, tablero, meVoltea, cuandoNoPuedo, escuchado, lecturaIdx, ...r } = guardado?.respuestas || {};
  if (!r[p.campo]) return r;
  const existe = id => (id === "otra" ? textoListo(r.otraOferta) : p.opciones.some(o => o.id === id));
  return { ...r, [p.campo]: r[p.campo].filter(existe) };
}
