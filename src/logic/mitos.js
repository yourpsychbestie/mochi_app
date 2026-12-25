import { MITOS } from "../content/mitos";

// Cada respuesta es "M" (mito) o "R" (realidad); en la cuenta van juntas: "MRMR…"
export const correcta = (p) => (p.mito ? "M" : "R");
export const siguiente = (respuestas) => MITOS.findIndex((_, i) => !/^[MR]$/.test(respuestas?.[i] || ""));
export const guardar = (respuestas) => (siguiente(respuestas) === -1 ? MITOS.map((_, i) => respuestas[i]).join("") : null);
export const leer = (texto) => (typeof texto === "string" && texto.length === MITOS.length && /^[MR]+$/.test(texto) ? [...texto] : null);
export const aciertos = (lista) => MITOS.filter((p, i) => lista[i] === correcta(p)).length;
// Las frases donde cada quien pensó distinto: de ahí sale la plática
export const distintas = (yo, pareja) => MITOS.map((p, i) => ({ ...p, yo: yo[i], pareja: pareja[i] })).filter((p) => p.yo !== p.pareja);
