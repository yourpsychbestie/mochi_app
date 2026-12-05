// Tarjeta de cierre sin reto: panda, título y uno o más párrafos.
// Reutilizable por cualquier semilla que necesite una salida sin reto
// (p. ej. "Es complicado" de la Semilla no.5). El botón lo pone LessonFlow.
// Config de la pantalla: { tipo: "cierre_sin_reto", imagen, titulo, parrafos: [..], boton }
import React from "react";
import { T, titleStyle, PandaArt } from "./ui";
import { textoListo } from "../logic/leccionFlow";

export default function CierreSinReto({ imagen, titulo, parrafos = [] }) {
  const lista = (Array.isArray(parrafos) ? parrafos : [parrafos]).filter(textoListo);
  return (
    <div role="group" aria-label={titulo}>
      <div style={{ marginTop: 12 }}><PandaArt img={imagen} /></div>
      <h1 style={{ ...titleStyle, fontSize: 26, marginTop: 28 }}>{titulo}</h1>
      {lista.map((t, i) => (
        <p key={i} style={{ textAlign: "center", color: T.text, fontSize: 16, fontWeight: 600, lineHeight: 1.5, margin: `${i === 0 ? 16 : 12}px 0 0`, whiteSpace: "pre-line" }}>
          {t}
        </p>
      ))}
    </div>
  );
}
