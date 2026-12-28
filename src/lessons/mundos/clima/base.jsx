// Piezas de interfaz que comparten las pantallas del clima.
import React from "react";
import { T } from "../../ui";
import { Palomita } from "../jacaranda/dibujos";
import { C } from "./dibujos";
export { campo, comillas, conPareja, Encabezado, Opcion, Pregunta, Privado, Recuadro, TarjetaRutina, Texto } from "../estanque/base";

export const COLORES = [C.rosa, C.azul, C.amarillo, C.durazno, C.lila, C.verde];
const titulo = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };
export const Letra = ({ children, d = 32 }) => <span aria-hidden="true" style={{ width: d, height: d, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: C.papel, ...titulo, fontSize: d * 0.55, lineHeight: 1 }}>{children}</span>;
// STOP y TIPP: cada letra con lo que quiere decir
export const Letras = ({ letras }) => (
  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 7 }}>
    {letras.map((l, i) => (
      <li key={l.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 10px", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: [C.rosa, C.amarillo, C.azul, C.lila][i], textAlign: "left" }}>
        <Letra>{l.letra}</Letra>
        <span style={{ minWidth: 0, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3 }}><b style={{ display: "block", ...titulo, fontSize: 16 }}>{l.nombre}:</b>{l.texto}</span>
      </li>
    ))}
  </ul>
);
// Renglón con su letra, para ordenar el STOP y elegir de TIPP
export const Renglon = ({ letra, nombre, on, color, apagado, onClick, className = "ml-press", ...x }) => (
  <button type="button" {...x} onClick={onClick} className={className}
    style={{ position: "relative", width: "100%", minHeight: 44, boxSizing: "border-box", padding: "4px 10px", display: "flex", alignItems: "center", gap: 11, textAlign: "left", borderRadius: 14, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${apagado ? "#A79FCB" : C.linea}`, background: apagado ? "#ECE6F4" : color, ...titulo, fontSize: 16.5, lineHeight: 1.2, cursor: apagado ? "default" : "pointer" }}>
    {letra && <Letra d={28}>{letra}</Letra>}<span style={{ flex: 1 }}>{nombre}</span>
    {apagado && <Palomita size={24} />}{on && <Palomita size={24} style={{ position: "absolute", top: -10, right: -6 }} />}
  </button>
);
