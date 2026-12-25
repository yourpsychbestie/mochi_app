// ¿Qué tanto te jala? Cinco hojas en el estanque, de la más lejana (1) a la más cercana (5): el pensamiento se posa en la que toca.
import React from "react";
import { T } from "../../ui";
import { valor } from "../../../logic/leccionFlow";
import { AGUA, BotonHoja, C, Capa, Letrero, Lienzo, linea, NubeTexto, Ondas, Pasto, PASTO } from "./dibujos";
import { Encabezado, Koi, Panda, Privado, Sauce } from "./base";

const HOJAS = [[304, 336, 54], [216, 386, 70], [120, 432, 80], [196, 506, 96], [128, 606, 118]];
const papel = { margin: "8px auto 0", boxSizing: "border-box", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: C.papel, textAlign: "center" };
const cita = { fontFamily: T.fontTitle, fontWeight: 800, lineHeight: 1.25, overflowWrap: "anywhere", display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 3, overflow: "hidden" };

export default function Hojas({ p, respuestas, setResp }) {
  const v = respuestas[p.campo], n = p.niveles.length;
  const frase = valor(p.encabezado, respuestas), pensamiento = valor(p.cita, respuestas), retro = v ? valor(p.retro, respuestas) : null;
  const etiqueta = i => [`${i} de ${n}`, i === 1 ? p.extremos[0] : i === n ? p.extremos[1] : null].filter(Boolean).join(". ");
  return (
    <>
      {frase?.pensamiento && (
        <div style={{ ...papel, width: "calc(100% - 32px)", maxWidth: 448, margin: "0 auto 8px", padding: "7px 14px", flexShrink: 0 }}>
          <span style={{ display: "block", fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{frase.inicio}</span>
          <span style={{ ...cita, fontSize: 19, margin: "1px 0 3px" }}>{frase.pensamiento}</span>
          <span style={{ display: "block", color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.3 }}>{frase.debajo}</span>
        </div>
      )}
      <Encabezado largo={!frase?.pensamiento} titulo={p.titulo}><span aria-live="polite" style={{ display: "block", ...(retro ? { color: C.tinta } : {}) }}>{retro?.texto || p.ayuda}</span></Encabezado>
      {pensamiento && <div style={{ padding: "0 16px", flexShrink: 0 }}><div style={{ ...papel, width: "fit-content", maxWidth: "100%", padding: "5px 16px" }}><span style={{ ...cita, fontSize: 17 }}>{pensamiento}</span></div></div>}
      <Lienzo y0={262} alto={462} minimo={330}>
        <Capa>
          <path d="M262 272C342 272 384 300 364 334C344 368 262 370 258 414C255 450 312 464 300 524C290 574 244 594 226 632C212 666 180 690 124 690C72 690 32 674 0 678H-400V462H0C18 444 32 402 46 372C64 338 122 344 158 316C188 292 216 272 262 272Z" fill={AGUA} {...linea} />
          <Ondas en={[[196, 310], [266, 360], [72, 470], [212, 440], [30, 540]]} /><Pasto en={[[346, 470], [318, 520], [24, 718]]} />
        </Capa>
        <Sauce x={2} y={268} w={112} /><Koi x={48} y={494} w={32} /><Panda x={214} y={548} w={168} />
        <div role="radiogroup" aria-label={p.titulo}>
          {HOJAS.map(([x, y, w], k) => {
            const i = k + 1, on = v === i;
            return (
              <BotonHoja key={i} cx={x} cy={y} w={w} on={on} role="radio" aria-checked={on} aria-label={etiqueta(i)} onClick={() => setResp({ [p.campo]: i })}>
                <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: 26, height: 26, margin: on ? `${w * 0.06}px 0 0 -15px` : `-13px 0 0 ${-w * 0.12 - 13}px`, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: "50%", border: on ? "none" : `2.2px solid ${C.linea}`, background: on ? C.fuerte : C.papel, color: on ? "#fff" : C.tinta, fontSize: 15, lineHeight: 1 }}>{i}</span>
              </BotonHoja>
            );
          })}
        </div>
        <Letrero x={236} y={284} w={136}>{p.extremos[0]}</Letrero><Letrero x={62} y={650} w={130}>{p.extremos[1]}</Letrero>
        {v && (([x, y, w]) => <NubeTexto aria-hidden="true" x={x - 4 - w * 0.39} y={y - w * 0.47} w={w * 0.78} style={{ pointerEvents: "none" }} />)(HOJAS[v - 1])}
      </Lienzo>
      <div style={{ paddingTop: 4 }}><Privado>{p.privado}</Privado></div>
    </>
  );
}
Hojas.ancho = true;
Hojas.fondo = PASTO;
