// Defusión cognitiva (Semilla no.11). El pensamiento es lo más delicado de la semilla:
// se guarda SOLO en este teléfono (localStorage), nunca en la cuenta ni en el documento compartido.
// Solo se guarda la última vez: cada práctica reemplaza a la anterior.

const clave = usuario => `mochi_semilla11_defusion_${usuario || "guest"}`;

// "que mi pareja no me quiere" → "mi pareja no me quiere" (la frase ya trae "…de que")
export const sinQueInicial = (t = "") => String(t || "").trim().replace(/^que\s+/i, "");

// Lo que escribió en el paso (Escribir guarda { texto, compartido }); "" si lo saltó
export const textoDefusion = v => String((typeof v === "string" ? v : v?.texto) || "").trim();

// "Estoy teniendo el pensamiento de que [su texto]"
export const fraseDefusion = (inicio, texto) => `${inicio} ${sinQueInicial(texto)}`;

// ¿Bajó lo que le jala el pensamiento? (escala 1 a 5)
export const bajo = (antes, despues) => typeof antes === "number" && typeof despues === "number" && despues < antes;

export function leerDefusion(usuario, almacen = globalThis.localStorage) {
  try { return JSON.parse(almacen?.getItem(clave(usuario)) || "null"); } catch { return null; }
}

export function guardarDefusion(usuario, { pensamiento, antes, despues }, ahora = Date.now(), almacen = globalThis.localStorage) {
  const datos = { pensamiento: pensamiento ?? null, antes: antes ?? null, despues: despues ?? null, fecha: new Date(ahora).toISOString() };
  try { almacen?.setItem(clave(usuario), JSON.stringify(datos)); } catch { /* sin espacio o modo privado: no se guarda */ }
  return datos;
}

export function borrarDefusion(usuario, almacen = globalThis.localStorage) {
  try { almacen?.removeItem(clave(usuario)); } catch { /* nada */ }
}
