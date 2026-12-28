import React from "react";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { Encabezado, Resumen } from "../jacaranda/base";
import { C, Fuerte, Imagen, Lienzo, Materiales, PANDA, PISO } from "./dibujos";

export default function Portada({ p, nombrePareja }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo && <span style={{ color: C.tinta }}>{conNombre(p.subtitulo, nombreO(nombrePareja))}</span>}</Encabezado>
      <Lienzo piso={PISO}>
        <Fuerte armado={false} />
        <Materiales />
        <Imagen src={PANDA.a} x={103} y={404} w={93.6} /><Imagen src={PANDA.b} x={198} y={404} w={93.6} />
      </Lienzo>
    </>
  );
}
Portada.fondo = "#B9A6E6";
Portada.Barra = ({ p, nombrePareja }) => <Resumen p={p} pareja={nombreO(nombrePareja)} colores={[C.rosa, C.amarillo, C.verde]} />;
