// Check-in en tarjeta (sin notificaciones): el reto con dos botones, "lo hice" / "no pude".
// Reutilizable por cualquier semilla cuyo reto viva en la rutina personal.
// Si la semilla trae `noPude`, al tocar "No pude" la tarjeta muestra ese mensaje amable
// unos segundos y luego guarda el estado (la tarjeta sale de la rutina al guardarse).
// Con `reprogramar` ({ titulo, opciones }), debajo del mensaje se puede elegir otra fecha: onReprogramar(cuando).
// En ese caso el mensaje se queda hasta que elija o salga de la pantalla (entonces se guarda "no pude").
import React, { useEffect, useRef, useState } from "react";
import { T, LESSON_CSS, Chip } from "./ui";
import { textoListo } from "../logic/leccionFlow";

const PAUSA_NO_PUDE_MS = 3500;

export default function CheckinCard({ titulo, texto, detalles = [], si, no, noPude, reprogramar, onSi, onNo, onReprogramar }) {
  const linea = detalles.filter(Boolean).join(" · ");
  const [mensaje, setMensaje] = useState(null);
  const pendiente = useRef(null);
  const alSalir = useRef(onNo);
  alSalir.current = onNo;

  // Si la tarjeta se desmonta durante la pausa, el "no pude" se guarda igual
  useEffect(() => () => {
    if (pendiente.current) { clearTimeout(pendiente.current); pendiente.current = null; alSalir.current?.(); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const tocarNo = () => {
    if (!textoListo(noPude)) { onNo?.(); return; }
    setMensaje(noPude);
    if (reprogramar) { pendiente.current = true; return; }
    pendiente.current = setTimeout(() => { pendiente.current = null; onNo?.(); }, PAUSA_NO_PUDE_MS);
  };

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
      {mensaje ? (
        <>
          <p aria-live="polite" style={{ color: T.text, fontSize: 15, fontWeight: 600, lineHeight: 1.45, margin: "12px 0 0", animation: `mlIn ${T.anim}` }}>
            {mensaje}
          </p>
          {reprogramar && (
            <>
              <div style={{ color: T.text, fontSize: 15, fontWeight: 800, marginTop: 12 }}>{reprogramar.titulo}</div>
              <div role="group" aria-label={reprogramar.titulo} style={{ display: "flex", gap: 8, marginTop: 8 }}>
                {reprogramar.opciones.map(o => (
                  <Chip key={o.id} label={o.label} estirar selected={false} onClick={() => { pendiente.current = null; setMensaje(null); onReprogramar?.(o.id); }} />
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          {boton(si, onSi, true)}
          {boton(no, tocarNo, false)}
        </div>
      )}
    </div>
  );
}
