// Piezas de interfaz que comparten las pantallas de las golondrinas.
import React from "react";
import { T } from "../../ui";
import { nombreO } from "../../../logic/jacaranda";
import { Palomita } from "../jacaranda/dibujos";
import { TituloBandeja } from "../jacaranda/base";
import { C, Pajarito, ave } from "./dibujos";

// Pone el nombre de la pareja (o "tu pareja") todas las veces que aparece, y la mayúscula del principio
export const conPareja = (t, nombre) => String(t || "").replaceAll("{pareja}", nombreO(nombre)).replace(/^./, l => l.toUpperCase());

export const titulo = tam => ({ fontFamily: T.fontTitle, fontWeight: 800, fontSize: tam, lineHeight: 1.2, color: C.tinta });
export const chico = { fontFamily: T.font, color: C.tinta2, fontSize: 14, fontWeight: 700, lineHeight: 1.3 };
export const Bandeja = ({ children, ayuda }) => (
  <div style={{ marginBottom: 10 }}>
    <TituloBandeja>{children}</TituloBandeja>
    {ayuda && <p style={{ ...chico, margin: "-9px 0 0", textAlign: "center", fontSize: 14.5 }}>{ayuda}</p>}
  </div>
);
export const NotaChica = ({ children, ...x }) => <p {...x} style={{ ...chico, margin: "10px 0 0", textAlign: "center", fontSize: 14.5, ...x.style }}>{children}</p>;

// Opción que se elige, con su palomita. `rol`: "radio" (una) o "checkbox" (varias)
export function Opcion({ on, color, onClick, rol = "radio", alto = 46, disabled, children, style, ...x }) {
  return (
    <button {...x} type="button" role={rol} aria-checked={on} disabled={disabled} onClick={onClick} className="ml-press"
      style={{ position: "relative", minWidth: 0, minHeight: alto, boxSizing: "border-box", padding: "5px 9px", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, borderRadius: 15, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`,
        background: color, textAlign: "center", ...titulo(16), cursor: "pointer", opacity: disabled ? 0.5 : 1, ...style }}>
      {children}{on && <Palomita size={26} style={{ position: "absolute", top: -11, right: -7 }} />}
    </button>
  );
}

// Los llamaditos parados en el alambre
export const Alambre = ({ lista, fondo }) => (
  <ul style={{ position: "relative", listStyle: "none", margin: "0 -16px", padding: "4px 8px 0", minHeight: 76, boxSizing: "border-box", display: "flex", justifyContent: "space-around", background: fondo }}>
    <li aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 36, height: 3, background: C.linea }} />
    {lista.map(x => (
      <li key={x.id} style={{ position: "relative", flex: "1 1 0", maxWidth: 150, minWidth: 0, padding: "0 4px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span className="mg-pop" style={{ display: "block" }}><Pajarito t={40} color={ave(x.i)[0]} /></span>
        <span style={{ ...titulo(15), marginTop: 7, textAlign: "center", overflowWrap: "anywhere" }}>{x.label}</span>
      </li>
    ))}
  </ul>
);

// Globo con la punta hacia abajo; `abajo` es su orilla de abajo en las medidas de la escena
export function Globo({ x, abajo, w, punta, color = "#fff", etiqueta, tam = 17, children, ...resto }) {
  return (
    <div {...resto} style={{ position: "absolute", left: x, bottom: 491 - abajo, width: w, boxSizing: "border-box", padding: "8px 5px 10px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: color, textAlign: "center" }}>
      <span style={{ ...chico, display: "block" }}>{etiqueta}</span>
      <span style={{ ...titulo(tam), display: "block", whiteSpace: "pre-line" }}>{children}</span>
      {punta != null && <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={{ position: "absolute", left: punta - 12, top: "calc(100% - 1.5px)" }}><path d="M2 0L12 21L22 0" fill={color} stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>}
    </div>
  );
}
