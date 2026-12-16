// Escala de 5 niveles con un dibujo por nivel (p.niveles: emoji o ilustración { src, w, h }) y textos en los extremos.
// `p.retro` es la tarjeta al contestar; con `p.mochi` la tarjeta sale al juntar las dos respuestas (MochiCompartido).
import React from "react";
import { T, PandaArt } from "../ui";
import { Titulo, NotaPrivada } from "./base";
import TarjetaRetro from "./TarjetaRetro";

export default function Escala({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  const n = p.niveles.length;
  const etiqueta = i => [`${i + 1} de ${n}`, i === 0 ? p.extremos[0] : i === n - 1 ? p.extremos[1] : null].filter(Boolean).join(". ");
  return (
    <>
      <PandaArt img={p.imagen} maxH={150} />
      <Titulo style={{ marginTop: 14 }}>{p.titulo}</Titulo>
      {p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", justifyContent: "space-between", gap: 6, marginTop: 22 }}>
        {p.niveles.map((dibujo, i) => {
          const on = v === i + 1;
          return (
            <button key={i} type="button" className="ml-press" role="radio" aria-checked={on} aria-label={etiqueta(i)} onClick={() => setResp({ [p.campo]: i + 1 })}
              style={{ flex: "1 1 0", minWidth: 44, height: typeof dibujo === "string" ? 60 : 76, padding: typeof dibujo === "string" ? 0 : 4, borderRadius: T.radius, border: `1.5px solid ${on ? T.purple : T.border}`, background: on ? T.selBg : T.white,
                fontSize: 30, lineHeight: 1, cursor: "pointer", opacity: v && !on ? 0.55 : 1, transition: `background ${T.anim}, border-color ${T.anim}, opacity ${T.anim}, transform ${T.anim}` }}>
              {typeof dibujo === "string" ? <span aria-hidden="true">{dibujo}</span> : <PandaArt img={dibujo} letra={8} />}
            </button>
          );
        })}
      </div>
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", marginTop: 8, color: T.text2, fontSize: 13.5, fontWeight: 800 }}>
        {p.extremos.map(x => <span key={x}>{x}</span>)}
      </div>
      <TarjetaRetro texto={v ? p.retro?.texto : null} />
    </>
  );
}
