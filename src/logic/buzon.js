// Buzoncito de mensajes de amor: qué mensajes de la pareja siguen sin leerse en este teléfono.
// Se guardan ids y no una fecha, porque la hora la pone el teléfono de quien envía y puede ir atrasada.
const DIAS_SIN_REGISTRO = 7;

export const claveBuzon = (user) => `mochi_buzon_vistos_${user?.uid || user?.code || "guest"}`;

// vistos = null: nunca se ha abierto el buzón. Solo cuenta lo reciente, para que quien ya
// usaba la app no reciba como "nuevos" todos sus mensajes viejos.
export function mensajesNuevos(mensajes, vistos, ahora = Date.now()) {
  if (Array.isArray(vistos)) {
    const set = new Set(vistos.map(String)); // los ids viajan como número o como texto
    return mensajes.filter(m => !set.has(String(m.id)));
  }
  const desde = ahora - DIAS_SIN_REGISTRO * 86400000;
  return mensajes.filter(m => new Date(m.time || 0).getTime() >= desde);
}

export const textoNuevos = (n) => `${n} ${n === 1 ? "nuevo" : "nuevos"}`;
