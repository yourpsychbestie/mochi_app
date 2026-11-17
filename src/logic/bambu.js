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
