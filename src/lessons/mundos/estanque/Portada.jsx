import React from "react";
import BarraGuia from "../puente/Portada";
import { Capa, Charco, CIELO, Hoja, Lienzo, Nube, NubeTexto, Ondas, Pasto, Prado } from "./dibujos";
import { Encabezado, Koi, Loto, Panda, Sauce } from "./base";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado largo titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo y0={184} alto={328}>
        <Capa><Nube x={226} y={188} /><Prado /><Charco x={16} y={366} w={240} h={128} /><Hoja cx={140} cy={418} w={68} /><Hoja cx={84} cy={470} w={50} /><Ondas en={[[70, 392], [56, 456], [196, 452]]} /><Pasto en={[[196, 338], [300, 488], [366, 482]]} /></Capa>
        <Sauce x={6} y={188} /><Loto x={28} y={410} /><Koi x={178} y={454} /><Panda x={226} y={298} w={154} /><NubeTexto className="me-sale" x={110} y={378} w={56} />
      </Lienzo>
    </>
  );
}
Portada.fondo = CIELO;
Portada.Barra = BarraGuia.Barra;
