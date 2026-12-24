// Ocho momentos: ¿una cobija para los dos o cada quien la suya? No hay respuesta correcta y se puede cambiar.
import React from "react";
import { T } from "../../ui";
import { estadoEscenas } from "../../../logic/leccionFlow";
import { responderMomento, saltarMomento } from "../../../logic/cobija";
import { Palomita } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, DibujoMomento, Tapados } from "./dibujos";
import { conPareja } from "./base";

const FONDO = [C.rosa, C.verde, C.amarillo, C.lila];

export default function Momentos({ p, respuestas, setResp, nombrePareja }) {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  const elegir = v => setResp(responderMomento(p, respuestas, escena.id, v));
  const carta = { position: "absolute", inset: 0, boxSizing: "border-box", borderRadius: 18, border: `2.2px solid ${C.linea}` };
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <div aria-hidden="true" className="mc-adorno" style={{ display: "flex", justifyContent: "center", gap: 8, margin: "10px 0 12px" }}>
        {p.escenas.map((e, i) => <span key={e.id} style={{ width: 11, height: 11, boxSizing: "border-box", borderRadius: "50%", border: `1.8px solid ${C.linea}`, background: i <= idx ? C.fuerte : "#fff" }} />)}
      </div>
      <div className="mc-mazo" style={{ position: "relative", width: 214, height: 104, margin: "0 auto", flexShrink: 0 }}>
        <span aria-hidden="true" style={{ ...carta, background: C.lila, transform: "rotate(-5deg)" }} /><span aria-hidden="true" style={{ ...carta, background: "#fff", transform: "rotate(3deg)" }} />
        <div key={escena.id} aria-live="polite" className="mc-carta" style={{ ...carta, padding: "6px 10px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, background: FONDO[idx % FONDO.length], fontFamily: T.fontTitle, fontWeight: 800, fontSize: escena.label.length > 18 ? 16 : 20, lineHeight: 1.15, textAlign: "center" }}>
          <span className="mc-adorno"><DibujoMomento id={escena.dibujo} /></span>{escena.label}
        </div>
      </div>
      <div role="radiogroup" aria-label={escena.label} style={{ flex: 1, width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "18px 18px 16px", display: "flex", gap: 10 }}>
        {[["una", "#FFD9E2", p.unaQuiere], ["dos", "#CFE3F5", p.dosQuiere]].map(([v, color, quiere]) => {
          const on = elegida === v;
          return (
            <button key={v} type="button" role="radio" aria-checked={on} onClick={() => elegir(v)} className="ml-press"
              style={{ position: "relative", flex: "1 1 0", minWidth: 0, minHeight: "min(176px, 21vh)", maxHeight: 250, boxSizing: "border-box", padding: "14px 8px 10px", display: "flex", flexDirection: "column", gap: 8, borderRadius: 20, border: on ? `4px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: color, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16.5, lineHeight: 1.15, cursor: "pointer" }}>
              <Tapados juntos={v === "una"} /><span>{p[v]}<span style={{ display: "block", marginTop: 3, color: C.tinta2, fontFamily: T.font, fontSize: 14, fontWeight: 700 }}>{quiere}</span></span>
              {on && <Palomita size={32} style={{ position: "absolute", top: -14, right: -6 }} />}
            </button>
          );
        })}
      </div>
    </>
  );
}
Momentos.fondo = "#D9ECF8";
Momentos.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  const chip = (v, texto) => <Ficha role="radio" aria-checked={elegida === v} orilla={elegida === v} color={elegida === v ? C.amarillo : "#fff"} onClick={() => setResp(v === "saltar" ? saltarMomento(p, respuestas, escena.id) : responderMomento(p, respuestas, escena.id, v))}>{texto}</Ficha>;
  return (
    <>
      <TituloBandeja><span style={{ display: "block" }}>{p.bandeja}</span><span className="mc-adorno" style={{ color: C.tinta2, fontFamily: T.font, fontSize: 14.5, fontWeight: 700 }}>{p.nota}</span></TituloBandeja>
      <Fila>{chip("depende", p.depende)}{chip("saltar", p.saltarEste)}</Fila>
      <Nota>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length)}<br />{conPareja(p.privacidad, nombrePareja)}</Nota>
    </>
  );
};
