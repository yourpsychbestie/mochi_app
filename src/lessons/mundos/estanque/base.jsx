// Piezas de interfaz que comparten las pantallas del estanque.
import React from "react";
import { T } from "../../ui";
import { C, Capa, DIBUJO, Imagen } from "./dibujos";
export { conPareja, Opcion, Pregunta, Privado, Recuadro, Rejilla, TarjetaRutina, Texto } from "../puente/base";

// `largo`: títulos de dos renglones
export const Encabezado = ({ titulo, largo, children }) => (
  <div style={{ padding: "2px 16px 0", flexShrink: 0, textAlign: "center" }}>
    <h1 style={{ margin: 0, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: largo ? "clamp(20px, 6.1vw, 24px)" : "clamp(23px, 7.2vw, 28px)", lineHeight: 1.2, textWrap: "balance" }}>{titulo}</h1>
    {children && <p style={{ margin: "4px 0 0", color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.3, textWrap: "balance" }}>{children}</p>}
  </div>
);
export const comillas = t => String(t || "").replace(/"([^"]*)"/g, "“$1”");
export const campo = { width: "100%", boxSizing: "border-box", padding: "11px 14px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.font, fontSize: 16, fontWeight: 700, lineHeight: 1.4, outline: "none", resize: "none", display: "block" };

// Seres del estanque
export const Panda = ({ x, y, w = 152 }) => <div className="me-respira" style={{ position: "absolute", left: x, top: y, width: w }}><img src={DIBUJO.panda} alt="" style={{ width: "100%", display: "block" }} /></div>;
export const Abrazo = ({ x = 109, y = 292, w = 173 }) => <Imagen src={DIBUJO.abrazo} x={x} y={y} w={w} />;
export const Sauce = ({ x, y, w = 150 }) => <Imagen src={DIBUJO.sauce} x={x} y={y} w={w} />;
export const Loto = ({ x, y, w = 46 }) => <Imagen src={DIBUJO.loto} x={x} y={y} w={w} />;
export const Koi = ({ x, y, w = 26 }) => <img className="me-koi" src={DIBUJO.koi} alt="" style={{ position: "absolute", left: x, top: y, width: w, pointerEvents: "none" }} />;
export { Capa };
