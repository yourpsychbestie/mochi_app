// Pasos en círculo que avanzan con cada toque (Semilla no.14: el ciclo de la intimidad).
// p.pasos = [{ texto, imagen }]: en el centro, la ilustración del paso actual (los pandas en ese punto del círculo).
// Al llegar al último paso se cierra el círculo: se guarda { idx, terminado: true } en p.campo y aparece p.final.
// Con "Reducir movimiento": en el centro va p.imagenQuieta (el círculo completo) y los pasos solo se iluminan.
// No avanza solo: cada paso es un toque (o Enter / espacio con lector de pantalla).
import React from "react";
import { T, PandaArt } from "../ui";
import { Titulo, Ayuda } from "./base";
import TarjetaRetro from "./TarjetaRetro";

const quieto = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const CAJA = 310; // px
const RADIO = 114;
const ETIQUETA = 92;
const CENTRO = 92;

export default function CicloTocar({ p, respuestas, setResp }) {
  const v = respuestas[p.campo] || {};
  const n = p.pasos.length;
  const idx = Math.min(v.idx ?? 0, n - 1);
  const terminado = v.terminado === true;
  const sinMovimiento = quieto();
  const avanzar = () => {
    if (terminado) return;
    const sig = idx + 1;
    setResp({ [p.campo]: { idx: sig, terminado: sig >= n - 1 } });
  };
  const anuncio = String(p.pasoAria).replace("{n}", idx + 1).replace("{total}", n).replace("{texto}", p.pasos[idx].texto);
  const angulo = i => (-90 + (360 / n) * i) * (Math.PI / 180);
  return (
    <>
      <Titulo size={24}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      <button type="button" onClick={avanzar} aria-label={terminado ? p.final : `${anuncio}. ${p.tocarAria}`} aria-disabled={terminado}
        style={{ position: "relative", display: "block", width: CAJA, maxWidth: "100%", height: CAJA, margin: "18px auto 0", padding: 0, border: "none",
          background: "transparent", cursor: terminado ? "default" : "pointer" }}>
        {/* El círculo */}
        <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: RADIO * 2, height: RADIO * 2, transform: "translate(-50%, -50%)",
          borderRadius: "50%", border: `2.5px dashed ${T.border}` }} />
        {/* Marcador que recorre el círculo hasta el paso actual */}
        {!sinMovimiento && (
          <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0,
            transform: `rotate(${(360 / n) * idx}deg)`, transition: "transform 600ms ease-in-out" }}>
            <span style={{ position: "absolute", left: -8, top: -RADIO - 8, width: 16, height: 16, borderRadius: "50%", background: T.pink, boxShadow: `0 0 0 4px ${T.pinkBg}` }} />
          </span>
        )}
        {/* Centro: los pandas en el paso actual, o el círculo completo sin movimiento */}
        <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: CENTRO, transform: "translate(-50%, -50%)" }}>
          {sinMovimiento
            ? <PandaArt img={p.imagenQuieta} />
            : <span key={idx} style={{ display: "block", animation: `mlIn ${T.anim}` }}><PandaArt img={p.pasos[idx].imagen} /></span>}
        </span>
        {/* Los pasos alrededor */}
        {p.pasos.map((x, i) => {
          const a = angulo(i);
          const actual = i === idx;
          const visto = i <= idx;
          return (
            <span key={x.texto} aria-hidden="true" style={{ position: "absolute", left: CAJA / 2 + Math.cos(a) * RADIO, top: CAJA / 2 + Math.sin(a) * RADIO,
              width: ETIQUETA, transform: "translate(-50%, -50%)", padding: "6px 8px", boxSizing: "border-box", borderRadius: 14,
              background: actual ? T.pink : T.white, border: `1.5px solid ${actual ? T.pink : visto ? T.purple : T.border}`,
              color: actual ? T.white : T.text, fontSize: 12.5, fontWeight: 800, lineHeight: 1.25, textAlign: "center",
              opacity: visto ? 1 : 0.5, transition: `background ${T.anim}, border-color ${T.anim}, opacity ${T.anim}, color ${T.anim}` }}>
              {x.texto}
            </span>
          );
        })}
      </button>
      <div aria-live="polite">
        {!terminado && <p style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, margin: "10px 0 0" }}>{p.tocar}</p>}
      </div>
      <TarjetaRetro texto={terminado ? p.final : null} />
    </>
  );
}
