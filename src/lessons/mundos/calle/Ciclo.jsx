// El ciclo de la intimidad: cada toque abre una ventana más. Se puede tocar la calle o el renglón que sigue.
import React from "react";
import { C, Cinco, Juntos, Lienzo, NOTA } from "./dibujos";
import { Encabezado, letra, mayuscula, Numero, Recuadro, Texto, useALaVista } from "./base";

const estado = (p, r) => {
  const v = r[p.campo] || {}, n = p.pasos.length;
  return { n, idx: Math.min(v.idx ?? 0, n - 1), terminado: v.terminado === true };
};
const avanzar = (p, r, setResp) => {
  const { n, idx, terminado } = estado(p, r);
  if (!terminado) setResp({ [p.campo]: { idx: idx + 1, terminado: idx + 1 >= n - 1 } });
};

export default function Ciclo({ p, respuestas, setResp }) {
  const { n, idx, terminado } = estado(p, respuestas);
  const anuncio = p.pasoAria.replace("{n}", idx + 1).replace("{total}", n).replace("{texto}", p.pasos[idx].texto);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <button type="button" onClick={() => avanzar(p, respuestas, setResp)} aria-disabled={terminado} aria-label={terminado ? p.final : `${anuncio}. ${p.tocarAria}`}
        style={{ flex: 1, display: "flex", padding: 0, border: "none", background: "transparent", cursor: terminado ? "default" : "pointer", color: "inherit" }}>
        <Lienzo y0={186} alto={326} minimo="min(230px, 23vh)">
          <Cinco top={204} y={252} ventanas={p.pasos.map((_, i) => ({ ab: i <= idx ? 1 : 0, panda: i % 2 ? "b" : "a" }))}>
            {p.pasos.map((x, i) => <g key={x.texto} opacity={i <= idx ? 1 : 0.55}><circle cx={45 + 75 * i} cy="334" r="11.5" fill="#fff" stroke={C.linea} strokeWidth="2.2" /><text x={45 + 75 * i} y="339.5" textAnchor="middle" style={{ ...letra, fontSize: 15 }} fill={C.tinta}>{i + 1}</text></g>)}
            {terminado && <g className="ma-sale"><Juntos id="abrazo" x={135} y={362} w={126} h={131} /></g>}
          </Cinco>
        </Lienzo>
      </button>
    </>
  );
}
Ciclo.Barra = ({ p, respuestas, setResp }) => {
  const { idx, terminado } = estado(p, respuestas);
  const nota = useALaVista(idx);
  return (
    <>
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 7 }}>
        {p.pasos.map((x, i) => {
          const visto = i <= idx, sigue = !terminado && i === idx + 1;
          const Caja = sigue ? "button" : "div";
          return (
            <li key={x.texto}>
              <Caja {...(sigue ? { type: "button", className: "ml-press", onClick: () => avanzar(p, respuestas, setResp) } : {})}
                style={{ width: "100%", minHeight: 37, boxSizing: "border-box", padding: "3px 10px", display: "flex", alignItems: "center", gap: 11, textAlign: "left", borderRadius: 13, border: sigue ? `2.8px dashed ${C.fuerte}` : `2.2px solid ${visto ? C.linea : "#B9AFCB"}`, background: visto ? [C.rosa, C.azul, C.amarillo, C.verde, C.lila][i] : "#fff", ...letra, fontSize: 16, lineHeight: 1.2, cursor: sigue ? "pointer" : "default", transition: "background .3s" }}>
                <Numero d={25}>{i + 1}</Numero><span style={{ opacity: visto || sigue ? 1 : 0.75 }}>{mayuscula(x.texto)}</span>
              </Caja>
            </li>
          );
        })}
      </ol>
      <div ref={nota} aria-live="polite">{terminado ? <Recuadro color={NOTA}>{p.final}</Recuadro> : <Texto>{p.tocar}</Texto>}</div>
    </>
  );
};
