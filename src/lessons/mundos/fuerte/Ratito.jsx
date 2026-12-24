// Tres filas: qué, cuándo y cuánto. La bandeja enseña cómo quedará en la rutina de los dos.
import React from "react";
import { T } from "../../ui";
import { detalleRatito, opcionesQue, ratito } from "../../../logic/fuerte";
import { Corazon } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, CorazonG, PANDA } from "./dibujos";

const Renglon = ({ titulo, opciones, elegida, color, apagada, onElegir }) => (
  <div role="radiogroup" aria-label={titulo}>
    <div aria-hidden="true" style={{ textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, margin: "10px 0 6px" }}>{titulo}</div>
    <Fila>{opciones.map(o => { const on = elegida?.id === o.id; return <Ficha key={o.id} role="radio" aria-checked={on} orilla={on} color={on ? color : "#fff"} disabled={!!apagada?.(o)} onClick={() => onElegir(o)}>{o.label}</Ficha>; })}</Fila>
  </div>
);

export default function Ratito({ p, respuestas, setResp, config }) {
  const { cojines } = config.pantallas;
  const x = ratito(cojines, p, respuestas);
  const fijo = x.que?.soloCuando;
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "0 18px 14px" }}>
        <Renglon titulo={p.queTitulo} opciones={opcionesQue(cojines, respuestas)} elegida={x.que} color={C.rosa} onElegir={o => setResp({ que: o.id })} />
        <Renglon titulo={p.cuandoTitulo} opciones={p.cuandos} elegida={x.cuando} color={C.verde} apagada={o => fijo && o.id !== fijo} onElegir={o => setResp({ cuando: o.id })} />
        <Renglon titulo={p.cuantoTitulo} opciones={p.cuantos} elegida={x.cuanto} color={C.azul} onElegir={o => setResp({ cuanto: o.id })} />
      </div>
      <div className="mf-adorno" style={{ position: "relative", flex: 1, minHeight: 112 }}>
        <svg viewBox="0 0 270 126" aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: 0, width: 270, marginLeft: -135, display: "block" }}>
          <ellipse cx="135" cy="104" rx="133" ry="27" fill="#9FDCC8" stroke={C.linea} strokeWidth="2.3" /><image href={PANDA.sentados} x="58" y="6" width="154" height="109" /><CorazonG x={126} y={0} />
        </svg>
      </div>
    </>
  );
}
Ratito.fondo = "#FFEFC4";
Ratito.Barra = ({ p, respuestas, config, vinculada }) => {
  const x = ratito(config.pantallas.cojines, p, respuestas);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", borderRadius: 18, border: `2.3px solid ${C.linea}`, background: "#FDE0E8" }}>
        <span aria-hidden="true" style={{ width: 35, height: 35, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.3px solid ${C.linea}`, background: "#fff" }} />
        <span style={{ minWidth: 0 }}>
          <span style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.2 }}>{config.textoHabito}</span>
          <span aria-live="polite" style={{ display: "block", color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3, overflowWrap: "anywhere" }}>{[detalleRatito(x), p.dias].filter(Boolean).join(" · ")}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2, color: C.fuerteTexto, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14 }}><Corazon ancho={13} />{config.portada.etiqueta}</span>
        </span>
      </div>
      <Nota>{vinculada ? p.nota : p.notaSinPareja}</Nota>
    </>
  );
};
