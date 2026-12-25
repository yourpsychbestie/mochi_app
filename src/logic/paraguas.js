// Semilla no.15 "Un mal día, en equipo": las nubes, el aguacero, la frase y el hábito que va a la rutina "Yo". Sin interfaz.
import { alternarOpcion, textoListo } from "./leccionFlow";
import { gestoPuente, tablasDe, textoGesto } from "./puente";

export { gestoPuente as habitoElegido, tablasDe as ayudasDe, textoGesto as textoHabito };

// ── Las nubes ── respuestas.nubes = [ids]; la que escribe es "otra" y su texto va en `nubeOtra`
export const nubesDe = (p, r = {}) => (r.nubes || [])
  .map(id => (id === "otra" ? { id, label: (r.nubeOtra || "").trim() } : p.opciones.find(o => o.id === id && !o.excluyente)))
  .filter(o => o && textoListo(o.label));
export const tocarNube = (p, r = {}, id) => ({ nubes: alternarOpcion(p, r.nubes, id), ...(id === "otra" ? { nubeOtra: "" } : {}) });
export const escribirNube = (p, r = {}, texto) => ({
  nubes: [...(r.nubes || []).filter(id => id !== "otra" && !p.opciones.find(o => o.id === id)?.excluyente), "otra"], nubeOtra: texto.trim(),
});

// ── El aguacero ── se puede cambiar de respuesta para ver a quién tapa el paraguas
export const responderAguacero = (p, r = {}, escenaId, opcionId) => {
  const q = r[p.campo] || {};
  return { [p.campo]: { ...q, respuestas: { ...(q.respuestas || {}), [escenaId]: opcionId } } };
};
// ¿Los tapa a los dos? Mientras no contesta, el paraguas sigue del lado de quien responde
export const tapaALosDos = (escena, elegida) => !!escena.opciones.find(o => o.id === elegida)?.losDos;

// ── La frase ── con "…" donde todavía no elige
export function fraseTampoco(p, r = {}) {
  const parte = g => g.opciones.find(o => o.id === r[g.campo])?.frase || "…";
  return p.frase.replace("{necesito}", parte(p.necesito)).replace("{cuando}", parte(p.cuando));
}
