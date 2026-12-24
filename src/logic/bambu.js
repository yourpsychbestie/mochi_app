// Bambú: cálculos puros para poder probarlos.
import { JM_PRECIOS_OBJETOS, JM_PRECIOS_ROPA, JM_REGALO_INICIAL } from "../constants/jardinMochiReversa";

// Al deshacer el Jardín Mochi: se quita lo que se devolvió y se regresa lo gastado en esa tienda.
// `preciosViejos` = precios de la tienda anterior ({ id: costo }).
export function calcularAjusteJm(jm, garden, accessories, preciosViejos) {
  const suma = (obj, precios, sin = []) => Object.keys(obj || {}).reduce((t, id) => t + (obj[id] && !sin.includes(id) ? (precios[id] || 0) : 0), 0);
  const devuelto = suma({ ...(garden || {}), ...(accessories || {}) }, preciosViejos);
  const gastado = suma(jm?.owned, JM_PRECIOS_OBJETOS, JM_REGALO_INICIAL) + suma(jm?.ropaOwned, JM_PRECIOS_ROPA);
  return gastado - devuelto;
}

// Flores retiradas de la tienda: cuánto se devuelve y cómo queda el jardín. null = no hay nada que devolver.
// Quedan en `false` (no se borran) porque Firestore junta los campos del jardín al guardar.
// Si falta deshacer el Jardín Mochi, se espera: ese ajuste también cuenta estas flores.
export function devolverFlores(garden, jm, precios) {
  if (jm?.v && !jm.revertido) return null;
  const ids = Object.keys(precios).filter(id => garden?.[id]);
  if (!ids.length) return null;
  const quitadas = Object.fromEntries(ids.map(id => [id, false]));
  return { bambu: ids.reduce((t, id) => t + precios[id], 0), quitadas, garden: { ...garden, ...quitadas } };
}

// Premios: terminar una lección vale más que leer el consejo del día
export const BAMBU_LECCION = 20;
export const BAMBU_CONSEJO = 5;

// true solo la primera vez del día para esa clave (mensajes, gracias, juegos)
export function primeraDelDia(ls, clave, hoy) {
  if (ls.get(clave) === hoy) return false;
  ls.set(clave, hoy);
  return true;
}
