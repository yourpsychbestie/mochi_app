import React from "react";
import { T } from "../../ui";
import { habitoElegido } from "../../../logic/detective";
import { Palomita } from "../jacaranda/dibujos";
import { TituloBandeja } from "../jacaranda/base";
import { C, Consejo, Encabezado, letra, SoloTu } from "./base";

export default function Rutina({ p, respuestas, setResp }) {
  const elegido = habitoElegido(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div role="radiogroup" aria-label={p.titulo} style={{ flex: 1, padding: "16px 18px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 13 }}>
        {p.habitos.map(h => {
          const on = h === elegido;
          return (
            <button key={h.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ habito: h.id })} className="ml-press"
              style={{ position: "relative", minHeight: 84, padding: "10px 14px", borderRadius: 19, border: on ? `3.8px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: on ? C.amarillo : "#fff", ...letra, fontSize: 17.5, lineHeight: 1.2, cursor: "pointer" }}>
              {h.texto}<span style={{ display: "block", marginTop: 4, color: on ? C.tinta : C.tinta2, fontFamily: T.font, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3 }}>{h.detalle}</span>
              {on && <Palomita size={28} style={{ position: "absolute", top: -11, right: -6 }} />}
            </button>
          );
        })}
      </div>
    </>
  );
}
Rutina.fondo = "#FFDBE6";
Rutina.Barra = ({ p }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(7, 38px)", justifyContent: "space-between", rowGap: 8 }}>
      {Array.from({ length: p.dias }, (_, i) => <span key={i} style={{ width: 38, height: 38, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: "50%", border: i ? `2.2px solid ${C.linea}` : `3px solid ${C.fuerte}`, background: i ? "#fff" : C.verde, ...letra, fontSize: 14.5 }}>{i + 1}</span>)}
    </div>
    <Consejo>{p.nota}</Consejo>
    <SoloTu>{p.privado}</SoloTu>
  </>
);
