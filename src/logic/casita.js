// Semilla no.4 "La casita de las ayudas": luces, mochila, reparto y la ayuda que va a la rutina. Sin interfaz.
import { textoListo, nuevoId } from "./leccionFlow";

const limpio = t => String(t || "").trim().replace(/\s+/g, " ").replace(/[.…]+$/, "");
const mayuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
const minuscula = t => t.charAt(0).toLowerCase() + t.slice(1);
const igual = t => limpio(t).toLowerCase();

// ── Elegir varias (cuartos y mochila) ──
// respuestas[p.campo] = [id] en el orden en que se tocaron; respuestas[p.propias] = [{ id, texto }]
const opcionesDe = p => [...(p.cuartos || []), ...p.opciones];
export const elegidas = (p, r = {}) => (r[p.campo] || [])
  .map(id => opcionesDe(p).find(o => o.id === id) || (r[p.propias] || []).filter(x => x.id === id).map(x => ({ id, label: x.texto, propia: true }))[0])
  .filter(Boolean);
export const estaLlena = (p, r = {}) => (r[p.campo] || []).length >= p.max;

// Con `sola` (No sé, le pregunto), esa opción no se combina con las demás
const juntar = (p, lista, id) => {
  const sola = x => !!opcionesDe(p).find(o => o.id === x)?.sola;
  return sola(id) ? [id] : [...lista.filter(x => !sola(x)), id];
};
const conPropias = (p, r, lista, nuevas = []) => ({ [p.campo]: lista, [p.propias]: [...(r[p.propias] || []), ...nuevas].filter(x => lista.includes(x.id)) });

export function alternar(p, r = {}, id) {
  const lista = r[p.campo] || [];
  if (lista.includes(id)) return conPropias(p, r, lista.filter(x => x !== id));
  const nueva = juntar(p, lista, id);
  return nueva.length > p.max ? {} : conPropias(p, r, nueva);
}

export function agregarPropia(p, r = {}, texto, id = nuevoId()) {
  const t = limpio(texto);
  if (!t || elegidas(p, r).some(x => igual(x.label) === igual(t))) return {};
  const mismo = opcionesDe(p).find(o => igual(o.label) === igual(t));
  const lista = juntar(p, r[p.campo] || [], mismo?.id || id);
  return lista.length > p.max ? {} : conPropias(p, r, lista, mismo ? [] : [{ id, texto: mayuscula(t) }]);
}

// ── ¿Cómo va el reparto? ── (solo la usa la balanza, sin uso desde el 27 dic 2026) -2 = yo hago más, 0 = parejo, 2 = mi pareja hace más
export const reparto = (r = {}) => (Number.isFinite(r.reparto) ? Math.max(-2, Math.min(2, r.reparto)) : 0);

// ── Yo me encargo ──
// A quien trae más en la cabeza ("Lo que no se ve") también se le ofrece pedir ayuda: no se trata de cargarle otra cosa
export const opcionesEncargo = (p, r = {}) => p.opciones.filter(o => !o.siCarga || r.enLaCabeza === "yo");

// "el perro" → "del perro"; "sacar la basura" → "de sacar la basura"
const conDe = t => (/^el /i.test(t) ? `del ${t.slice(3)}` : `de ${minuscula(t)}`);

// { cuando, ayuda } de lo elegido. `ayuda`: { id, frase, habito, encargo, icon }
export function encargo(p, r = {}) {
  const cuando = p.cuandos.find(o => o.id === r.cuando) || null;
  if (r.encargo !== "otro") return { cuando, ayuda: opcionesEncargo(p, r).find(o => o.id === r.encargo) || null };
  const t = limpio(r.encargoOtro);
  return { cuando, ayuda: textoListo(t) ? { id: "otro", label: mayuscula(t), frase: `me encargo ${conDe(t)}`, habito: mayuscula(t), encargo: conDe(t), icon: "casa" } : null };
}
export const encargoListo = (p, r) => { const x = encargo(p, r); return !!x.cuando && !!x.ayuda; };

// Si ese momento de hoy ya pasó, empieza mañana
export const cuandoEmpieza = (cuando, ahora = new Date()) => `${ahora.getHours() < cuando.hasta ? "Hoy" : "Mañana"}, cuando ${cuando.frase}`;

// Quien iba a la mitad de la versión anterior conserva las ayudas que ya había elegido
const ANTES = { cocine: "cocinar", platos: "limpiar", super: "super", pendiente: "pendiente", cuide: "cuidarme", sin_pedir: "sin_pedir" };
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  if (r.ayudas || !Array.isArray(r.ayudaFavorita)) return r;
  const propias = r.ayudaFavorita.includes("otro") && textoListo(r.ayudaOtra) ? [{ id: "antes_otra", texto: mayuscula(limpio(r.ayudaOtra)) }] : [];
  return { ayudas: [...r.ayudaFavorita.map(id => ANTES[id]).filter(Boolean), ...propias.map(x => x.id)], ayudasPropias: propias };
}
