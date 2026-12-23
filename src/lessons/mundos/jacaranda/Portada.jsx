import React from "react";
import { IMG } from "../../textos";
import { C, Escena, Liston } from "./dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "./base";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Escena copa="#D9CDF3" flores={7} colorFlores={["#A98BE0"]} pandas={IMG.sentados.src}>
        <Liston x={123} y={121} w={26} h={50} color={C.rosa} /><Liston x={195} y={103} w={26} h={50} color={C.amarillo} /><Liston x={267} y={123} w={26} h={50} color={C.azul} />
      </Escena>
    </>
  );
}
Portada.fondo = C.cielo;
Portada.Barra = ({ p }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <Fila>{p.pasos.map((x, i) => <Ficha key={x} color={[C.rosa, C.amarillo, C.verde][i]}>{x}</Ficha>)}</Fila>
    <Nota>{p.duracion}</Nota>
  </>
);
