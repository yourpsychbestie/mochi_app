// "Cómo me siento": cada opción es una taza de la repisa. La elegida se sirve en la barra.
import React from "react";
import Repisas, { Encabezado } from "./Repisa";
import { colorDe, Servida, Taza } from "./piezas";

export default function Tazas({ p, respuestas, setResp }) {
  return (
    <>
      <Encabezado privado={p.privado} ayuda={p.ayuda}>{p.titulo}</Encabezado>
      <Repisas p={p} respuestas={respuestas} setResp={setResp} porFila={3} alto={56} dibujo={o => <span style={{ transform: "translateX(5px)" }}><Taza color={colorDe(p, o.id)} /></span>} />
    </>
  );
}

// Lo que se ve sobre la barra: la taza elegida, ya servida
Tazas.Barra = ({ p, respuestas }) => {
  const color = colorDe(p, respuestas[p.campo]);
  return color && <Servida id={respuestas[p.campo]}><Taza color={color} llena /></Servida>;
};
