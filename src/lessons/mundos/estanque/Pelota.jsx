// La pelota bajo el agua, en el estanque. La mecánica es la de siempre (usePelota): se puede presionar en cualquier parte de la escena.
import React from "react";
import { T } from "../../ui";
import { sinEmoji } from "../../../logic/mundos";
import { usePelota } from "../../componentes/PracticaEnVivo";
import { AGUA, C, Capa, CIELO, Hoja, HONDO, Lienzo, linea, Nube, Ondas, PASTO, Pelotita } from "./dibujos";
import { Encabezado, Koi, Panda } from "./base";

const D = 116;
const ALTURA = { inicio: 272, flota: 272, hundiendo: 480, escapo: 196 };

export default function Pelota({ p, respuestas, setResp }) {
  const { fase, hecho, texto, segundos, sinMovimiento, boton } = usePelota(p, respuestas, setResp);
  const tenso = fase === "hundiendo", listo = hecho && fase === "flota";
  const transicion = tenso ? `top ${segundos}s cubic-bezier(.2,.6,.3,1)` : fase === "escapo" ? "top 380ms cubic-bezier(.2,1.6,.4,1)" : "top 700ms ease-out";
  return (
    <>
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, opacity: tenso ? 1 : 0, boxShadow: "inset 0 0 70px 18px rgba(68,54,95,.32)", transition: `opacity ${tenso ? "1.2s" : "300ms"} ease-out` }} />
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={186} alto={524} minimo={400}>
        <Capa>
          <Nube x={284} y={196} />
          <path d="M-400 376C-200 376 -60 379 0 375C120 325 260 400 390 354C520 345 640 354 790 354V1100H-400Z" fill={AGUA} {...linea} />
          <path d="M-400 612C-200 612 -60 615 0 612C120 594 260 624 390 604C520 600 640 604 790 604V1100H-400Z" fill={HONDO} />
          <path d="M-400 352C-200 352 -40 350 0 352C60 326 128 352 146 506C152 596 96 682 0 698C-100 710 -200 700 -400 700Z" fill={PASTO} {...linea} />
          <Hoja cx={334} cy={374} w={60} /><Ondas en={[[186, 392], [320, 500], [262, 640]]} />
        </Capa>
        <Panda x={4} y={222} w={142} /><Koi x={342} y={436} w={30} /><Koi x={318} y={560} w={28} />
        {tenso && !sinMovimiento && [[214, 14, 0], [250, 10, 0.5], [286, 9, 1]].map(([x, d, t]) => <i key={x} aria-hidden="true" className="me-sube" style={{ position: "absolute", left: x, top: 430, width: d, height: d, borderRadius: "50%", background: "#E4F3FC", border: `1.8px solid ${C.linea}`, animationDelay: `${t}s` }} />)}
        <div aria-hidden="true" style={{ position: "absolute", left: 225 - D / 2, top: ALTURA[fase], transition: sinMovimiento ? "none" : transicion }}>
          <div className={tenso ? "me-vibra" : fase === "escapo" ? undefined : "me-flota"}><Pelotita d={D} /></div>
        </div>
        <button type="button" aria-label={texto || p.textos.presiona} {...boton}
          style={{ position: "absolute", left: 0, top: 186, width: 390, height: 524, padding: 0, border: "none", background: "transparent", cursor: "pointer", touchAction: "none", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", WebkitTapHighlightColor: "transparent" }} />
        <div aria-live="polite" style={{ position: "absolute", left: 18, right: 18, bottom: 14, pointerEvents: "none" }}>
          {listo ? (
            <div className="me-sale" style={{ padding: "12px 14px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: C.papel, textAlign: "center" }}>
              <b style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18 }}>{sinEmoji(p.retro.titulo)}</b>
              <span style={{ display: "block", marginTop: 3, fontSize: 15.5, fontWeight: 700, lineHeight: 1.38 }}>{p.retro.texto}</span>
            </div>
          ) : (
            <div style={{ padding: "9px 12px", borderRadius: 22, border: `2.2px solid ${C.linea}`, background: "#fff", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16.5 }}>{texto || p.textos.presiona}</div>
          )}
        </div>
        {/* Un punto por segundo */}
        {!listo && <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 72, display: "flex", justifyContent: "center", gap: 8 }}>
          {Array.from({ length: segundos }, (_, i) => <span key={i} style={{ width: 15, height: 15, boxSizing: "border-box", borderRadius: "50%", border: `2px solid ${C.linea}`, background: tenso || fase === "escapo" ? C.fuerte : "#fff", transition: tenso ? `background .15s ${i + 0.85}s` : "none" }} />)}
        </div>}
      </Lienzo>
    </>
  );
}
Pelota.ancho = true;
// El agua honda sigue detrás de los botones
Pelota.fondo = `linear-gradient(${CIELO} calc(100% - 120px), ${HONDO} 0)`;
