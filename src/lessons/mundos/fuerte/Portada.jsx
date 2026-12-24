import React from "react";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, Fuerte, Imagen, Lienzo, Materiales, PANDA, PISO } from "./dibujos";

export default function Portada({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}><span style={{ color: C.tinta }}>{p.subtitulo}</span></Encabezado>
      <Lienzo piso={PISO}>
        <Fuerte armado={false} />
        <Materiales />
        <Imagen src={PANDA.a} x={103} y={404} w={93.6} /><Imagen src={PANDA.b} x={198} y={404} w={93.6} />
      </Lienzo>
    </>
  );
}
Portada.fondo = "#B9A6E6";
Portada.Barra = ({ p }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <Fila>{p.pasos.map((x, i) => <Ficha key={x} color={[C.rosa, C.amarillo, C.verde][i]}>{x}</Ficha>)}</Fila>
    <Nota>{p.duracion}</Nota>
  </>
);
