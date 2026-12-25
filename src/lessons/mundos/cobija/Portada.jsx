import React from "react";
import { T } from "../../ui";
import { Encabezado, Nota, TituloBandeja } from "../jacaranda/base";
import { Aguja, Asiento, C, Cobija, Imagen, Lienzo, PANDA, PISO, Sala, Sillon } from "./dibujos";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo piso={PISO} minimo="min(250px, 21vh)">
        <Sala /><Sillon /><Asiento />
        <Imagen src={PANDA.platicando} x={88} y={322} w={214} />
        <Cobija y={480} h={50} enBlanco /><Aguja x={148} y={484} />
      </Lienzo>
    </>
  );
}
Portada.fondo = "#FFE3D3";
Portada.Barra = ({ p }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 7 }}>
      {p.pasos.map((x, i) => (
        <li key={x} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15.5, fontWeight: 700, lineHeight: 1.25 }}>
          <span style={{ width: 28, height: 28, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: 9, border: `2.2px solid ${C.linea}`, background: [C.rosa, C.amarillo, C.verde, C.azul][i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15 }}>{i + 1}</span>{x}
        </li>
      ))}
    </ol>
    <Nota>{p.duracion}</Nota>
  </>
);
