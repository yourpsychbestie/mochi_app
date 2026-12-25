// Apoyo y teléfonos, en Ajustes. No guarda ni manda nada: abrirla no deja rastro en la cuenta ni en el jardín.
import React, { useEffect } from "react";
import { AYUDA } from "../content/ayuda";

const ink = "#3f2f63";
const soft = "#5f4d7f";
const titulo = { fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: ink };
const parrafo = { fontSize: "0.95rem", fontWeight: 700, color: soft, lineHeight: 1.45, margin: 0 };

// `onCerrar` lleva al Jardín, no a Ajustes: así se puede quitar rápido de la vista
export default function Ayuda({ onCerrar }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main style={{ background: "#faf7ff", minHeight: "100vh", paddingBottom: 100, fontFamily: "'Nunito',sans-serif" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 2, background: "#faf7ff", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "calc(var(--margen-arriba, 0px) + 14px) 18px 10px" }}>
        <h1 style={{ ...titulo, fontSize: "1.5rem", lineHeight: 1.15, margin: 0 }}>{AYUDA.titulo}</h1>
        <button type="button" onClick={onCerrar} style={{ ...titulo, flexShrink: 0, minHeight: 44, padding: "0 18px", border: "none", borderRadius: 16, background: "#e4daf7", fontSize: "1rem", cursor: "pointer" }}>{AYUDA.cerrar}</button>
      </div>
      <div style={{ padding: "6px 18px 0" }}>
        <p style={{ ...parrafo, fontSize: "1.05rem", color: ink, marginBottom: 10 }}>{AYUDA.intro}</p>
        <p style={{ ...parrafo, marginBottom: 16 }}>{AYUDA.privado}</p>
        {AYUDA.lineas.map(l => (
          <div key={l.id} style={{ display: "flex", alignItems: "center", gap: 12, background: "#fff", border: "2px solid #cdbdf0", borderRadius: 18, padding: "12px 14px", marginBottom: 10 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h2 style={{ ...titulo, fontSize: "1.05rem", lineHeight: 1.2, margin: 0 }}>{l.nombre}</h2>
              <div style={{ ...titulo, fontSize: "1.2rem", lineHeight: 1.3 }}>{l.numero}</div>
              <p style={{ ...parrafo, fontSize: "0.88rem" }}>{l.para}</p>
            </div>
            <a href={`tel:${l.tel}`} aria-label={`${AYUDA.llamar} a ${l.nombre}, ${l.numero}`} style={{ ...titulo, flexShrink: 0, minHeight: 44, display: "inline-flex", alignItems: "center", padding: "0 16px", borderRadius: 16, background: "#6f56b8", color: "#fff", textDecoration: "none", fontSize: "1rem" }}>{AYUDA.llamar}</a>
          </div>
        ))}
        <p style={{ ...parrafo, fontSize: "0.88rem", marginTop: 14 }}>{AYUDA.pie}</p>
      </div>
    </main>
  );
}
