// Reglas de los regalos de las lecciones. Sin React ni Firebase.
// Lo entregado vive en el álbum de la pareja: album.regalos = { leccion: true }
import { REGALOS } from "../content/regalos";
import { CUARTOS } from "../content/casa";
import { claveMueble } from "./casa";

const ITEMS = new Set(Object.values(REGALOS).map(r => r.item));

// Lecciones que alguien de la pareja terminó y cuyo regalo no ha llegado
export const regalosPendientes = (album, lessonsDone) => (!album ? [] // todavía no llega lo guardado
  : Object.keys(REGALOS).filter(id => !album.regalos?.[id] && (lessonsDone?.[id]?.owner === true || lessonsDone?.[id]?.partner === true)));

// Qué cambia al entregar. null = no hay nada que entregar. Si ya tenían el objeto, se queda como está y va su valor en bambú.
// Si falta deshacer el Jardín Mochi se espera: ese ajuste también cuenta los objetos del jardín.
export function calcularEntrega({ garden, album, jm } = {}, lecciones) {
  if (jm?.v && !jm.revertido) return null;
  const ids = lecciones.filter(id => REGALOS[id] && !album?.regalos?.[id]);
  if (!ids.length) return null;
  const regalos = ids.map(leccion => ({ leccion, bambu: garden?.[REGALOS[leccion].item] ? REGALOS[leccion].cost : 0 }));
  return {
    regalos,
    bambu: regalos.reduce((t, r) => t + r.bambu, 0),
    garden: Object.fromEntries(regalos.filter(r => !r.bambu).map(r => [REGALOS[r.leccion].item, true])),
    entregados: Object.fromEntries(ids.map(id => [id, true])),
  };
}

export const aplicarEntrega = ({ garden, album }, r) => ({
  garden: { ...garden, ...r.garden },
  album: { ...album, regalos: { ...(album?.regalos || {}), ...r.entregados } },
});

// Los regalos no se compran; quien ya tiene uno lo sigue viendo para ponerlo o quitarlo
export const seVende = (item, garden) => !ITEMS.has(item.id) || Boolean(garden?.[item.id]);

// null = va en el jardín
export const cuartoDeRegalo = leccion => CUARTOS.find(c => c.muebles.some(m => claveMueble(m.id) === REGALOS[leccion].item)) || null;
