// Cuentas del zoom de los mapas (jardín y casita).

// `llena`: escala en que el mapa cubre toda la vista. En el recuadro de la pantalla es lo más lejos
// que se llega y así se entra. En pantalla completa (`holgado`) se puede alejar hasta la mitad
// (sin huecos a los lados; arriba y abajo queda aire) y se entra un poco más lejos que `llena`.
// Lo más cerca: al doble.
export function limitesZoom(ancho, alto, mapa, holgado = false) {
  const llena = Math.max(ancho / mapa.w, alto / mapa.h, 0.1);
  const min = holgado ? Math.min(llena, Math.max(ancho / mapa.w, llena * 0.5)) : llena;
  return { llena, min, inicial: holgado ? Math.max(min, llena * 0.7) : llena, max: Math.max(2, llena * 2) };
}

// Cuánto deslizar para que el punto `p` del mapa quede en `pantalla`
export const anclar = (p, escala, pantalla) => p * escala - pantalla;

// Centro y separación de dos dedos, medidos desde la esquina de la vista
export const medir = (a, b, caja) => ({
  x: (a.clientX + b.clientX) / 2 - caja.left,
  y: (a.clientY + b.clientY) / 2 - caja.top,
  d: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
});
