// Piezas de interfaz que comparten las pantallas del cochinito.
import React from "react";
import { T } from "../../ui";
import { Encabezado } from "../jacaranda/base";
import { C, PapelPicado } from "./dibujos";
export { conPareja } from "../cobija/base";

export const Cabeza = ({ p, children }) => <><Encabezado titulo={p.titulo}>{children || p.subtitulo}</Encabezado><PapelPicado /></>;
export const titulo = (fontSize = 18) => ({ fontFamily: T.fontTitle, fontWeight: 800, fontSize, lineHeight: 1.25, color: C.tinta });
export const texto = (fontSize = 14.5) => ({ fontFamily: T.font, fontWeight: 700, fontSize, lineHeight: 1.35, color: C.tinta });

export const Tarjeta = ({ color = "#fff", style, children, ...x }) => (
  <div {...x} style={{ boxSizing: "border-box", padding: "11px 14px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: color, textAlign: "center", ...style }}>{children}</div>
);
// Tarjeta que se toca. `radio`: solo una; si no, varias
export const Boton = ({ on, radio, color = "#fff", colorOn = C.verde, style, children, ...x }) => (
  <button type="button" {...(radio ? { role: "radio" } : { role: "checkbox" })} aria-checked={!!on} className="ml-press" {...x}
    style={{ boxSizing: "border-box", minWidth: 0, minHeight: 52, padding: "5px 8px 5px 11px", display: "flex", alignItems: "center", gap: 9, borderRadius: 16, border: `2.2px solid ${C.linea}`, background: on ? colorOn : color, textAlign: "left", cursor: "pointer", opacity: x.disabled ? 0.5 : 1, ...titulo(14.5), lineHeight: 1.2, ...style }}>{children}</button>
);
export const Dos = ({ children, ...x }) => <div {...x} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>{children}</div>;
// En pantallas angostas el texto se acomoda solo
export const enRenglones = t => <span className="mk-lineas">{t}</span>;
