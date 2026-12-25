// Edad y aviso de privacidad. Sale antes de crear una cuenta y, una sola vez, a las cuentas que ya existían.
// Las dos casillas empiezan vacías: el permiso para guardar datos sensibles debe ser expreso.
// Donar para investigación va aparte, en "Ayuda a la ciencia".
import React, { useState } from "react";
import { nuevoAcepto } from "./logic/aviso";
import { AVISO } from "./content/aviso";

const ink = "#3f2f63";
const soft = "#5f4d7f";
const lila = "#6f56b8";
const liga = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 44, color: lila, fontWeight: 800, fontSize: "0.95rem", fontFamily: "'Nunito',sans-serif" };

function Casilla({ checked, onChange, children }) {
  return (
    <label style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px", marginBottom: 10, minHeight: 44, cursor: "pointer", background: "#fff", border: "2px solid #cdbdf0", borderRadius: 16 }}>
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)}
        style={{ width: 24, height: 24, flexShrink: 0, margin: 0, accentColor: lila }} />
      <span style={{ fontSize: "0.95rem", color: ink, fontWeight: 800, lineHeight: 1.4 }}>{children}</span>
    </label>
  );
}

// `existente`: la cuenta ya estaba creada, así que "Ahora no" cierra la sesión y se ofrece borrarla
export default function AvisoInicio({ existente = false, onAceptar, onVolver }) {
  const [edad, setEdad] = useState(false);
  const [datos, setDatos] = useState(false);
  const listo = edad && datos;
  return (
    <div role="dialog" aria-modal="true" aria-label={AVISO.titulo} style={{ position: "fixed", inset: 0, zIndex: 7000, background: "#faf7ff", overflowY: "auto", fontFamily: "'Nunito',sans-serif", textAlign: "left" }}>
      <div style={{ maxWidth: 480, margin: "0 auto", boxSizing: "border-box", padding: "calc(var(--margen-arriba, 0px) + 24px) 22px calc(env(safe-area-inset-bottom, 0px) + 18px)" }}>
        <h1 style={{ fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: ink, fontSize: "1.75rem", lineHeight: 1.15, margin: "0 0 12px" }}>{AVISO.titulo}</h1>
        {AVISO.puntos.map(p => (
          <div key={p.titulo} style={{ marginBottom: 12 }}>
            <h2 style={{ fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: ink, fontSize: "1.1rem", lineHeight: 1.25, margin: 0 }}>{p.titulo}</h2>
            <p style={{ fontSize: "0.95rem", fontWeight: 700, color: soft, lineHeight: 1.45, margin: "2px 0 0" }}>{p.texto}</p>
          </div>
        ))}
        <a href={AVISO.enlaceHref} target="_blank" rel="noreferrer" style={{ ...liga, marginBottom: 8 }}>{AVISO.enlace}</a>
        <Casilla checked={edad} onChange={setEdad}>{AVISO.edad}</Casilla>
        <Casilla checked={datos} onChange={setDatos}>{AVISO.acepto}</Casilla>
        <button type="button" disabled={!listo} onClick={() => onAceptar(nuevoAcepto())}
          style={{ width: "100%", minHeight: 56, borderRadius: 20, border: "none", background: lila, color: "#fff", fontFamily: "'Baloo 2',sans-serif", fontSize: 19, fontWeight: 800,
            opacity: listo ? 1 : 0.45, cursor: listo ? "pointer" : "default", margin: "6px 0 4px" }}>
          {AVISO.boton}
        </button>
        <button type="button" onClick={onVolver} style={{ ...liga, display: "flex", width: "100%", background: "none", border: "none", cursor: "pointer" }}>{existente ? AVISO.salir : AVISO.volver}</button>
        {existente && <a href={AVISO.borrarHref} target="_blank" rel="noreferrer" style={{ ...liga, display: "flex", color: soft }}>{AVISO.borrar}</a>}
      </div>
    </div>
  );
}
