// Chips de selección múltiple con máximo (p.max) y contador "N de 3". Una opción con `abreCampo` abre un campo corto.
// `p.retro` (opcional): tarjeta que aparece en cuanto elige al menos una (Semilla no.10); con `titulo` (Semilla no.14).
import React from "react";
import { T, Chip, PandaArt } from "../ui";
import { Titulo, Ayuda } from "./base";
import TarjetaRetro from "./TarjetaRetro";
import { alternarOpcion, opcionDesactivada } from "../../logic/leccionFlow";

export default function ElegirVarias({ p, respuestas, setResp }) {
  const v = Array.isArray(respuestas[p.campo]) ? respuestas[p.campo] : [];
  const otra = p.opciones.find(o => o.abreCampo);
  return (
    <>
      <PandaArt img={p.imagen} maxH={150} />
      <Titulo style={{ marginTop: 14 }}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      <div aria-live="polite" style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 8 }}>{p.contador.replace("{n}", v.length).replace("{max}", p.max)}</div>
      <div role="group" aria-label={p.titulo} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 18 }}>
        {p.opciones.map(o => {
          const lleno = opcionDesactivada(p, v, o.id);
          return (
            <span key={o.id} style={{ opacity: lleno ? 0.45 : 1, transition: `opacity ${T.anim}` }}>
              <Chip label={o.label} selected={v.includes(o.id)} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })} />
            </span>
          );
        })}
      </div>
      {otra && v.includes(otra.id) && (
        <input value={respuestas[p.campoOtro] || ""} onChange={e => setResp({ [p.campoOtro]: e.target.value })} aria-label={otra.label} maxLength={p.maxOtro}
          style={{ width: "100%", boxSizing: "border-box", marginTop: 16, minHeight: 52, padding: "0 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`, background: T.white,
            color: T.text, fontSize: 16, fontWeight: 600, fontFamily: T.font, outline: "none", animation: `mlIn ${T.anim}` }} />
      )}
      {p.retro && <TarjetaRetro texto={v.length ? p.retro.texto : null} titulo={p.retro.titulo} />}
      {p.nota && !p.mochi && <p style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 700, margin: "18px 0 0" }}>{p.nota}</p>}
    </>
  );
}
