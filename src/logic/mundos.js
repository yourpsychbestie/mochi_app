// Lógica de los mundos de las semillas (src/lessons/mundos), sin dibujo.
import { textoListo } from "./leccionFlow";

// En los mundos, el dibujo reemplaza al emoji con el que empieza el título
export const sinEmoji = (t = "") => String(t).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");

// Líneas de la hojita "Mi mensaje" (Semilla no.13). `actual`: la parte que se contesta en esta pantalla.
const LINEAS = [
  { id: "paso", vacia: "Lo que pasó" },
  { id: "sentimiento", vacia: "Cómo me siento", con: "Siento" },
  { id: "necesidad", vacia: "Lo que necesito", con: "Necesito" },
  { id: "pido", vacia: "Lo que pido" },
];
export const lineasHojita = (partes = {}, actual = null) => LINEAS.map(l => {
  const lleno = textoListo(partes[l.id]);
  return { id: l.id, texto: lleno && l.con ? `${l.con} ${partes[l.id].trim()}` : l.vacia, estado: l.id === actual ? "actual" : lleno ? "listo" : "falta" };
});
