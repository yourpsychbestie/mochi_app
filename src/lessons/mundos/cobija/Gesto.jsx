// Un gesto y un momento; la bandeja enseña cómo quedará en su rutina.
import React from "react";
import { T } from "../../ui";
import { detalleGesto, gestoElegido } from "../../../logic/cobija";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, IconoGesto, PANDA } from "./dibujos";
import { Renglon, TarjetaRutina } from "./base";

export default function Gesto({ p, respuestas, setResp }) {
  const { gesto } = gestoElegido(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "14px 18px 12px" }}>
        <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {p.gestos.map(g => <Renglon key={g.id} izquierda on={respuestas.gesto === g.id} color={respuestas.gesto === g.id ? "#FFD9E2" : "#fff"} onClick={() => setResp({ gesto: g.id })}><IconoGesto id={g.id} />{g.label}</Renglon>)}
        </div>
        <div id="mc-momento" style={{ textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, margin: "12px 0 8px" }}>{p.momentosTitulo}</div>
        <Fila role="radiogroup" aria-labelledby="mc-momento">
          {p.momentos.map(m => { const on = respuestas.momentoGesto === m.id; return <Ficha key={m.id} role="radio" aria-checked={on} orilla={on} color={on ? C.azul : "#fff"} onClick={() => setResp({ momentoGesto: m.id })}>{gesto?.momentos?.[m.id]?.label || m.label}</Ficha>; })}
        </Fila>
      </div>
      <div className="mc-adorno" style={{ position: "relative", flex: 1, minHeight: 104 }}>
        <svg viewBox="0 0 254 108" aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: 0, width: 254, marginLeft: -127, display: "block" }}>
          <ellipse cx="127" cy="80" rx="125" ry="25" fill={C.durazno} stroke={C.linea} strokeWidth="2.2" /><image href={PANDA.platicando} x="62" y="0" width="130" height="95" />
        </svg>
      </div>
    </>
  );
}
Gesto.fondo = "#D6EBCB";
Gesto.Barra = ({ p, respuestas, config }) => {
  const { gesto, momento } = gestoElegido(p, respuestas);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <TarjetaRutina texto={gesto?.label || p.vacio} detalle={[detalleGesto(momento), p.dias].filter(Boolean).join(" · ")} etiqueta={config.portada.etiqueta} />
      <Nota>{p.nota}</Nota>
    </>
  );
};
