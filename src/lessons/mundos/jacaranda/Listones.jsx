// Cada cualidad se cuelga en el árbol; tocarla en el árbol la descuelga. Con cada una, la jacaranda florece más.
import React from "react";
import { IMG } from "../../textos";
import { conNombre } from "../../componentes/base";
import { alternarListon, colgarPropio, listonesColgados, MAX_LISTONES } from "../../../logic/jacaranda";
import { C, COLORES, Escena, Liston } from "./dibujos";
import { EscribirPropio, Encabezado, Ficha, Fila, TituloBandeja } from "./base";

// Hasta 3, como en el diseño; con más, dos hileras
const TRES = [[86, 105], [195, 137], [304, 105]];
const SEIS = [[86, 78], [195, 62], [304, 78], [98, 158], [195, 148], [292, 158]];
// Sin nombre (o con el genérico de la app) se dice "tu pareja"
export const nombreO = n => (!n?.trim() || /^Persona [AB]$/.test(n) ? "tu pareja" : n);
const colorDe = (p, r, id) => {
  const i = p.opciones.findIndex(o => o.id === id);
  return COLORES[(i >= 0 ? i : p.opciones.length + (r.propios || []).findIndex(x => x.id === id)) % COLORES.length];
};

export default function Listones({ p, respuestas, setResp, nombrePareja }) {
  const colgados = listonesColgados(p, respuestas);
  const lugares = colgados.length > 3 ? SEIS : TRES;
  return (
    <>
      <Encabezado titulo={conNombre(p.titulo, nombreO(nombrePareja))}>{p.subtitulo}</Encabezado>
      <Escena flores={7 + colgados.length * 2} pandas={IMG.sentados.src}>
        {colgados.map((x, i) => (
          <Liston key={x.id} x={lugares[i][0]} y={lugares[i][1]} w={96} h={60} color={colorDe(p, respuestas, x.id)} corazon={14} onClick={() => setResp(alternarListon(respuestas, x.id))} aria-label={`Descolgar: ${x.label}`}>{x.label}</Liston>
        ))}
      </Escena>
    </>
  );
}
Listones.fondo = C.cielo;
Listones.Barra = ({ p, respuestas, setResp }) => {
  const colgados = respuestas.listones || [];
  const lleno = colgados.length >= MAX_LISTONES;
  return (
    <>
      <TituloBandeja aria-live="polite">{lleno ? p.lleno : p.bandeja}</TituloBandeja>
      <Fila>
        {p.opciones.filter(o => !colgados.includes(o.id)).map(o => <Ficha key={o.id} color={colorDe(p, respuestas, o.id)} disabled={lleno} onClick={() => setResp(alternarListon(respuestas, o.id))}>{o.label}</Ficha>)}
        <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={28} disabled={lleno} onAgregar={t => setResp(colgarPropio(p, respuestas, t))} />
      </Fila>
    </>
  );
};
