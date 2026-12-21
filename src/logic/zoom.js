// Cuentas del zoom de los mapas (jardín y casita).

// `llena`: escala en que el mapa cubre toda la vista.
// `min`: lo más lejos. Se puede alejar hasta la mitad de `llena` (o hasta ver todo el ancho del mapa,
// lo que llegue primero), sin huecos a los lados; arriba y abajo queda aire.
// `inicial`: así se entra, ya un poco alejado para que se note que hay más mapa.
// En pantalla completa (`holgado`) se entra todavía más lejos. Lo más cerca: al doble.
export function limitesZoom(ancho, alto, mapa, holgado = false) {
  const llena = Math.max(ancho / mapa.w, alto / mapa.h, 0.1);
  const min = Math.min(llena, Math.max(ancho / mapa.w, llena * 0.5));
  const inicial = Math.max(min, llena * (holgado ? 0.55 : 0.78));
  return { llena, min, inicial, max: Math.max(2, llena * 2) };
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
