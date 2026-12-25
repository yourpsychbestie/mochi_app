// Semilla no.1 "La jacaranda de los deseos": listones, frase armada e idea de cada día. Sin interfaz.
import { textoListo, nuevoId } from "./leccionFlow";

const DIA_MS = 24 * 60 * 60 * 1000;
export const MAX_LISTONES = 6;

const limpio = t => String(t || "").trim().replace(/\s+/g, " ").replace(/[.…]+$/, "");
const minuscula = t => t.charAt(0).toLowerCase() + t.slice(1);
const igual = t => limpio(t).toLowerCase();

// Sin nombre (o con el genérico de la app) se dice "tu pareja"
export const nombreO = n => (!n?.trim() || /^(Persona [AB]|\?)$/.test(n) ? "tu pareja" : n);

// "me preparas café" → "cuando me preparas café"; si ya empieza así, se queda
export function conInicio(texto, inicio) {
  const t = limpio(texto);
  if (!t) return "";
  if (!inicio) return t.charAt(0).toUpperCase() + t.slice(1);
  return t.toLowerCase().startsWith(`${inicio} `) ? minuscula(t) : `${inicio} ${minuscula(t)}`;
}

// ── Listones ── respuestas.listones = [id] en el orden en que se colgaron; respuestas.propios = [{ id, texto }]
export const listonesColgados = (p, r = {}) => (r.listones || [])
  .map(id => p.opciones.find(o => o.id === id) || (r.propios || []).filter(x => x.id === id).map(x => ({ id, label: x.texto }))[0])
  .filter(Boolean);

export function alternarListon(r = {}, id) {
  const lista = r.listones || [];
  if (lista.includes(id)) return { listones: lista.filter(x => x !== id), propios: (r.propios || []).filter(x => x.id !== id) };
  return lista.length >= MAX_LISTONES ? {} : { listones: [...lista, id] };
}

export function colgarPropio(p, r = {}, texto, id = nuevoId()) {
  const t = limpio(texto);
  if (!t || (r.listones || []).length >= MAX_LISTONES) return {};
  // Si escribió uno que ya existe, se cuelga ese; si ya está colgado, no se repite
  if (listonesColgados(p, r).some(x => igual(x.label) === igual(t))) return {};
  const mismo = p.opciones.find(o => igual(o.label) === igual(t));
  if (mismo) return { listones: [...(r.listones || []), mismo.id] };
  return { listones: [...(r.listones || []), id], propios: [...(r.propios || []), { id, texto: t.charAt(0).toUpperCase() + t.slice(1) }] };
}

// ── Frase ── respuestas.frase = { [pieza.id]: texto }
// Las opciones de una pieza pueden venir de los listones que colgó (`deListones`), y después las de siempre
export function opcionesDePieza(pieza, respuestas = {}) {
  const suyas = pieza.deListones ? (respuestas.listones || []).map(id => pieza.deListones[id]).filter(Boolean) : [];
  return [...new Set([...suyas, ...pieza.opciones])].slice(0, pieza.max || 3);
}
export const fraseCompleta = (p, r = {}) => p.piezas.every(x => textoListo(r.frase?.[x.id]));
export const armarFrase = (p, r = {}) => p.piezas.map(x => limpio(r.frase?.[x.id])).filter(Boolean).join(" ");

// Lo que se guarda en el frasquito: solo textos que todavía no están
export function frasesNuevas(frasquito = [], textos = [], ahora = Date.now()) {
  const vistos = new Set(frasquito.map(f => igual(f.texto)));
  return textos.filter(t => textoListo(t) && !vistos.has(igual(t)) && vistos.add(igual(t)))
    .map(t => ({ id: nuevoId(ahora), texto: limpio(t), creadoEn: new Date(ahora).toISOString() }));
}

// Quien iba a la mitad de la versión anterior: sus frases escritas aparecen como listones
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  const frases = (guardado?.frases || []).filter(f => textoListo(f.texto)).slice(0, MAX_LISTONES);
  if (r.listones || !frases.length) return r;
  return { ...r, listones: frases.map(f => f.id), propios: frases.map(f => ({ id: f.id, texto: limpio(f.texto) })) };
}

// ── Misión en la rutina ──
const medianoche = f => { const d = typeof f === "string" && f.length === 10 ? new Date(`${f}T00:00:00`) : new Date(f); d.setHours(0, 0, 0, 0); return d; };
const diasEntre = (a, b) => Math.round((medianoche(b) - medianoche(a)) / DIA_MS);

// Hoy y mañana toca la frase que armó; después se turnan sus listones y la frase
export function ideaDelDia(reto, fecha) {
  const ideas = reto?.ideas || [];
  if (!ideas.length) return "";
  const n = Math.max(0, diasEntre(reto.ideasDesde || reto.creadoEn, fecha) - 1);
  return ideas[n % ideas.length];
}

// A la pareja se le avisa, sin la frase, máximo una vez cada 7 días
export const tocaAvisar = (reto, fecha) => !reto?.avisadoEn || diasEntre(reto.avisadoEn, fecha) >= 7;
