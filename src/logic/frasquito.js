// "Mi frasquito": cuántas estrellitas se ven, dónde caen y cuál sale. Sin React ni Firebase.
export const COLORES_ESTRELLA = ["rosa", "amarilla", "verde", "azul", "lila", "durazno"];

// Filas de abajo hacia arriba, intercaladas como estrellitas que van cayendo.
// x: 0 a 1 dentro del vidrio · y: número de fila
const FILAS = [5, 6, 5, 6, 5, 4];
const LUGARES = FILAS.flatMap((n, fila) => {
  // Primero el centro y luego los lados, para que con pocas se vea un montoncito
  const xs = Array.from({ length: n }, (_, i) => (i + 0.5 + (6 - n) / 2) / 6);
  return xs.sort((a, b) => Math.abs(a - 0.5) - Math.abs(b - 0.5) || a - b).map(x => ({ x, fila }));
});
export const MAX_ESTRELLAS = LUGARES.length;

// El color y el giro salen del id: la misma frase siempre es la misma estrellita
const numeroDe = id => [...String(id)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const colorDeFrase = id => COLORES_ESTRELLA[numeroDe(id) % COLORES_ESTRELLA.length];

// Una estrellita por frase, hasta llenar el frasco (se ven las más nuevas)
export function estrellitas(frases = []) {
  return frases.slice(-MAX_ESTRELLAS).map((f, i) => ({
    id: f.id, color: colorDeFrase(f.id), giro: (numeroDe(f.id) % 41) - 20, ...LUGARES[i],
  }));
}

// Saca una al azar, sin repetir la que acaba de salir (salvo que solo haya una)
export function sacarEstrellita(frases = [], anterior = null, azar = Math.random) {
  const otras = frases.filter(f => f.id !== anterior);
  const de = otras.length ? otras : frases;
  return de[Math.floor(azar() * de.length)] || null;
}
