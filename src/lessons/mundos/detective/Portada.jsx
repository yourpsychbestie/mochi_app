import React from "react";
import { Nota, TituloBandeja } from "../jacaranda/base";
import { Alfiler, C, Consejo, Encabezado, letra, PANDA, Tablero } from "./base";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "16px 0", display: "grid", alignContent: "center" }}>
        <Tablero style={{ padding: 9 }}>
          <div className="md-clava" style={{ position: "relative", padding: "14px 10px 8px", borderRadius: 10, border: `2.2px solid ${C.linea}`, background: "#D8EDFA", display: "grid", placeItems: "center" }}>
            <Alfiler color={C.amarillo} />
            <img src={PANDA("portada")} alt="" style={{ width: "100%", maxWidth: 292, maxHeight: "30vh", objectFit: "contain" }} />
          </div>
        </Tablero>
      </div>
    </>
  );
}
Portada.fondo = C.menta;
Portada.Barra = ({ p }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <ol style={{ listStyle: "none", margin: 0, padding: "0 4px", display: "grid", gap: 10 }}>
      {p.pasos.map((x, i) => (
        <li key={x} style={{ display: "flex", alignItems: "center", gap: 12, ...letra, fontSize: 15.5, lineHeight: 1.2 }}>
          <span aria-hidden="true" style={{ width: 36, height: 36, flexShrink: 0, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: [C.amarillo, C.azul, C.verde][i] }}>{i + 1}</span>{x}
        </li>
      ))}
    </ol>
    <Consejo>{p.nota}</Consejo>
    <Nota>{p.base}</Nota>
  </>
);
