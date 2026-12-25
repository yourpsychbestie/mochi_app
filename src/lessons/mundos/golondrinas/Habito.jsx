// Un hábito y un momento; la bandeja enseña cómo quedará en su rutina.
import React from "react";
import { habitoElegido } from "../../../logic/golondrinas";
import { Encabezado } from "../jacaranda/base";
import { C, FONDO, LILA, PAPEL, Pajarito, ave } from "./dibujos";
import { Bandeja, NotaChica, Opcion, chico, titulo } from "./base";

export default function Habito({ p, respuestas, setResp }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 10, padding: "14px 18px" }}>
        <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {p.habitos.map((h, i) => (
            <Opcion key={h.id} on={respuestas.habito === h.id} color={[C.amarillo, C.azul, C.durazno][i]} alto={60} onClick={() => setResp({ habito: h.id })} style={{ justifyContent: "flex-start", textAlign: "left", gap: 12 }}>
              <Pajarito t={40} color={ave([0, 1, 3][i])[0]} />
              <span><span style={{ ...titulo(17), display: "block" }}>{h.label}</span><span style={{ ...chico, display: "block" }}>{h.detalle}</span></span>
            </Opcion>
          ))}
        </div>
        <div>
          <div id="mg-momento" style={{ ...titulo(18), textAlign: "center", marginBottom: 10 }}>{p.momentosTitulo}</div>
          <div role="radiogroup" aria-labelledby="mg-momento" style={{ display: "flex", gap: 7 }}>
            {p.momentos.map(m => { const on = respuestas.momentoHabito === m.id; return <Opcion key={m.id} on={on} color={on ? LILA : "#fff"} alto={44} onClick={() => setResp({ momentoHabito: m.id })} style={{ flex: "1 1 auto", fontSize: "clamp(13px, 3.75vw, 15px)", paddingLeft: 4, paddingRight: 4 }}>{m.label}</Opcion>; })}
          </div>
        </div>
      </div>
    </>
  );
}
Habito.fondo = FONDO.verde;
Habito.Barra = ({ p, respuestas }) => {
  const { habito, momento } = habitoElegido(p, respuestas);
  return (
    <>
      <Bandeja ayuda={p.privado}>{p.bandeja}</Bandeja>
      <div style={{ padding: "11px 14px 9px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span aria-hidden="true" style={{ width: 31, height: 31, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.2px solid ${C.linea}`, background: PAPEL }} />
          <span aria-live="polite" style={{ minWidth: 0 }}><span style={{ ...titulo(17), display: "block" }}>{habito?.label || p.vacio}</span><span style={{ ...chico, display: "block" }}>{momento?.label || p.vacioMomento}</span></span>
        </div>
        <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", margin: "9px 0 3px" }}>
          {Array.from({ length: p.dias }, (_, i) => <span key={i} style={{ width: 16, height: 16, boxSizing: "border-box", borderRadius: "50%", border: `1.6px solid ${C.linea}`, background: i ? "#EFE7FB" : C.amarillo }} />)}
        </div>
        <div style={{ ...chico, textAlign: "center" }}>{p.dia}</div>
      </div>
      <NotaChica>{p.nota}</NotaChica>
    </>
  );
};
