// Check-in en tarjeta (sin notificaciones): el reto con dos botones, "lo hice" / "no pude".
// Reutilizable por cualquier semilla cuyo reto viva en la rutina personal.
import React from "react";
import { T, LESSON_CSS } from "./ui";

export default function CheckinCard({ titulo, texto, detalles = [], si, no, onSi, onNo }) {
  const linea = detalles.filter(Boolean).join(" · ");
  const boton = (label, onClick, lleno) => (
    <button type="button" className="ml-press" onClick={onClick} aria-label={`${label}: ${texto}`}
      style={{ flex: 1, minHeight: 44, borderRadius: 999, border: `1.5px solid ${T.pink}`, background: lleno ? T.pink : T.white,
        color: lleno ? T.white : T.text, fontFamily: T.font, fontSize: 15, fontWeight: 800, cursor: "pointer",
        transition: `transform ${T.anim}` }}>
      {label}
    </button>
  );
  return (
    <div className="mochi-lesson" role="group" aria-label={titulo || texto}
      style={{ background: "#FDEFF3", border: `1.5px solid ${T.pink}`, borderRadius: 20, padding: "14px 16px", fontFamily: T.font, animation: `mlIn ${T.anim}` }}>
      <style>{LESSON_CSS}</style>
      {titulo && <div style={{ color: T.pink, fontSize: 12.5, fontWeight: 800 }}>{titulo}</div>}
      <div style={{ color: T.text, fontSize: 17, fontWeight: 800, marginTop: 2, lineHeight: 1.3 }}>{texto}</div>
      {linea && <div style={{ color: T.text2, fontSize: 12.5, fontWeight: 600, marginTop: 4 }}>{linea}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        {boton(si, onSi, true)}
        {boton(no, onNo, false)}
      </div>
    </div>
  );
}
