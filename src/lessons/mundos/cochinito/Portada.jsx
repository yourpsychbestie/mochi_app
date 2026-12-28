import React from "react";
import { Nota, TituloBandeja } from "../jacaranda/base";
import { C, Chispa, EscenaCuarto, FlechaUI, LILA, MonedaG, MonedaUI, ORO } from "./dibujos";
import { Cabeza, texto, titulo } from "./base";

const COLOR = { mete: C.verde, saca: C.durazno };

export default function Portada({ p }) {
  return (
    <>
      <Cabeza p={p} />
      <EscenaCuarto monedas={5}>
        <g className="mk-flota"><MonedaG x={182} y={262} d={36} sw={2.2} /><MonedaG x={142} y={246} d={24} /><MonedaG x={224} y={242} d={26} /></g>
        <Chispa x={118} y={268} t={11} /><Chispa x={256} y={268} t={13} color={ORO} i={1} /><Chispa x={182} y={234} t={10} i={2} />
      </EscenaCuarto>
    </>
  );
}
Portada.fondo = "#BFE8E0";
Portada.Barra = ({ p }) => (
  <>
    <ul style={{ listStyle: "none", margin: "0 0 12px", padding: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
      {p.funciona.map(x => (
        <li key={x.titulo} style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "7px 6px 8px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: COLOR[x.flecha], textAlign: "center" }}>
          <span className="mk-moneda" style={{ display: "flex", alignItems: "center", gap: 8 }}><MonedaUI size={30} /><FlechaUI a={x.flecha} /></span>
          <span style={{ ...titulo(16.5) }}>{x.titulo}</span><span style={{ ...texto(14.5) }}>{x.texto}</span>
        </li>
      ))}
    </ul>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 7 }}>
      {p.pasos.map((x, i) => (
        <li key={x} style={{ display: "flex", alignItems: "center", gap: 10, ...texto(16), textAlign: "left" }}>
          <span style={{ width: 28, height: 28, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: 9, border: `2px solid ${C.linea}`, background: [C.rosa, C.amarillo, LILA][i], ...titulo(15) }}>{i + 1}</span>{x}
        </li>
      ))}
    </ol>
    <Nota>{p.nota}</Nota>
  </>
);
