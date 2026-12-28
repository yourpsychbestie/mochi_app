// Ejercicio que se ofrece al terminar una lección. Muchas lecciones terminan en Raíces ("Ver mi rutina"),
// así que espera en este teléfono y aparece al volver al Camino, hasta que contesten "Hacerlo ahora" o "Ahora no".
// Solo se guarda la lección más reciente, para no juntar invitaciones.
const clave = usuario => `mochi_practica_${usuario || "guest"}`;

export function leerPractica(usuario, almacen = globalThis.localStorage) {
  try { return almacen?.getItem(clave(usuario)) || null; } catch { return null; }
}
export function guardarPractica(usuario, leccion, almacen = globalThis.localStorage) {
  try { almacen?.setItem(clave(usuario), leccion); } catch { /* sin espacio o modo privado: solo se ofrece si no sale del Camino */ }
}
export function borrarPractica(usuario, almacen = globalThis.localStorage) {
  try { almacen?.removeItem(clave(usuario)); } catch { /* nada */ }
}
