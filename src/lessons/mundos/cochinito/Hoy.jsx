// Qué tan lleno lo siente hoy. El cochinito se llena para enseñar lo que eligió; ningún nivel está mal.
import React from "react";
import { TituloBandeja } from "../jacaranda/base";
import { C, Chispa, EscenaCuarto, ORO } from "./dibujos";
import { Cabeza, Tarjeta, enRenglones, texto, titulo } from "./base";

const LUGAR = [[-8, 20], [8, 20], [-16, 7], [0, 7], [16, 7], [-16, -7], [0, -7], [16, -7], [-8, -20], [8, -20], [0, -20]];
const lugares = n => (n === 11 ? LUGAR.slice(0, 10) : n === 8 ? [...LUGAR.slice(0, 5), [-8, -6], [8, -6], [0, -19]] : LUGAR.slice(0, n));
export const Nivel = ({ n, elegido, size = 58 }) => (
  <svg viewBox="-36 -36 72 72" width={(size * 72) / 58} height={(size * 72) / 58} aria-hidden="true" style={{ display: "block", maxWidth: "100%" }}>
    {elegido && <circle r="35" fill={C.fuerte} className="mj-pop" />}<circle r="29" fill={elegido ? "#fff" : C.papel} stroke={C.linea} strokeWidth="2.2" />
    {lugares(n).map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="6.6" fill={ORO} stroke={C.linea} strokeWidth="1.4" />)}
  </svg>
);

export default function Hoy({ p, respuestas }) {
  const nivel = p.niveles.find(x => x.valor === respuestas[p.campo]);
  return (
    <>
      <Cabeza p={p} />
      <EscenaCuarto alReves monedas={nivel?.monedas || 0}><Chispa x={150} y={256} t={14} /><Chispa x={206} y={240} t={16} color={ORO} i={1} /><Chispa x={182} y={276} t={10} i={2} /></EscenaCuarto>
    </>
  );
}
Hoy.fondo = "#BFE8E0";
Hoy.Barra = ({ p, respuestas, setResp }) => {
  const nivel = p.niveles.find(x => x.valor === respuestas[p.campo]);
  return (
    <>
      <TituloBandeja id="mk-hoy">{p.bandeja}</TituloBandeja>
      <div role="radiogroup" aria-labelledby="mk-hoy" style={{ display: "flex", justifyContent: "space-between" }}>
        {p.niveles.map(x => {
          const on = x === nivel;
          return (
            <button key={x.valor} type="button" role="radio" aria-checked={on} onClick={() => setResp({ [p.campo]: x.valor })} className="ml-press"
              style={{ flex: "1 1 0", minWidth: 0, padding: 0, border: "none", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer", ...titulo(13.5), color: on ? C.fuerteTexto : C.tinta }}><Nivel n={x.monedas} elegido={on} />{x.label}</button>
          );
        })}
      </div>
      <Tarjeta color={C.amarillo} aria-live="polite" style={{ marginTop: 12, minHeight: 84 }}>
        <div style={titulo(18)}>{nivel ? nivel.label : p.antes.titulo}</div>
        <p style={{ margin: "2px 0 0", ...texto(14.5) }}>{enRenglones(nivel ? `${nivel.texto}\n${p.cierre}` : p.antes.texto)}</p>
      </Tarjeta>
      <p style={{ margin: "12px 0 0", textAlign: "center", ...texto(13.5), color: C.tinta2 }}>{p.privacidad}</p>
    </>
  );
};
