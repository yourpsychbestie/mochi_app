// Cuentas del zoom de los mapas (jardín y casita).

// `llena`: escala en que el mapa cubre la vista sin huecos. Es lo más lejos que se llega,
// salvo en pantalla completa (`holgado`), donde se puede ver más chico. Lo más cerca: al doble
export function limitesZoom(ancho, alto, mapa, holgado = false) {
  const llena = Math.max(ancho / mapa.w, alto / mapa.h, 0.1);
  return { llena, min: holgado ? Math.max(ancho / mapa.w, llena * 0.5) : llena, max: Math.max(2, llena * 2) };
}

// Cuánto deslizar para que el punto `p` del mapa quede en `pantalla`
export const anclar = (p, escala, pantalla) => p * escala - pantalla;

// Centro y separación de dos dedos, medidos desde la esquina de la vista
export const medir = (a, b, caja) => ({
  x: (a.clientX + b.clientX) / 2 - caja.left,
  y: (a.clientY + b.clientY) / 2 - caja.top,
  d: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
});
