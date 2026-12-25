import React from "react";
import { T } from "../../ui";
import { C, Puente } from "./dibujos";
import { conPareja, Encabezado, Pregunta } from "./base";
import { Nota } from "../jacaranda/base";

export default function Portada({ p, nombrePareja }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <Puente vacio={p.vacio} nombre={conPareja("{pareja}", nombrePareja)} />
    </>
  );
}
Portada.fondo = "#FFEDB5";
Portada.Barra = ({ p }) => (
  <>
    <Pregunta nota={p.explica}>{p.bandeja}</Pregunta>
    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
      {p.pasos.map((x, i) => (
        <li key={x} style={{ display: "flex", alignItems: "center", gap: 11, minHeight: 38, boxSizing: "border-box", padding: "4px 10px", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: [C.rosa, C.amarillo, C.azul][i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.2 }}>
          <span style={{ width: 26, height: 26, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: "#fff", fontSize: 15 }}>{i + 1}</span>{x}
        </li>
      ))}
    </ol>
    {p.duracion && <Nota>{p.duracion}</Nota>}
  </>
);
