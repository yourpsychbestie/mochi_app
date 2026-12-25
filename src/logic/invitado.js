// "Probar sin cuenta": el progreso vive solo en este teléfono, en una sola clave.
// Lo privado (diario, Raíces, frasquito, tests) ya se guarda aparte, en claves que terminan en "_guest".

export const CLAVE_INVITADO = "mochi_prog_guest";
const FOTO = "mochi_foto_guest_";
const almacenDe = a => a || globalThis.localStorage;

export function leerInvitado(almacen) {
  try {
    const p = JSON.parse(almacenDe(almacen).getItem(CLAVE_INVITADO) || "null");
    return p && typeof p === "object" && !Array.isArray(p) ? p : null;
  } catch { return null; }
}

export function guardarInvitado(progreso, almacen) {
  try { almacenDe(almacen).setItem(CLAVE_INVITADO, JSON.stringify(progreso)); return true; } catch { return false; }
}

// Cada foto va en su propia clave: si el teléfono ya no tiene espacio, se pierde la foto y no el progreso
export function guardarFotoInvitado(id, foto, almacen) {
  try { almacenDe(almacen).setItem(FOTO + id, foto); return true; } catch { return false; }
}
export function leerFotoInvitado(id, almacen) {
  try { return almacenDe(almacen).getItem(FOTO + id); } catch { return null; }
}
export function quitarFotoInvitado(id, almacen) {
  try { almacenDe(almacen).removeItem(FOTO + id); } catch { /* nada */ }
}

// Al eliminar: todo lo que dejó quien probó sin cuenta, sin tocar lo de otras cuentas del mismo teléfono
const esDeInvitado = k => k.startsWith("mochi_") && (k.endsWith("_guest") || k.startsWith(FOTO));
export function borrarInvitado(almacen) {
  try {
    const a = almacenDe(almacen);
    Array.from({ length: a.length }, (_, i) => a.key(i)).filter(k => k && esDeInvitado(k)).forEach(k => a.removeItem(k));
  } catch { /* nada */ }
}
