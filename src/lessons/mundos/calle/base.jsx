// Piezas de interfaz que comparten las pantallas de la calle.
import React, { useEffect, useRef } from "react";
import { T } from "../../ui";
import { C, Corazon } from "./dibujos";
export { campo, comillas, conPareja, Encabezado, Opcion, Pregunta, Privado, Recuadro, Rejilla, TarjetaRutina, Texto } from "../estanque/base";

export const COLORES = [C.rosa, C.azul, C.amarillo, C.durazno, C.lila, C.verde];
export const letra = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };
export const mayuscula = t => String(t || "").replace(/^./, l => l.toUpperCase());
export const Numero = ({ children, d = 26 }) => <span aria-hidden="true" style={{ width: d, height: d, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: "#fff", ...letra, fontSize: d * 0.58, lineHeight: 1 }}>{children}</span>;
// En pantallas bajitas, lo que aparece al contestar se acerca solo a la vista
export function useALaVista(dato) {
  const ref = useRef(null), antes = useRef(dato);
  useEffect(() => {
    if (antes.current === dato) return;
    antes.current = dato;
    if (dato) ref.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
  }, [dato]);
  return ref;
}
// "Gracias por contarme 💛": el corazón va dibujado
export function ConCorazon({ children }) {
  const t = String(children || ""), limpio = t.replace(/\s*💛\s*$/u, "");
  return limpio === t ? t : <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>{limpio}<svg viewBox="-1 -1 22 21" width="18" aria-hidden="true"><Corazon x={0} y={0} /></svg></span>;
}
