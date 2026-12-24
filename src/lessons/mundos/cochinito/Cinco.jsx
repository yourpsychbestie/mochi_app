// Se salió una moneda en una discusión: cinco gestos que la ayudan a llenarse otra vez. Todos sirven.
import React from "react";
import { alternarOpcion, opcionDesactivada } from "../../../logic/leccionFlow";
import { TituloBandeja } from "../jacaranda/base";
import { C, Capa, Cochinito, FlechaG, LILA, Lienzo, Mesa, MonedaG, MonedaUI } from "./dibujos";
import { Boton, Cabeza, Dos, Tarjeta, enRenglones, texto, titulo } from "./base";

export default function Cinco({ p, respuestas }) {
  const n = (respuestas[p.campo] || []).length;
  return (
    <>
      <Cabeza p={p} />
      <Lienzo y0={218} alto={150} minimo="min(140px, 17vh)">
        <Capa><Mesa y={324} /><Cochinito x={92} y={336} s={0.62} monedas={n} /><MonedaG x={93} y={240} d={28} sw={2} /><FlechaG x={66} y={240} a="saca" color={C.fuerte} /></Capa>
        <div style={{ position: "absolute", left: 196, top: 236, width: 176, minHeight: 72, boxSizing: "border-box", display: "grid", placeItems: "center", textAlign: "center", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: "#fff", ...titulo(16) }}>{enRenglones(p.dijiste)}</div>
      </Lienzo>
    </>
  );
}
Cinco.fondo = "#BFE8E0";
Cinco.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo] || [];
  return (
    <>
      <TituloBandeja id="mk-cinco">{p.bandeja}</TituloBandeja>
      <div role="img" aria-label={`${v.length} de ${p.max} monedas`} style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 12 }}>
        {Array.from({ length: p.max }, (_, i) => <MonedaUI key={`${i}${i < v.length}`} size={34} vacia={i >= v.length} className={i < v.length ? "mj-pop" : undefined} />)}
      </div>
      <Dos role="group" aria-labelledby="mk-cinco">
        {p.opciones.map(o => { const on = v.includes(o.id); return <Boton key={o.id} on={on} disabled={opcionDesactivada(p, v, o.id)} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })} style={{ padding: "5px 4px 5px 9px", gap: 7, fontSize: 14 }}><MonedaUI size={26} vacia={!on} />{enRenglones(o.label)}</Boton>; })}
      </Dos>
      <Tarjeta color={LILA} style={{ marginTop: 12, padding: "9px 12px" }}><div style={titulo(16)}>{p.porqueTitulo}</div><p style={{ margin: "3px 0 0", ...texto(14) }}>{p.porque}</p></Tarjeta>
    </>
  );
};
