// Dos partes en una sola pantalla (Semilla no.12, "Nuestro plan de emergencia"): chips con máximo y contador
// (p.chips) y un campo corto con pistas (p.corto). Basta con contestar una de las dos; "Saltar" lo pone LessonFlow.
// p.chips = { titulo, campo, max, contador, opciones }; p.corto = { titulo, campo, max, pistas: [texto] }.
// Guarda la lista de ids en p.chips.campo y el texto (string) en p.corto.campo.
import React from "react";
import { T, Chip, PandaArt } from "../ui";
import { Titulo, Ayuda } from "./base";
import { alternarOpcion, opcionDesactivada } from "../../logic/leccionFlow";

const subtitulo = { fontSize: 17, fontWeight: 800, color: T.text, textAlign: "center", margin: "22px 0 0", lineHeight: 1.35 };

export default function ElegirYEscribir({ p, respuestas, setResp }) {
  const { chips, corto } = p;
  const pc = { ...chips, modo: "checkbox" };
  const v = Array.isArray(respuestas[chips.campo]) ? respuestas[chips.campo] : [];
  const texto = typeof respuestas[corto.campo] === "string" ? respuestas[corto.campo] : "";
  return (
    <>
      <PandaArt img={p.imagen} maxH={120} />
      <Titulo size={25} style={{ marginTop: 10 }}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>

      <h2 id="ey-chips" style={subtitulo}>{chips.titulo}</h2>
      <div aria-live="polite" style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 6 }}>
        {chips.contador.replace("{n}", v.length).replace("{max}", chips.max)}
      </div>
      <div role="group" aria-labelledby="ey-chips" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 14 }}>
        {chips.opciones.map(o => {
          const lleno = opcionDesactivada(pc, v, o.id);
          return (
            <span key={o.id} style={{ opacity: lleno ? 0.45 : 1, transition: `opacity ${T.anim}` }}>
              <Chip label={o.label} selected={v.includes(o.id)} onClick={() => setResp({ [chips.campo]: alternarOpcion(pc, v, o.id) })} />
            </span>
          );
        })}
      </div>

      <label style={{ display: "block" }}>
        <span style={{ ...subtitulo, display: "block", marginTop: 28 }}>{corto.titulo}</span>
        {corto.ayuda && <span style={{ display: "block", marginTop: 4, textAlign: "center", color: T.text2, fontSize: 14.5, fontWeight: 600, lineHeight: 1.4 }}>{corto.ayuda}</span>}
        <input value={texto} onChange={e => setResp({ [corto.campo]: e.target.value })} maxLength={corto.max} enterKeyHint="done"
          style={{ width: "100%", boxSizing: "border-box", marginTop: 12, minHeight: 52, padding: "0 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`,
            background: T.white, color: T.text, fontSize: 16, fontWeight: 600, fontFamily: T.font, outline: "none" }} />
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 12 }}>
        {(corto.pistas || []).map(x => <Chip key={x} label={x} selected={texto === x} onClick={() => setResp({ [corto.campo]: x })} ariaLabel={`Pista: ${x}`} />)}
      </div>
    </>
  );
}
