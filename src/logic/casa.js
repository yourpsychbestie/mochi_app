// Reglas de la casita: qué cuartos están abiertos y qué muebles se ven.
// Los muebles se guardan en el mismo mapa del jardín con prefijo: garden.casa_estufa = true | "owned".
import { CUARTOS, DIBUJOS } from "../content/casa";

export const claveMueble = id => `casa_${id}`;

// Cuentan las de los dos: si ambos terminan la misma, son dos
export const semillasEntreLosDos = lessonsDone =>
  Object.values(lessonsDone || {}).reduce((n, l) => n + (l?.owner === true ? 1 : 0) + (l?.partner === true ? 1 : 0), 0);

// Las semillas nunca bajan, así que un cuarto abierto no se vuelve a cerrar.
// `antesRacha`: la Recámara se abría con una racha; a quien ya la tenía abierta no se le cierra.
export function avanceCuarto(cuarto, { lessonsDone, rachaMasLarga = 0 } = {}) {
  if (!cuarto.abre) return { abierto: true, lleva: 0, meta: 0 };
  const { n, antesRacha } = cuarto.abre, total = semillasEntreLosDos(lessonsDone);
  const abierto = total >= n || (!!antesRacha && rachaMasLarga >= antesRacha);
  return { abierto, lleva: Math.min(total, n), meta: n };
}

export const textoAbre = ({ n }) => `Terminen ${n} semillas entre los dos`;
export const textoLleva = ({ lleva, meta }) => `Llevan ${lleva} de ${meta}`;

// Lo que recibe la tienda para comprar, poner y quitar
export const itemsDeCuarto = cuarto => cuarto.muebles.map(m => ({ id: claveMueble(m.id), name: m.name, cost: m.cost, mini: `${DIBUJOS}/mini/${m.id}.webp`, casa: true }));

export const mueblesPuestos = garden => CUARTOS.flatMap(c => c.muebles).filter(m => garden?.[claveMueble(m.id)] === true);
