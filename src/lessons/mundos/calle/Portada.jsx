import React from "react";
import BarraGuia from "../puente/Portada";
import { Lienzo, Vecinas } from "./dibujos";
import { Encabezado } from "./base";

export default function Portada({ p }) {
  return <><Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado><Lienzo y0={188} alto={324}><Vecinas /></Lienzo></>;
}
Portada.Barra = BarraGuia.Barra;
