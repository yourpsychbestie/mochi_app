import React from "react";
import { T } from "../../ui";
import { Encabezado, Nota, TituloBandeja } from "../jacaranda/base";
import { Brillo, C, Capa, Estrella, Flor, Imagen, Lienzo, Loma, PANDA, Sol, lomita } from "./dibujos";
import { Texto } from "./base";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo piso={lomita(430)} y0={200} alto={302} minimo="min(230px, 26vh)">
        <Capa><Sol x={195} y={375} r={88} />{[[96, 232], [294, 232], [40, 332], [350, 332]].map(([x, y]) => <Estrella key={x} x={x} y={y} t={42} />)}<Brillo x={190} y={204} color="#fff" /></Capa>
        <Loma y={430} />
        <Capa><Flor x={45} y={474} color={C.rosa} /><Flor x={88} y={460} color="#fff" /><Flor x={312} y={460} color={C.lila} /><Flor x={352} y={476} color={C.rosa} /></Capa>
        <Imagen src={PANDA.platicando} x={119} y={389} w={152} />
      </Lienzo>
    </>
  );
}
Portada.fondo = "#FFE3D3";
Portada.Barra = ({ p }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <Texto style={{ marginTop: -6 }}>{p.texto}</Texto>
    <h2 style={{ margin: "14px 0 8px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16.5 }}>{p.pasosTitulo}</h2>
    <ol style={{ listStyle: "none", display: "flex", gap: 9, margin: 0, padding: 0 }}>
      {p.pasos.map((x, i) => <li key={x} style={{ flex: "1 1 0", minHeight: 44, boxSizing: "border-box", padding: "4px 5px", display: "grid", placeItems: "center", textAlign: "center", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: [C.amarillo, "#A9D3F0", C.rosa][i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14.5, lineHeight: 1.1 }}>{x}</li>)}
    </ol>
    <Nota>{p.duracion}</Nota>
  </>
);
