import React from "react";
import BarraGuia from "../puente/Portada";
import { C, Capa, cieloMitad, Flores, GRIS, Lienzo, Nube, Panda, Pasto, Prado, Sol, Tormenta } from "./dibujos";
import { Encabezado } from "./base";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo y0={184} alto={328}>
        <Capa><Sol x={300} y={204} /><Nube x={322} y={238} w={56} /><Prado /><Nube x={-30} y={184} w={88} color={GRIS} /><Tormenta x={12} y={192} w={128} /><Pasto en={[[28, 400]]} /><Flores en={[[346, 400, C.rosa], [30, 440, "#fff"]]} /></Capa>
        <Panda id="portada" x={60} piso={498} w={270} />
      </Lienzo>
    </>
  );
}
Portada.fondo = cieloMitad();
Portada.Barra = BarraGuia.Barra;
