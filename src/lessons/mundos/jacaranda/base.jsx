// Piezas de interfaz que comparten las pantallas de la jacaranda.
import React, { useState } from "react";
import { T, titleStyle } from "../../ui";
import { conNombre } from "../../componentes/base";
import { textoListo } from "../../../logic/leccionFlow";
import { C } from "./dibujos";

export const Encabezado = ({ titulo, children }) => (
  <div style={{ padding: "4px 18px 0", flexShrink: 0 }}>
    <h1 style={{ ...titleStyle, color: C.tinta, fontSize: "clamp(23px, 7.2vw, 29px)", lineHeight: 1.15, overflowWrap: "anywhere" }}>{titulo}</h1>
    {children && <p style={{ margin: "4px 0 0", textAlign: "center", color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{children}</p>}
  </div>
);
export const TituloBandeja = ({ children, ...x }) => <div {...x} style={{ textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.25, color: C.tinta, marginBottom: 10 }}>{children}</div>;
export const Nota = ({ children }) => <p style={{ margin: "12px 0 0", textAlign: "center", color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{children}</p>;
export const Fila = ({ children, ...x }) => <div {...x} style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>{children}</div>;

// Ficha con contorno. `elegida` pinta el fondo de `color` y engrosa la orilla rosa
export function Ficha({ children, color = C.blanco, elegida, orilla, onClick, ancha, ...x }) {
  const Caja = onClick ? "button" : "span";
  return (
    <Caja {...(onClick ? { type: "button", onClick } : {})} {...x} className={onClick ? "ml-press" : undefined}
      style={{ flex: ancha ? "1 1 100%" : "1 1 auto", minWidth: 88, minHeight: 45, boxSizing: "border-box", padding: "6px 10px", display: "grid", placeItems: "center", textAlign: "center", borderRadius: 14, border: orilla ? `3.5px solid ${C.fuerte}` : `2.4px solid ${C.linea}`,
        background: color, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.15, cursor: onClick ? "pointer" : undefined, opacity: x.disabled ? 0.45 : 1 }}>{children}</Caja>
  );
}

// "+ Escribir…": al tocarlo se vuelve un campo corto con su botón
export function EscribirPropio({ label, placeholder, agregar, max, onAgregar, disabled }) {
  const [abierto, setAbierto] = useState(false);
  const [texto, setTexto] = useState("");
  const listo = textoListo(texto);
  const guardar = () => { if (!listo) return; onAgregar(texto); setTexto(""); setAbierto(false); };
  if (!abierto) return <Ficha onClick={() => setAbierto(true)} disabled={disabled}>{label}</Ficha>;
  return (
    <div style={{ flex: "1 1 100%", display: "flex", gap: 8 }}>
      <input autoFocus value={texto} maxLength={max} placeholder={placeholder} aria-label={label.replace("+ ", "")} enterKeyHint="done" onChange={e => setTexto(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); guardar(); } }}
        style={{ flex: 1, minWidth: 0, boxSizing: "border-box", minHeight: 48, padding: "0 14px", borderRadius: 14, border: `2.4px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.font, fontSize: 16, fontWeight: 700, outline: "none" }} />
      <button type="button" onClick={guardar} disabled={!listo} className="ml-press" style={{ minWidth: 82, borderRadius: 14, border: `2.4px solid ${C.linea}`, background: C.rosa, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, opacity: listo ? 1 : 0.5, cursor: "pointer" }}>{agregar}</button>
    </div>
  );
}

// Globo de texto con la punta hacia el panda
export function Globo({ lado = "izq", color = "#fff", orilla, children }) {
  const izq = lado === "izq";
  return (
    <span style={{ position: "relative", display: "grid", placeItems: "center", minHeight: 96, boxSizing: "border-box", padding: "12px 16px", borderRadius: 18, border: orilla ? `4px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, background: color, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: "clamp(16px, 4.9vw, 19.5px)", lineHeight: 1.35, textAlign: "center" }}>
      <svg viewBox="0 0 16 24" width="16" height="24" aria-hidden="true" style={{ position: "absolute", top: "50%", marginTop: -12, [izq ? "left" : "right"]: -15, transform: izq ? undefined : "scaleX(-1)" }}>
        <path d="M16 1L1.5 12L16 23" fill={color} stroke={orilla ? C.fuerte : C.linea} strokeWidth={orilla ? 3.4 : 2.4} strokeLinejoin="round" />
      </svg>
      {children}
    </span>
  );
}

// Portadas de las Semillas no.1 a no.4: para qué sirve, los pasos en frases completas y cuánto dura / quién lo ve
export const Resumen = ({ p, pareja, colores }) => (
  <>
    {p.ayuda && <p style={{ margin: "0 0 10px", textAlign: "center", color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.35 }}>{conNombre(p.ayuda, pareja)}</p>}
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 7 }}>
      {p.pasos.map((x, i) => (
        <li key={x} style={{ display: "flex", alignItems: "center", gap: 10, color: C.tinta, fontSize: 15.5, fontWeight: 700, lineHeight: 1.25 }}>
          <span style={{ width: 28, height: 28, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: 9, border: `2.2px solid ${C.linea}`, background: colores[i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15 }}>{i + 1}</span>{conNombre(x, pareja)}
        </li>
      ))}
    </ol>
    <Nota>{conNombre(p.duracion, pareja)}</Nota>
  </>
);
