import React from "react";
import { nombreO } from "../../../logic/jacaranda";
import { C, Comoda } from "./dibujos";
import { Encabezado, Resumen } from "../jacaranda/base";

export default function Portada({ p, config }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Comoda cajones={config.pantallas.pistas.cajones} />
    </>
  );
}
Portada.fondo = C.pared;
Portada.Barra = ({ p, nombrePareja }) => <Resumen p={p} pareja={nombreO(nombrePareja)} colores={[C.rosa, C.amarillo, C.azul]} />;
