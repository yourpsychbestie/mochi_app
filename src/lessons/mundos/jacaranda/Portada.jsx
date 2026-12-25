import React from "react";
import { IMG } from "../../textos";
import { C, Escena, Liston } from "./dibujos";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { Encabezado, Resumen } from "./base";

export default function Portada({ p, nombrePareja }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{conNombre(p.subtitulo, nombreO(nombrePareja))}</Encabezado>
      <Escena copa="#D9CDF3" flores={7} colorFlores={["#A98BE0"]} pandas={IMG.sentados.src}>
        <Liston x={123} y={121} w={26} h={50} color={C.rosa} /><Liston x={195} y={103} w={26} h={50} color={C.amarillo} /><Liston x={267} y={123} w={26} h={50} color={C.azul} />
      </Escena>
    </>
  );
}
Portada.fondo = C.cielo;
Portada.Barra = ({ p, nombrePareja }) => <Resumen p={p} pareja={nombreO(nombrePareja)} colores={[C.rosa, C.amarillo, C.verde]} />;
