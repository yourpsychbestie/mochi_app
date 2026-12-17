// Semilla no.12 (DBT): "Nuestra palabra" para pedir pausa.
// No hay un documento aparte para la palabra: cada quien guarda en su mitad del mochi la palabra que tocó y cuándo
// (palabraElegida, palabraElegidaEn). "Nuestra palabra" es la que se tocó al último, así los dos ven la misma.
import { textoListo } from "./leccionFlow";

const limpia = t => (textoListo(t) ? t.trim() : null);
const igual = (a, b) => a.toLocaleLowerCase("es") === b.toLocaleLowerCase("es");

// Palabras propuestas, sin repetir: [{ texto, quien: "yo" | "pareja" }]. Si las dos son la misma, se muestra una vez.
export function palabrasPropuestas(mias = {}, suyas = {}) {
  const lista = [];
  for (const [quien, r] of [["yo", mias], ["pareja", suyas]]) {
    const t = limpia(r?.palabraPropuesta);
    if (t && !lista.some(x => igual(x.texto, t))) lista.push({ texto: t, quien });
  }
  return lista;
}

// La palabra de los dos: la última que alguien tocó (si sigue entre las propuestas); si nadie ha tocado
// y solo hay una propuesta, esa. Si hay dos y nadie ha elegido, null.
export function nuestraPalabra(mias = {}, suyas = {}) {
  const propuestas = palabrasPropuestas(mias, suyas);
  const elegidas = [mias, suyas]
    .map(r => ({ texto: limpia(r?.palabraElegida), en: r?.palabraElegidaEn || "" }))
    .filter(e => e.texto && propuestas.some(x => igual(x.texto, e.texto)))
    .sort((a, b) => (a.en < b.en ? 1 : -1));
  if (elegidas.length) return propuestas.find(x => igual(x.texto, elegidas[0].texto)).texto;
  return propuestas.length === 1 ? propuestas[0].texto : null;
}

export const elegirPalabra = (texto, ahora = Date.now()) => ({ palabraElegida: texto, palabraElegidaEn: new Date(ahora).toISOString() });

// ¿Se siente más tranquilo después de respirar?
export const subio = (antes, despues) => !!antes && !!despues && despues > antes;
