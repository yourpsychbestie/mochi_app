// Dos escenas: en una hay conexión y en la otra solo están cerca. Si toca la otra, se enseña cuál era, sin marcar error.
import React, { useEffect, useRef } from "react";
import { T } from "../../ui";
import { estadoEscenas, responderEscena } from "../../../logic/leccionFlow";
import { Corazon, Palomita } from "../jacaranda/dibujos";
import { Encabezado } from "../jacaranda/base";
import { C, EscenaJuego } from "./dibujos";

export default function Juego({ p, respuestas, setResp }) {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  const explicacion = useRef(null);
  useEffect(() => { if (elegida) explicacion.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); }, [elegida, idx]);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div role="img" aria-label={`Ronda ${idx + 1} de ${p.escenas.length}`} style={{ display: "flex", justifyContent: "center", gap: 14, margin: "10px 0 2px" }}>
        {p.escenas.map((e, i) => <span key={e.id} style={{ width: 12, height: 12, boxSizing: "border-box", borderRadius: "50%", border: i <= idx ? "none" : `2.3px solid ${C.linea}`, background: i <= idx ? C.fuerte : "#fff" }} />)}
      </div>
      <div key={escena.id} style={{ flex: 1, padding: "10px 18px 0", display: "flex", flexDirection: "column", gap: 14, animation: `mlIn ${T.anim}` }}>
        {escena.opciones.map(o => {
          const conexion = o.id === escena.correcta;
          const brilla = !!elegida && conexion;
          return (
            <button key={o.id} type="button" disabled={!!elegida} aria-pressed={elegida === o.id} onClick={() => setResp(responderEscena(p, respuestas, o.id))} className="ml-press"
              style={{ position: "relative", flex: "1 1 0", minHeight: 142, maxHeight: 190, boxSizing: "border-box", padding: "9px 8px 8px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 20, border: brilla ? `4px solid ${C.fuerte}` : `2.3px solid ${C.linea}`,
                background: !elegida ? "#fff" : conexion ? C.amarillo : "#CFE0EE", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.2, textAlign: "center", cursor: elegida ? "default" : "pointer", opacity: 1, transition: "background .25s" }}>
              <EscenaJuego dibujo={o.dibujo} />
              <span>{o.label}</span>
              {brilla && <Palomita size={32} style={{ position: "absolute", top: -13, right: -9 }} />}
            </button>
          );
        })}
        <div ref={explicacion} aria-live="polite" style={{ flexShrink: 0, minHeight: 132 }}>
          {elegida && (
            <div style={{ boxSizing: "border-box", minHeight: 132, padding: "14px 18px", borderRadius: 18, border: `2.3px solid ${C.linea}`, background: C.papel, textAlign: "center", animation: `mlIn ${T.anim}` }}>
              <Corazon ancho={26} style={{ margin: "0 auto 6px" }} />
              <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.2 }}>{escena.clave}</div>
              <div style={{ marginTop: 5, color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.4 }}>{escena.porque}</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
Juego.fondo = "#FFE3D3";
