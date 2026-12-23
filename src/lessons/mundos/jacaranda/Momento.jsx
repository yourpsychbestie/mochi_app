// En qué momento del día y cómo; la bandeja enseña cómo quedará en la rutina.
import React from "react";
import { T } from "../../ui";
import { C, Corazon, MOMENTOS, Palomita } from "./dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "./base";

export default function Momento({ p, respuestas, setResp }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "14px 16px 16px" }}>
        <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {p.momentos.map(m => {
            const on = respuestas.momento === m.id;
            return (
              <button key={m.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ momento: m.id })} className="ml-press"
                style={{ boxSizing: "border-box", minHeight: 76, padding: "4px 16px", display: "flex", alignItems: "center", gap: 18, borderRadius: 20, border: on ? `3.8px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, background: MOMENTOS[m.id].fondo, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 20.5, textAlign: "left", cursor: "pointer" }}>
                <span style={{ width: 62, display: "grid", placeItems: "center" }}>{MOMENTOS[m.id].dibujo}</span><span style={{ flex: 1 }}>{m.label}</span>{on && <Palomita size={31} />}
              </button>
            );
          })}
        </div>
        <TituloBandeja id="mj-como">{<span style={{ display: "block", marginTop: 14 }}>{p.canalTitulo}</span>}</TituloBandeja>
        <Fila role="radiogroup" aria-labelledby="mj-como">
          {p.canales.map(c => { const on = respuestas.canal === c.id; return <Ficha key={c.id} role="radio" aria-checked={on} orilla={on} color={on ? C.rosa : "#fff"} onClick={() => setResp({ canal: c.id })}>{c.label}</Ficha>; })}
        </Fila>
      </div>
    </>
  );
}
Momento.fondo = "#FFF0C9";
Momento.Barra = ({ p, respuestas, config }) => {
  const m = p.momentos.find(x => x.id === respuestas.momento)?.label;
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", borderRadius: 20, border: `2.4px solid ${C.linea}`, background: "#FDE0E8" }}>
        <span aria-hidden="true" style={{ width: 35, height: 35, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.4px solid ${C.linea}`, background: "#fff" }} />
        <span>
          <span style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.2 }}>{config.reto.texto}</span>
          <span aria-live="polite" style={{ display: "block", color: C.tinta2, fontSize: 15, fontWeight: 700 }}>{[m, p.dias].filter(Boolean).join(" · ")}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6, color: C.fuerteTexto, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14 }}><Corazon ancho={13} />{config.portada.etiqueta}</span>
        </span>
      </div>
      <Nota>{p.nota}</Nota>
    </>
  );
};
