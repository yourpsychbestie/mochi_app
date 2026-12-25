// Cada cosa que le da calma se vuelve una tabla del puente. La pareja las ve cuando terminan los dos.
import React from "react";
import { alternarOpcion, opcionDesactivada } from "../../../logic/leccionFlow";
import { tablasDe } from "../../../logic/puente";
import { C, Puente } from "./dibujos";
import { conPareja, Encabezado, Opcion, Pregunta, Rejilla, Texto } from "./base";

const COLORES = [C.rosa, C.amarillo, C.azul, C.durazno, C.lila, C.verde];

export default function Calma({ p, respuestas, nombrePareja }) {
  return (
    <>
      <Encabezado titulo={p.titulo}><span style={{ display: "block", textWrap: "balance" }}>{conPareja(p.subtitulo, nombrePareja)}</span></Encabezado>
      <Puente tablas={tablasDe(p, respuestas[p.campo])} falta={p.falta} nombre={conPareja("{pareja}", nombrePareja)} />
    </>
  );
}
Calma.fondo = "#FFEDB5";
Calma.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const v = respuestas[p.campo] || [];
  return (
    <>
      <Pregunta id="mp-calma" nota={<span aria-live="polite">{v.length >= p.max ? p.lleno : p.instruccion}</span>}>{p.bandeja}</Pregunta>
      <Rejilla role="group" aria-labelledby="mp-calma">
        {p.opciones.map((o, i) => <Opcion key={o.id} rol="checkbox" on={v.includes(o.id)} color={COLORES[i]} disabled={opcionDesactivada(p, v, o.id)} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })}>{o.label}</Opcion>)}
      </Rejilla>
      <Texto>{conPareja(p.nota, nombrePareja)}</Texto>
    </>
  );
};
