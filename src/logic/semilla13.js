// Semilla no.13 (Comunicación No Violenta): el constructor del mensaje y "Mis mensajes".
import { textoListo, nuevoId } from "./leccionFlow";

const limpio = t => (textoListo(t) ? t.trim() : "");

// "siempre" o "nunca" como palabra completa (no dentro de otra palabra), con o sin mayúsculas
export const tieneAbsolutos = t => /(^|[^a-záéíóúüñ])(siempre|nunca)(?![a-záéíóúüñ])/i.test(String(t || ""));
// Una petición deja espacio para un sí o un no: termina en "?" (se ignoran espacios y puntos al final)
export const esPregunta = t => /\?\s*$/.test(limpio(t).replace(/[.\s]+$/, ""));

// Texto de una opción elegida: su etiqueta, o lo que escribió en "Otro"
export function textoOpcion(p, respuestas = {}) {
  const id = respuestas[p.campo];
  const o = p.opciones.find(x => x.id === id);
  if (!o) return "";
  return o.abreCampo ? limpio(respuestas[p.campoOtro]) : o.label;
}

// "[Lo que pasó]. Siento [sentimiento], porque necesito [necesidad]. [Lo que pido]"
// Sin punto doble si lo que pasó ya termina en punto, signo de cierre o puntos suspensivos.
export function armarFrase({ paso, sentimiento, necesidad, pido }) {
  const p = limpio(paso).replace(/[.…]+$/, "");
  const partes = [];
  if (p) partes.push(/[!?]$/.test(p) ? p : `${p}.`);
  if (sentimiento && necesidad) partes.push(`Siento ${sentimiento}, porque necesito ${necesidad}.`);
  else if (sentimiento) partes.push(`Siento ${sentimiento}.`);
  else if (necesidad) partes.push(`Necesito ${necesidad}.`);
  if (limpio(pido)) partes.push(limpio(pido));
  return partes.join(" ");
}

// Semilla no.10: el pensamiento de la investigación más reciente marcada como "Algo que de verdad necesitamos hablar".
// Es de la misma persona y solo se le muestra a ella. null si no hizo la Semilla 10 o no marcó ninguna.
export function pensamientoParaHablar(lecciones = {}) {
  const lista = Array.isArray(lecciones?.semilla10?.investigaciones) ? lecciones.semilla10.investigaciones : [];
  const hablar = lista.filter(i => i?.tipo === "hablar" && textoListo(i.pensamiento))
    .sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  return hablar.length ? hablar[0].pensamiento.trim() : null;
}

// Un mensaje guardado (privado, en la cuenta de quien lo armó)
export function nuevoMensaje({ id, paso, sentimiento, necesidad, pido, frase }, ahora = Date.now()) {
  return {
    id: id || nuevoId(ahora),
    paso: limpio(paso),
    sentimiento: sentimiento ?? null,
    necesidad: necesidad ?? null,
    pido: limpio(pido),
    frase: limpio(frase),
    dicho: false,
    fecha: new Date(ahora).toISOString(),
  };
}

// Agrega un mensaje o reemplaza el que tiene el mismo id (si regresa y lo vuelve a guardar)
export const guardarMensaje = (mensajes = [], m) => [...mensajes.filter(x => x.id !== m.id), m];
export const cambiarMensaje = (mensajes = [], id, cambios) => mensajes.map(m => (m.id === id ? { ...m, ...cambios } : m));
export const borrarMensaje = (mensajes = [], id) => mensajes.filter(m => m.id !== id);
