import React from "react";
import { T } from "../../ui";
import { Palomita } from "../jacaranda/dibujos";
import { TituloBandeja } from "../jacaranda/base";
import { C, Consejo, Encabezado, Escala, Instruccion, letra, Nubecita, Papel, SoloTu } from "./base";

export default function Cierre({ p, respuestas, setResp }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "16px 18px", display: "grid", alignContent: "center" }}>
        <Papel style={{ padding: "14px 12px 12px", borderRadius: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}><Nubecita ancho={42} /><span style={{ ...letra, fontSize: 19, lineHeight: 1.2, overflowWrap: "anywhere", minWidth: 0 }}>“{respuestas.pensamiento}”</span></div>
          <div id="md-ahora" style={{ margin: "7px 0 9px", textAlign: "center", color: C.tinta2, fontSize: 15, fontWeight: 700 }}>{p.fuerza}</div>
          <Escala id="md-ahora" p={p} valor={respuestas.intensidadDespues} onElegir={n => setResp({ intensidadDespues: n })} />
          {respuestas.intensidadAntes && <div style={{ marginTop: 6, textAlign: "center", color: C.tinta, fontSize: 14.5, fontWeight: 700 }}>{p.antes.replace("{n}", respuestas.intensidadAntes)}</div>}
        </Papel>
      </div>
    </>
  );
}
Cierre.fondo = "#D6EDC8";
Cierre.Barra = ({ p, respuestas, setResp }) => {
  const igual = respuestas.intensidadDespues >= respuestas.intensidadAntes;
  return (
    <>
      <TituloBandeja id="md-fue">{p.bandeja}</TituloBandeja>
      <Instruccion>{p.instruccion}</Instruccion>
      <div role="radiogroup" aria-labelledby="md-fue" style={{ display: "grid", gap: 10 }}>
        {p.opciones.map(o => {
          const on = respuestas.tipo === o.id;
          return (
            <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ tipo: o.id })} className="ml-press"
              style={{ position: "relative", minHeight: 58, padding: "6px 12px", boxSizing: "border-box", borderRadius: 16, border: on ? `3.8px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: o.color, ...letra, fontSize: 16.5, lineHeight: 1.2, cursor: "pointer" }}>
              {o.label}<span style={{ display: "block", marginTop: 2, fontFamily: T.font, fontSize: 14, fontWeight: 700 }}>{o.detalle}</span>
              {on && <Palomita size={27} style={{ position: "absolute", top: -11, right: -6 }} />}
            </button>
          );
        })}
      </div>
      <Consejo aria-live="polite">{igual ? p.notaIgual : p.nota}</Consejo>
      <SoloTu>{p.privado}</SoloTu>
    </>
  );
};
