// Piezas de interfaz que comparten las pantallas del cielo.
import React from "react";
import { T } from "../../ui";
import { nombreO } from "../../../logic/jacaranda";
import { Palomita } from "../jacaranda/dibujos";
import { C } from "./dibujos";

export { EncabezadoNoche, Renglon, TarjetaRutina } from "../cobija/base";

// Pone el nombre de la pareja (o "tu pareja") y la mayúscula al principio de cada oración
export const conPareja = (t, nombre) => String(t || "").replaceAll("{pareja}", nombreO(nombre)).replace(/(^|\. )tu pareja/g, "$1Tu pareja");

export const Cuenta = ({ children }) => <div aria-live="polite" style={{ textAlign: "center", color: C.fuerteTexto, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14, lineHeight: 1.2, marginBottom: 2 }}>{children}</div>;
export const Pregunta = ({ id, children }) => <h2 id={id} style={{ margin: 0, textAlign: "center", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.25 }}>{children}</h2>;
export const Texto = ({ children, style }) => <p style={{ margin: "3px 0 0", textAlign: "center", color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.35, ...style }}>{children}</p>;

// Tres respuestas lado a lado
export const Respuestas = ({ opciones, valor, onElegir, etiqueta }) => (
  <div role="radiogroup" aria-labelledby={etiqueta} style={{ display: "flex", gap: 9, marginTop: 12 }}>
    {opciones.map(o => {
      const on = valor === o.id;
      return (
        <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => onElegir(o.id)} className="ml-press"
          style={{ position: "relative", flex: "1 1 0", minWidth: 0, minHeight: 46, boxSizing: "border-box", padding: "4px 3px", borderRadius: 14, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: on ? C.amarillo : "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: "clamp(13px, 3.8vw, 15px)", lineHeight: 1.1, cursor: "pointer" }}>
          {o.label}{on && <Palomita size={23} style={{ position: "absolute", top: -11, right: -6 }} />}
        </button>
      );
    })}
  </div>
);
