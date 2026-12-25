// Piezas de interfaz que comparten las pantallas del puente.
import React from "react";
import { T } from "../../ui";
import { Palomita } from "../jacaranda/dibujos";
import { C } from "./dibujos";
export { conPareja, EncabezadoNoche } from "../cobija/base";
export { Encabezado, Fila, Ficha } from "../jacaranda/base";

const titulo = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };
export const Pregunta = ({ children, id, nota }) => (
  <div style={{ textAlign: "center", marginBottom: 10 }}>
    <h2 id={id} style={{ ...titulo, margin: 0, fontSize: 19, lineHeight: 1.25, textWrap: "balance" }}>{children}</h2>
    {nota && <p style={{ margin: "2px 0 0", color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.3, textWrap: "balance" }}>{nota}</p>}
  </div>
);
export const Cuenta = ({ children }) => <div style={{ display: "flex", justifyContent: "center", marginBottom: 7 }}><span style={{ ...titulo, padding: "2px 16px", borderRadius: 14, background: C.lila, fontSize: 14, lineHeight: 1.5 }}>{children}</span></div>;
export const Texto = ({ children, fuerte, ...x }) => <p {...x} style={{ margin: "10px 0 0", textAlign: "center", color: fuerte ? C.tinta : C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.35, textWrap: "balance" }}>{children}</p>;
export const Recuadro = ({ children, color = "#FDE0EA", orilla, ...x }) => <div {...x} style={{ marginTop: 10, padding: "9px 12px", borderRadius: 14, border: orilla ? `2px solid ${orilla}` : "none", background: color, color: C.tinta, textAlign: "center", fontSize: 15, fontWeight: 700, lineHeight: 1.35, textWrap: "balance" }}>{children}</div>;
export const Privado = ({ children, izquierda }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: izquierda ? "flex-start" : "center", gap: 7, color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3 }}>
    <svg viewBox="0 0 14 19" width="13" aria-hidden="true" style={{ flexShrink: 0 }}><path d="M2 10V6C2 -1 12 -1 12 6V10H9.5V6C9.5 2.5 4.5 2.5 4.5 6V10Z" fill={C.tinta} /><rect y="8" width="14" height="11" rx="3" fill={C.tinta} /></svg>{children}
  </div>
);
// Opción de color con su palomita. `rol`: "radio" (una) o "checkbox" (varias)
export function Opcion({ on, color, onClick, children, rol = "radio", ancha, disabled, izquierda, alto = 44 }) {
  return (
    <button type="button" role={rol} aria-checked={!!on} disabled={disabled} onClick={onClick} className="ml-press"
      style={{ position: "relative", gridColumn: ancha ? "1 / -1" : undefined, width: "100%", minWidth: 0, minHeight: alto, boxSizing: "border-box", padding: "5px 10px", borderRadius: 15, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: color, ...titulo, fontSize: 16, lineHeight: 1.2, textAlign: izquierda ? "left" : "center", opacity: disabled ? 0.45 : 1, cursor: disabled ? "default" : "pointer" }}>
      {children}{on && <Palomita size={24} style={{ position: "absolute", top: -10, right: -6 }} />}
    </button>
  );
}
export const Rejilla = ({ children, ...x }) => <div {...x} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>{children}</div>;
export const TarjetaRutina = ({ texto, privado, color = C.papel, apagada }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: color }}>
    <span aria-hidden="true" style={{ width: 30, height: 30, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: "#fff" }} />
    <span style={{ minWidth: 0 }}>
      <span aria-live="polite" style={{ display: "block", ...titulo, color: apagada ? C.tinta2 : C.tinta, fontSize: 16, lineHeight: 1.25, marginBottom: 3 }}>{texto}</span>
      <Privado izquierda>{privado}</Privado>
    </span>
  </div>
);
