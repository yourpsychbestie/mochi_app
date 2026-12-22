// Cuentas del zoom de los mapas (jardín y casita).

// `min`: lo más lejos, y así se entra: el mapa cubre justo toda la vista, para que nunca se vea
// el color de atrás en los bordes. Lo más cerca: al doble.
export function limitesZoom(ancho, alto, mapa) {
  const min = Math.max(ancho / mapa.w, alto / mapa.h, 0.1);
  return { min, max: Math.max(2, min * 2) };
}

// Cuánto deslizar para que el punto `p` del mapa quede en `pantalla`
export const anclar = (p, escala, pantalla) => p * escala - pantalla;

// Curva suave de ida y vuelta (0 → 1)
export const suavizar = k => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);

// Centro y separación de dos dedos, medidos desde la esquina de la vista
export const medir = (a, b, caja) => ({
  x: (a.clientX + b.clientX) / 2 - caja.left,
  y: (a.clientY + b.clientY) / 2 - caja.top,
  d: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
});
