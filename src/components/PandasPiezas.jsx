// Piezas que comparten "¿Qué panda eres?" y "¿Qué tanto me conoces?"
import React from "react";
import { C } from "../constants/colors";
import { capasRopa } from "../logic/jardin";

export const TITULO = { fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: C.dark, lineHeight: 1.15 };
export const TARJETA = { background: "#fff", borderRadius: 22, padding: "16px 18px", marginBottom: 12, textAlign: "left" };

export const Btn = ({ claro, style, ...p }) => (
  <button {...p} style={{ width: "100%", fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: "1.1rem", borderRadius: 26, padding: "15px 24px", cursor: "pointer",
    border: "none", background: claro ? "#fff" : C.dark, color: claro ? C.dark : C.cream2, boxShadow: "0 3px 0 rgba(0,0,0,.18)", ...style }} />
);

export function PandaVestido({ ropa, lado = "a", alto = 200 }) {
  const accesorios = Object.fromEntries(ropa.map((r) => [r, true]));
  const capa = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <div aria-hidden="true" style={{ position: "relative", width: alto * 0.647, height: alto, margin: "0 auto", flexShrink: 0 }}>
      <img src={`/jardin/panda-${lado}.webp`} alt="" draggable={false} style={capa} />
      {capasRopa(accesorios, lado).map((n) => <img key={n} src={`/jardin/ropa/${n}.webp`} alt="" draggable={false} style={capa} />)}
    </div>
  );
}

// Un rasgo con sus dos polos; un punto por persona
export function Rasgo({ eje, puntos, nota }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem", fontWeight: 800, color: C.ink, marginBottom: 8 }}>
        <span>{eje.bajo}</span><span>{eje.alto}</span>
      </div>
      <div style={{ position: "relative", height: 10, borderRadius: 6, background: `${eje.color}38`, margin: "0 11px" }}>
        <div style={{ position: "absolute", left: "50%", top: -3, width: 2, height: 16, marginLeft: -1, background: `${eje.color}88` }} />
        {puntos.map((p, i) => (
          <div key={p.nombre + i} role="img" aria-label={`${p.nombre}: ${p.valor} de 100 hacia ${eje.alto}`}
            style={{ position: "absolute", left: `${p.valor}%`, top: -6, width: 22, height: 22, marginLeft: -11, boxSizing: "border-box", borderRadius: "50%",
              background: i ? "#fff" : eje.color, border: `4px solid ${i ? eje.color : "#fff"}`, boxShadow: "0 1px 4px rgba(58,42,82,.35)", zIndex: i ? 1 : 2 }} />
        ))}
      </div>
      {nota && <div style={{ fontSize: "0.86rem", color: C.inkM, lineHeight: 1.45, marginTop: 10 }}>{nota}</div>}
    </div>
  );
}

export const Punto = ({ lleno, children }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginRight: 14 }}>
    <span style={{ width: 13, height: 13, boxSizing: "border-box", borderRadius: "50%", background: lleno ? C.olive : "#fff", border: `3px solid ${C.olive}` }} />{children}
  </span>
);

export const Seccion = ({ titulo, children }) => (
  <div style={TARJETA}>
    <div style={{ ...TITULO, fontSize: "1.15rem", marginBottom: 4 }}>{titulo}</div>
    <div style={{ fontSize: "0.98rem", lineHeight: 1.5 }}>{children}</div>
  </div>
);

export const Marco = ({ fondo, atras, onAtras, children }) => (
  <div style={{ minHeight: "100vh", boxSizing: "border-box", background: fondo, padding: "calc(var(--margen-arriba, 0px) + 14px) 16px 110px", transition: "background .3s", fontFamily: "'Nunito',sans-serif", color: C.ink }}>
    <button onClick={onAtras} style={{ border: "none", background: "rgba(255,255,255,.85)", borderRadius: 14, padding: "11px 15px", fontSize: "0.85rem", fontWeight: 800, color: C.inkM, cursor: "pointer", fontFamily: "'Nunito',sans-serif" }}>← {atras}</button>
    <div style={{ maxWidth: 440, margin: "0 auto", textAlign: "center" }}>{children}</div>
  </div>
);

// Una frase con sus cinco respuestas
export const Frase = ({ texto, encima, hechas, total, escala, elegida, onElegir }) => (
  <>
    <div style={{ margin: "18px 0 8px", fontSize: "0.9rem", fontWeight: 800, color: C.inkM }}>{Math.min(hechas + 1, total)} de {total}</div>
    <div style={{ height: 10, borderRadius: 6, background: C.sand, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${(hechas / total) * 100}%`, borderRadius: 6, background: C.olive, transition: "width .3s" }} />
    </div>
    {encima && <div style={{ fontSize: "0.98rem", fontWeight: 800, color: C.inkM, marginTop: 20 }}>{encima}</div>}
    <h2 aria-live="polite" style={{ ...TITULO, fontSize: "1.65rem", margin: encima ? "4px 0 16px" : "20px 0", minHeight: 116, display: "flex", alignItems: "center", justifyContent: "center" }}>{texto}</h2>
    {[...escala].reverse().map((op) => {
      const puesta = elegida === op.id;
      return (
        <button key={op.id} onClick={() => onElegir(op.id)} aria-pressed={puesta}
          style={{ display: "block", width: "100%", minHeight: 54, marginBottom: 10, borderRadius: 20, border: `2.5px solid ${puesta ? C.olive : "transparent"}`, background: puesta ? "#e4d8fa" : "#fff", color: C.ink, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: "1.08rem", cursor: "pointer" }}>{op.label}</button>
      );
    })}
  </>
);
