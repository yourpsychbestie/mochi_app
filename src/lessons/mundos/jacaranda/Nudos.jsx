// Cada nudo es algo que frena; al tocarlo se suelta y deja un consejo corto.
import React from "react";
import { T } from "../../ui";
import { C, Hilo, Nudo, Palomita } from "./dibujos";
import { Encabezado, Globo } from "./base";

const COLOR = [C.amarillo, C.rosa, C.azul, C.verde, C.durazno];

export default function Nudos({ p, respuestas, setResp }) {
  const sueltos = respuestas.nudos || [];
  const tocar = o => (sueltos.includes(o.id) ? setResp({ nudos: sueltos.filter(x => x !== o.id) })
    // El consejo puede sugerir cómo decirlo ("Empieza por mensaje"); en el siguiente paso se puede cambiar
    : setResp({ nudos: [...sueltos, o.id], ...(o.canal && !respuestas.canal ? { canal: o.canal } : {}) }));
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ padding: "18px 16px 0", display: "flex", flexDirection: "column", gap: 11 }}>
        {p.opciones.map((o, i) => {
          const on = sueltos.includes(o.id);
          return (
            <button key={o.id} type="button" aria-pressed={on} onClick={() => tocar(o)} className="ml-press"
              style={{ width: "100%", boxSizing: "border-box", minHeight: 54, padding: on ? "9px 13px 12px" : "8px 14px", borderRadius: 18, border: on ? `3.8px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, background: on ? C.amarillo : "#fff", color: C.tinta, cursor: "pointer", textAlign: "left" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.2 }}>
                {on ? <Hilo /> : <Nudo color={COLOR[i]} />}<span style={{ flex: 1 }}>{o.label}</span>{on && <Palomita size={30} />}
              </span>
              {on && <span style={{ display: "block", marginTop: 9, padding: "12px 10px", borderRadius: 13, background: C.papel, fontFamily: T.font, fontSize: 15.5, fontWeight: 700, lineHeight: 1.35, textAlign: "center", animation: `mlIn ${T.anim}` }}>{o.tip}</span>}
            </button>
          );
        })}
      </div>
      <div style={{ flex: 1, padding: "16px 20px 0", display: "flex", alignItems: "center", gap: 28 }}>
        <img src="/lessons/jacaranda/panda-b.webp" alt="" style={{ width: "clamp(66px, 22vw, 92px)" }} />
        <span style={{ flex: 1 }}><Globo>{p.panda}</Globo></span>
      </div>
    </>
  );
}
Nudos.fondo = "#ECE4FB";
