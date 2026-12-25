import React from "react";
import { Encabezado } from "../jacaranda/base";
import { C, Capa, Escena, FONDO, Golondrina, Maceta, NidoChico, Ventana } from "./dibujos";
import { Bandeja, NotaChica, titulo } from "./base";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Escena>
        <Ventana x={148} y={250} w={226} h={190} pandas={{ x: 156, y: 289, w: 210 }} />
        <Capa><NidoChico x={26} y={250} /><g className="mg-flota"><Golondrina x={14} y={298} s={0.82} derecha /></g><Maceta x={44} /></Capa>
      </Escena>
    </>
  );
}
Portada.fondo = FONDO.cielo;
Portada.Barra = ({ p }) => (
  <>
    <Bandeja ayuda={p.explica}>{p.bandeja}</Bandeja>
    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 7 }}>
      {p.pasos.map((x, i) => (
        <li key={x} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 38, boxSizing: "border-box", padding: "4px 10px", borderRadius: 13, border: `2px solid ${C.linea}`, background: [C.amarillo, C.azul, C.verde][i], ...titulo(16) }}>
          <span style={{ width: 25, height: 25, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: "50%", border: `1.8px solid ${C.linea}`, background: "#fff", fontSize: 15, lineHeight: 1 }}>{i + 1}</span>{x}
        </li>
      ))}
    </ol>
    <NotaChica>{p.duracion}</NotaChica>
  </>
);
