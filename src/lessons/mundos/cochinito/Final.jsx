import React from "react";
import { Nota, TituloBandeja } from "../jacaranda/base";
import { C, Chispa, EscenaCuarto, MonedaG, MonedaUI, ORO } from "./dibujos";
import { Cabeza, Tarjeta, texto, titulo } from "./base";

const LLUVIA = [[182, 262, 40], [128, 250, 28], [238, 246, 30], [70, 270, 24], [318, 262, 26], [96, 236, 18], [298, 228, 20]];
const BRILLOS = [[42, 244, 14], [350, 240, 14], [156, 234, 12, C.fuerte], [210, 234, 12, "#7CC7B8"], [262, 262, 12], [106, 284, 12, "#B9A0E6"], [34, 300, 12, C.fuerte], [352, 298, 12, "#B9A0E6"]];
export const Fiesta = () => (
  <EscenaCuarto monedas={11} cuarto={false} brinca="lleno">
    {LLUVIA.map(([x, y, d], i) => <g key={x} className="mk-flota" style={{ animationDelay: `${-i * 0.4}s` }}><MonedaG x={x} y={y} d={d} sw={2} /></g>)}
    {BRILLOS.map(([x, y, t, c], i) => <Chispa key={x} x={x} y={y} t={t} color={c} i={i} />)}
  </EscenaCuarto>
);

export default function Final({ p }) {
  return <><Cabeza p={p} /><Fiesta /></>;
}
Final.fondo = "#FFD9C7";
Final.Barra = ({ p, respuestas, config }) => {
  const { moneda } = config.resultado(respuestas);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      {moneda && (
        <Tarjeta color={C.verde} style={{ display: "flex", alignItems: "center", gap: 14, textAlign: "left", padding: "9px 14px" }}>
          <MonedaUI size={39} /><span style={{ minWidth: 0, overflowWrap: "anywhere" }}><span style={{ display: "block", ...titulo(18) }}>{moneda.texto}</span><span style={{ display: "block", ...texto(14.5) }}>{moneda.detalle}</span></span>
        </Tarjeta>
      )}
      <div role="img" aria-label={`${p.dias} días`} style={{ display: "grid", gridTemplateColumns: "repeat(7, 36px)", justifyContent: "space-evenly", rowGap: 8, marginTop: 12 }}>
        {Array.from({ length: p.dias }, (_, i) => (i ? <span key={i} style={{ width: 36, height: 36, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: "50%", border: "2.2px solid #D8B98A", background: "#fff", ...titulo(15), color: C.tinta2 }}>{i + 1}</span> : <MonedaUI key={i} size={37} />))}
      </div>
      <Nota>{p.nota}</Nota>
    </>
  );
};
