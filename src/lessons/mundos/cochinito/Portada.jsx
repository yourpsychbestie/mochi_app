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
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
      {p.pasos.map(x => (
        <li key={x.titulo} style={{ display: "flex", alignItems: "center", gap: 14, padding: "6px 14px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: COLOR[x.flecha] || LILA }}>
          <span style={{ width: 62, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><MonedaUI size={34} />{x.flecha && <FlechaUI a={x.flecha} />}</span>
          <span><span style={{ display: "block", ...titulo(17) }}>{x.titulo}</span><span style={{ display: "block", ...texto(14.5) }}>{x.texto}</span></span>
        </li>
      ))}
    </ul>
    <Nota>{p.nota}</Nota>
  </>
);
