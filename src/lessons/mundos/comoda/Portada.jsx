import React from "react";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import Ayuda from "./Ayuda";
import { C, Comoda } from "./dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";

export default function Portada({ p, config }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Comoda cajones={config.pantallas.pistas.cajones} />
    </>
  );
}
Portada.fondo = C.pared;
Portada.Barra = ({ p, nombrePareja }) => (
  <>
    <Ayuda style={{ margin: "0 0 10px", fontSize: 15.5 }}>{conNombre(p.ayuda, nombreO(nombrePareja))}</Ayuda>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <Fila>{p.pasos.map((x, i) => <Ficha key={x} color={[C.rosa, C.amarillo, C.azul][i]}>{x}</Ficha>)}</Fila>
    <Nota>{p.duracion}</Nota>
  </>
);
