// Reglas de la casita: qué cuartos están abiertos y qué muebles se ven.
// Los muebles se guardan en el mismo mapa del jardín con prefijo: garden.casa_estufa = true | "owned".
import { CUARTOS } from "../content/casa";

export const claveMueble = id => `casa_${id}`;

// Cuentan las de los dos: si ambos terminan la misma, son dos
export const semillasEntreLosDos = lessonsDone =>
  Object.values(lessonsDone || {}).reduce((n, l) => n + (l?.owner === true ? 1 : 0) + (l?.partner === true ? 1 : 0), 0);

// Semillas y racha más larga nunca bajan, así que un cuarto abierto no se vuelve a cerrar
export function avanceCuarto(cuarto, { lessonsDone, rachaMasLarga = 0 } = {}) {
  if (!cuarto.abre) return { abierto: true, lleva: 0, meta: 0 };
  const total = cuarto.abre.tipo === "racha" ? rachaMasLarga : semillasEntreLosDos(lessonsDone);
  return { abierto: total >= cuarto.abre.n, lleva: Math.min(total, cuarto.abre.n), meta: cuarto.abre.n };
}

export const textoAbre = ({ tipo, n }) => (tipo === "racha" ? `Junten una racha de ${n} días` : `Terminen ${n} semillas entre los dos`);
export const textoLleva = ({ tipo }, { lleva, meta }) => (tipo === "racha" ? `Su mejor racha: ${lleva} de ${meta} días` : `Llevan ${lleva} de ${meta}`);

// Lo que recibe la tienda para comprar, poner y quitar
export const itemsDeCuarto = cuarto => cuarto.muebles.map(m => ({ id: claveMueble(m.id), name: m.name, cost: m.cost, mini: `/casa/mini/${m.id}.webp`, casa: true }));

export const mueblesPuestos = garden => CUARTOS.flatMap(c => c.muebles).filter(m => garden?.[claveMueble(m.id)] === true);
