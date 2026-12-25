// Piezas que comparten los tests de la feria: "¿Qué panda eres?", "¿Qué tanto me conoces?" y "¿Mito o realidad?".
// Muestra aprobada el 25 dic 2026: prototipos/tests/ y Canva DAHewi2Z15M.
import React from "react";
import { C } from "../constants/colors";
import { capasRopa } from "../logic/jardin";

export const LINEA = "#3e3c3e", CREMA = "#fffaf0";
export const VERDE = "#a5dc8f", AMARILLO = "#ffd166", DURAZNO = "#ffd0b0", ROSA = "#ff8fb3", LILA = "#d9ccfa";
export const TITULO = { fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: C.dark, lineHeight: 1.15 };
export const TARJETA = { background: "#fff", border: `2.6px solid ${LINEA}`, borderRadius: 18, padding: "14px 16px", marginBottom: 12, textAlign: "left" };

export const Btn = ({ claro, className = "", ...p }) => <button type="button" {...p} className={`fer-btn ${claro ? "fer-btn-claro" : ""} ${className}`} />;
export const Enlace = (p) => <button type="button" {...p} className="fer-enlace" />;

export function PandaVestido({ ropa, lado = "a", alto = 200, style }) {
  const accesorios = Object.fromEntries(ropa.map((r) => [r, true]));
  const capa = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <div aria-hidden="true" style={{ position: "relative", width: alto * 0.647, height: alto, margin: "0 auto", flexShrink: 0, ...style }}>
      <img src={`/jardin/panda-${lado}.webp`} alt="" draggable={false} style={capa} />
      {capasRopa(accesorios, lado).map((n) => <img key={n} src={`/jardin/ropa/${n}.webp`} alt="" draggable={false} style={capa} />)}
    </div>
  );
}

// Un rasgo con sus dos polos; un punto por persona
export function Rasgo({ eje, puntos, nota }) {
  return (
    <div style={{ marginBottom: 16, textAlign: "left" }}>
      <div style={{ ...TITULO, display: "flex", justifyContent: "space-between", fontSize: "0.95rem", marginBottom: 8 }}>
        <span>{eje.bajo}</span><span>{eje.alto}</span>
      </div>
      <div style={{ position: "relative", height: 12, borderRadius: 6, background: `${eje.color}59`, margin: "0 11px" }}>
        {puntos.map((p, i) => (
          <div key={p.nombre + i} role="img" aria-label={`${p.nombre}: ${p.valor} de 100 hacia ${eje.alto}`}
            style={{ position: "absolute", left: `${p.valor}%`, top: -5, width: 22, height: 22, marginLeft: -11, boxSizing: "border-box", borderRadius: "50%",
              background: i ? CREMA : eje.color, border: i ? `4.5px solid ${eje.color}` : `2.6px solid ${LINEA}`, zIndex: i ? 1 : 2 }} />
        ))}
      </div>
      {nota && <div style={{ fontSize: "0.86rem", fontWeight: 700, color: C.inkM, lineHeight: 1.45, marginTop: 9 }}>{nota}</div>}
    </div>
  );
}

export const Punto = ({ lleno, children }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, margin: "0 8px" }}>
    <span style={{ width: 14, height: 14, boxSizing: "border-box", borderRadius: "50%", background: lleno ? "#8a68e0" : CREMA, border: `3px solid ${lleno ? LINEA : "#8a68e0"}` }} />{children}
  </span>
);

export const Seccion = ({ titulo, color = "#fff", children }) => (
  <div style={{ ...TARJETA, background: color }}>
    <div style={{ ...TITULO, fontSize: "1.15rem", marginBottom: 3 }}>{titulo}</div>
    <div style={{ fontSize: "0.96rem", fontWeight: 600, lineHeight: 1.45 }}>{children}</div>
  </div>
);
