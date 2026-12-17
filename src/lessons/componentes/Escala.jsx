// Escala de 5 niveles con un dibujo por nivel (p.niveles: emoji o ilustración { src, w, h }) y textos en los extremos.
// `p.retro` es la tarjeta al contestar; con `p.mochi` la tarjeta sale al juntar las dos respuestas (MochiCompartido).
// `p.retro` también puede ser una función de las respuestas que da { titulo, texto } o null (Semilla no.10).
// Opcionales: `p.citar` (lo que escribió en otro campo, arriba) y `p.tamTitulo`. Un extremo con TODO_TEXTO no se muestra.
import React from "react";
import { T, PandaArt } from "../ui";
import { Titulo, NotaPrivada, TarjetaCita } from "./base";
import { valor, textoListo } from "../../logic/leccionFlow";
import TarjetaRetro from "./TarjetaRetro";

export default function Escala({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  const n = p.niveles.length;
  const extremos = (p.extremos || []).map(x => (textoListo(x) ? x : ""));
  const etiqueta = i => [`${i + 1} de ${n}`, i === 0 ? extremos[0] : i === n - 1 ? extremos[1] : null].filter(Boolean).join(". ");
  const retro = v ? valor(p.retro, respuestas) : null;
  const cita = p.citar ? respuestas[p.citar]?.texto : null;
  return (
    <>
      {textoListo(cita) && <TarjetaCita>{cita.trim()}</TarjetaCita>}
      <PandaArt img={p.imagen} maxH={150} />
      <Titulo size={p.tamTitulo} style={{ marginTop: 14 }}>{p.titulo}</Titulo>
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
        {extremos.map((x, i) => <span key={i}>{x}</span>)}
      </div>
      <TarjetaRetro texto={retro?.texto} titulo={retro?.titulo} />
    </>
  );
}
