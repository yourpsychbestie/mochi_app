// Tres sobres con preguntas para buscar otra explicación. Todo aquí es opcional.
import React from "react";
import { textoListo } from "../../../logic/leccionFlow";
import { Corazon, Palomita } from "../jacaranda/dibujos";
import { TituloBandeja } from "../jacaranda/base";
import { C, Campo, Consejo, Encabezado, letra } from "./base";

export default function Sobres({ p, respuestas, setResp }) {
  const abierto = p.sobres.find(s => s.id === respuestas.sobre) || p.sobres[0];
  const dadas = respuestas.sobres || {};
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "16px 18px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
        <div key={abierto.id} style={{ position: "relative", width: "100%", maxWidth: 316, margin: "0 auto", paddingBottom: 38 }}>
          <svg viewBox="0 0 300 170" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 170, overflow: "visible" }}><path d="M0 60L150 0L300 60V168H0Z" fill={abierto.color} stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
          <div className="md-carta" style={{ position: "relative", margin: "0 20px", padding: "14px 12px 78px", borderRadius: 13, border: `2.2px solid ${C.linea}`, background: "#fff" }}>
            <div aria-live="polite" style={{ ...letra, fontSize: 18, lineHeight: 1.25, textAlign: "center", marginBottom: 10 }}>{abierto.pregunta}</div>
            <div style={{ position: "relative", zIndex: 2 }}><Campo valor={dadas[abierto.id]} onCambio={t => setResp({ sobres: { ...dadas, [abierto.id]: t } })} etiqueta={abierto.pregunta} placeholder={p.placeholder} max={p.max} fondo="#FFF3CF" borde={false} centro /></div>
          </div>
          <svg viewBox="0 0 300 112" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 112, overflow: "visible", pointerEvents: "none" }}><path d="M0 0L150 62L300 0V112H0Z" fill={abierto.color} stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
          <Corazon ancho={25} style={{ position: "absolute", left: "50%", marginLeft: -12.5, bottom: 13 }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {p.sobres.filter(s => s !== abierto).map(s => (
            <button key={s.id} type="button" onClick={() => setResp({ sobre: s.id })} className="ml-press"
              style={{ position: "relative", minWidth: 0, minHeight: 94, padding: "45px 8px 8px", boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 13, border: `2.2px solid ${C.linea}`, background: s.color, ...letra, fontSize: 14.5, lineHeight: 1.2, cursor: "pointer" }}>
              <svg viewBox="0 0 172 44" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 41 }}><path d="M10 0H162L86 42Z" fill="#fff" stroke={C.linea} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
              {s.corto}
              {textoListo(dadas[s.id]) && <Palomita size={25} style={{ position: "absolute", top: -9, right: -6 }} />}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
Sobres.fondo = "#CFEAFA";
Sobres.Barra = ({ p, respuestas, setResp }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <Campo valor={respuestas.otraExplicacion} onCambio={t => setResp({ otraExplicacion: t })} etiqueta={p.bandeja} placeholder={p.explicacionEj} max={p.max} centro />
    <Consejo>{p.nota}</Consejo>
  </>
);
