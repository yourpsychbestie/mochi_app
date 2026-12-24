// Piezas de interfaz que comparten las pantallas de la cobija.
import React from "react";
import { T } from "../../ui";
import { Corazon, Palomita } from "../jacaranda/dibujos";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { C } from "./dibujos";

// Pone el nombre de la pareja (o "tu pareja") y la mayúscula del principio
export const conPareja = (t, nombre) => conNombre(t, nombreO(nombre)).replace(/^./, l => l.toUpperCase());

const EnBlanco = ({ children }) => <span style={{ color: "#EFE7FF" }}>{children}</span>;
// Título sobre el fondo de noche
export const EncabezadoNoche = ({ titulo, children }) => (
  <div style={{ padding: "4px 18px 0", flexShrink: 0, textAlign: "center" }}>
    <h1 style={{ margin: 0, color: "#fff", fontFamily: T.fontTitle, fontWeight: 800, fontSize: "clamp(23px, 7.2vw, 29px)", lineHeight: 1.15, textWrap: "balance" }}>{titulo}</h1>
    {children && <p style={{ margin: "4px 0 0", fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}><EnBlanco>{children}</EnBlanco></p>}
  </div>
);
export const Privado = ({ children }) => (
  <div style={{ display: "flex", justifyContent: "center", marginTop: 8, flexShrink: 0 }}>
    <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 14px", borderRadius: 16, background: "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14 }}>
      <svg viewBox="0 0 14 17" width="13" aria-hidden="true"><path fillRule="evenodd" d="M3 7V5C3 1.5 5 0 7 0C9 0 11 1.5 11 5V7H12.5C13.5 7 14 7.5 14 8.5V15.5C14 16.5 13.5 17 12.5 17H1.5C0.5 17 0 16.5 0 15.5V8.5C0 7.5 0.5 7 1.5 7ZM5 7H9V5C9 3 8 2 7 2C6 2 5 3 5 5Z" fill={C.fuerte} /></svg>{children}
    </span>
  </div>
);
// Renglón que se elige, con su palomita
export function Renglon({ on, color, onClick, children, izquierda }) {
  return (
    <button type="button" role="radio" aria-checked={on} onClick={onClick} className="ml-press"
      style={{ position: "relative", width: "100%", boxSizing: "border-box", minHeight: 48, padding: "6px 14px", display: "flex", alignItems: "center", justifyContent: izquierda ? "flex-start" : "center", gap: 12, borderRadius: 15, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: color, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.2, textAlign: izquierda ? "left" : "center", cursor: "pointer" }}>
      {children}{on && <Palomita size={26} style={{ position: "absolute", top: -10, right: -7 }} />}
    </button>
  );
}
// Tarjeta de cómo se ve el gesto en la rutina
export const TarjetaRutina = ({ texto, detalle, etiqueta }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: "#FDE0E8" }}>
    <span aria-hidden="true" style={{ width: 35, height: 35, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: "#fff" }} />
    <span aria-live="polite" style={{ minWidth: 0 }}>
      <span style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17.5, lineHeight: 1.2 }}>{texto}</span>
      <span style={{ display: "block", color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3 }}>{detalle}</span>
      <span style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2, color: C.fuerteTexto, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14 }}><Corazon ancho={13} />{etiqueta}</span>
    </span>
  </div>
);
