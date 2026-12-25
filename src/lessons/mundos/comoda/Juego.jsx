// Dos detalles por ronda. No hay respuesta mala: después de elegir se ve qué hace que uno llegue más.
import React, { useEffect, useRef } from "react";
import { T } from "../../ui";
import { estadoEscenas } from "../../../logic/leccionFlow";
import { Corazon, Palomita } from "../jacaranda/dibujos";
import { Encabezado, Globo } from "../jacaranda/base";
import { C, Cosa, PANDA } from "./dibujos";

export default function Juego({ p, respuestas, setResp }) {
  const { idx, escena, elegida, acerto } = estadoEscenas(p, respuestas);
  const q = respuestas[p.campo] || {};
  const dice = acerto ? escena : escena.otra;
  const explicacion = useRef(null);
  // En pantallas bajitas la explicación queda abajo del botón: se acerca sola
  useEffect(() => { if (elegida) explicacion.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); }, [elegida, idx]);
  const elegir = id => setResp({ [p.campo]: { ...q, idx, respuestas: { ...(q.respuestas || {}), [escena.id]: id } } });
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div role="img" aria-label={`Ronda ${idx + 1} de ${p.escenas.length}`} style={{ display: "flex", justifyContent: "center", gap: 14, margin: "14px 0 6px" }}>
        {p.escenas.map((e, i) => <span key={e.id} style={{ width: 13, height: 13, boxSizing: "border-box", borderRadius: "50%", border: i <= idx ? "none" : `2.4px solid ${C.linea}`, background: i <= idx ? C.fuerte : "#fff" }} />)}
      </div>
      <div key={escena.id} role="radiogroup" aria-label={p.subtitulo} style={{ flex: 1, padding: "8px 16px 0", display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 14, animation: `mlIn ${T.anim}` }}>
        {escena.opciones.map((o, i) => {
          const on = elegida === o.id;
          const panda = <img src={i ? PANDA.b : PANDA.a} alt="" style={{ width: "clamp(54px, 19vw, 78px)", flexShrink: 0, alignSelf: "center" }} />;
          return (
            <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => elegir(o.id)} className="ml-press"
              style={{ display: "flex", alignItems: "center", gap: 26, width: "100%", padding: 0, border: "none", background: "transparent", cursor: "pointer" }}>
              {!i && panda}
              <span style={{ position: "relative", flex: 1, minWidth: 0 }}>
                <Globo lado={i ? "der" : "izq"} color={on ? C.amarillo : "#fff"} orilla={on}>
                  <span style={{ display: "flex", alignItems: "center", gap: 12 }}><Cosa id={o.dibujo} t={58} /><span>{o.label}</span></span>
                </Globo>
                {on && <Palomita size={34} style={{ position: "absolute", top: -13, left: i ? -10 : undefined, right: i ? undefined : -8 }} />}
              </span>
              {!!i && panda}
            </button>
          );
        })}
        <div ref={explicacion} aria-live="polite" style={{ minHeight: 124 }}>
          {elegida && (
            <div style={{ boxSizing: "border-box", minHeight: 124, padding: "14px 16px", borderRadius: 20, border: `2.4px solid ${C.linea}`, background: C.papel, textAlign: "center", animation: `mlIn ${T.anim}` }}>
              <Corazon ancho={28} style={{ margin: "0 auto 6px" }} />
              <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19.5, lineHeight: 1.2 }}>{dice.clave}</div>
              <div style={{ marginTop: 4, color: C.tinta2, fontSize: 15.5, fontWeight: 700, lineHeight: 1.3 }}>{dice.porque}</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
Juego.fondo = "#FFE7D6";
