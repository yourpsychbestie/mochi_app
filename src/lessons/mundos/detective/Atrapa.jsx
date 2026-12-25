// Cinco frases: ¿qué truco está usando la mente? Equivocarse enseña cuál era y deja seguir.
import React from "react";
import { estadoEscenas, responderEscena } from "../../../logic/leccionFlow";
import { C, Consejo, Encabezado, letra, Opcion, PANDA } from "./base";

export default function Atrapa({ p, respuestas }) {
  const { idx, escena, elegida, acerto } = estadoEscenas(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", gap: 9, margin: "12px 0 5px" }}>{p.escenas.map((e, i) => <span key={e.id} style={{ width: 48, height: 11, borderRadius: 6, background: i <= idx ? C.fuerte : "#fff" }} />)}</div>
      <div style={{ textAlign: "center", color: C.tinta2, fontSize: 14, fontWeight: 700 }}>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length)}</div>
      <div style={{ flex: 1, padding: "8px 14px 6px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
        <div key={escena.id} className="md-clava" style={{ position: "relative", width: "100%", maxWidth: 286, margin: "0 auto" }}>
          <svg viewBox="-2 -2 270 154" width="100%" aria-hidden="true" className="md-flota" style={{ display: "block" }}><path d="M50 148C-16 148 -14 72 56 76C54 -26 210 -26 210 76C280 72 282 148 216 148Z" fill="#fff" stroke={C.linea} strokeWidth="2.6" strokeLinejoin="round" /></svg>
          <span aria-live="polite" style={{ position: "absolute", left: "12%", right: "12%", top: "47%", bottom: "7%", display: "grid", placeItems: "center", textAlign: "center", ...letra, fontSize: "clamp(18px, 5.6vw, 22px)", lineHeight: 1.15 }}>“{escena.texto}”</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center" }}>
          <img src={PANDA("detective")} alt="" className="md-panda" style={{ width: "100%", maxHeight: 118, objectFit: "contain" }} />
          <span aria-live="polite" style={{ display: "grid", placeItems: "center" }}>{elegida && <span key={escena.id} className="md-sello" style={{ padding: "8px 17px", borderRadius: 20, background: acerto ? C.fuerteTexto : C.tinta2, ...letra, color: "#fff", fontSize: 19 }}>{acerto ? p.acierto : p.casi}</span>}</span>
        </div>
      </div>
    </>
  );
}
Atrapa.fondo = "#FFE9AD";
Atrapa.Barra = ({ p, respuestas, setResp }) => {
  const { escena, elegida, acerto } = estadoEscenas(p, respuestas);
  const correcta = p.opciones.find(o => o.id === escena.correcta);
  return (
    <>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {p.opciones.map((o, i) => {
          const buena = !!elegida && o.id === escena.correcta;
          return <Opcion key={o.id} on={buena} aria-checked={elegida === o.id} aria-disabled={!!elegida} color={buena ? C.verde : elegida === o.id ? C.durazno : "#fff"} style={i === p.opciones.length - 1 ? { gridColumn: "1 / -1" } : undefined} onClick={() => !elegida && setResp(responderEscena(p, respuestas, o.id))}>{o.label}</Opcion>;
        })}
      </div>
      <div aria-live="polite" style={{ minHeight: 76 }}>{elegida && <Consejo>{acerto ? escena.pista : [p.era.replace("{truco}", correcta.label), escena.pista]}</Consejo>}</div>
    </>
  );
};
