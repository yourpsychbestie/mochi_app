// El marco de la jacaranda: fondo de color por pantalla, botones redondos, bandeja y botón siempre a la vista.
// Mismas props que LessonScreen, más `fondo`, `barra` (la bandeja de papel, arriba del botón) y `ancho` (sin bandeja, el dibujo llega a las orillas).
import React, { useEffect, useRef } from "react";
import { T, LESSON_CSS } from "../../ui";
import { usePantallaVisible } from "../../../usePantallaVisible";
import { C } from "./dibujos";

const CSS = `
.mj-pantalla > div { flex: 1 0 auto; } /* la pantalla llena el espacio hasta la bandeja */
.mundo-jacaranda button { font-family: ${T.fontTitle}; }
.mundo-jacaranda .ml-primario { height: 56px !important; border-radius: 20px !important; background: ${C.fuerte} !important; box-shadow: 0 5px 0 ${C.fuerteSombra}; font-family: ${T.fontTitle} !important; font-size: 21px !important; }
.mundo-jacaranda .ml-primario:active:not(:disabled) { transform: translateY(3px) !important; box-shadow: 0 2px 0 ${C.fuerteSombra}; }
.mundo-jacaranda .ml-primario:disabled { opacity: .5 !important; }
.mundo-jacaranda .ml-saltar { color: ${C.tinta2} !important; margin-top: 8px !important; }
.mundo-jacaranda input::placeholder { color: ${C.tinta2} !important; opacity: .75 !important; }
.mundo-jacaranda button:focus-visible { outline: 3px solid ${C.tinta}; outline-offset: 2px; }
@keyframes mjCuelga { 0% { opacity: 0; transform: translateY(60px) rotate(0); } 45% { opacity: 1; transform: none; } 60% { transform: rotate(9deg); } 78% { transform: rotate(-6deg); } 90% { transform: rotate(3deg); } 100% { transform: none; } }
@keyframes mjFlor { from { transform: scale(0); } 70% { transform: scale(1.3); } to { transform: scale(1); } }
@keyframes mjPop { from { transform: scale(0); } 65% { transform: scale(1.2); } to { transform: scale(1); } }
@keyframes mjCae { 0% { transform: translate(0, -50px) rotate(0); opacity: 0; } 20%, 75% { opacity: 1; } 100% { transform: translate(26px, 130px) rotate(200deg); opacity: 0; } }
@keyframes mjSuelta { from { transform: scaleX(.35); } to { transform: none; } }
@keyframes mjEmbona { from { transform: translateY(-14px); } 60% { transform: translateY(3px); } to { transform: none; } }
.mj-liston { transform-origin: 50% 0; animation: mjCuelga .75s ease-out; }
.mj-flor { animation: mjFlor .4s ease-out backwards; }
.mj-pop { animation: mjPop .3s ease-out; }
.mj-cae { animation: mjCae 7s linear infinite; }
.mj-suelta { transform-origin: 0 50%; animation: mjSuelta .35s ease-out; }
.mj-embona { animation: mjEmbona .35s ease-out; }
@media (max-height: 700px) { .mj-pasto { min-height: 14px !important; } .mj-pasto > * { display: none !important; } } /* en pantallas bajitas, primero las piezas y sus opciones */
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda .mj-cae { animation: none !important; } }
`;

const Redondo = ({ onClick, ariaLabel, children }) => (
  <button type="button" onClick={onClick} aria-label={ariaLabel} className="ml-press"
    style={{ width: 44, height: 44, flexShrink: 0, borderRadius: "50%", border: "none", background: "#fff", padding: 0, display: "grid", placeItems: "center", cursor: "pointer" }}>
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={children} stroke={C.tinta} strokeWidth="3.6" fill="none" strokeLinejoin="miter" /></svg>
  </button>
);

export default function Escenario({ onCerrar, onAtras, boton, children, etiqueta, barra = null, ancho = false, fondo = C.cielo }) {
  const scroll = useRef(null);
  const visible = usePantallaVisible();
  useEffect(() => { scroll.current?.scrollTo?.(0, 0); }, [children?.key]);
  // Al abrirse el teclado, el campo donde escribe se queda a la vista
  useEffect(() => {
    const campo = document.activeElement;
    if (/^(INPUT|TEXTAREA)$/.test(campo?.tagName) && scroll.current?.contains(campo)) campo.scrollIntoView({ block: "center" });
  }, [visible.height]);
  const columna = { width: "100%", maxWidth: 480, margin: "0 auto", boxSizing: "border-box" };
  return (
    <div className="mochi-lesson mundo-jacaranda" style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 6000, background: fondo, transition: "background .3s", fontFamily: T.font, color: C.tinta, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <style>{LESSON_CSS + CSS}</style>
      <div style={{ ...columna, flexShrink: 0, padding: "calc(var(--margen-arriba, 0px) + 10px) 16px 8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {onAtras ? <Redondo onClick={onAtras} ariaLabel="Regresar">M12 2.5L5.5 9l6.5 6.5</Redondo> : <span style={{ width: 44 }} />}
        {etiqueta && <span style={{ background: "#fff", borderRadius: 22, padding: "7px clamp(9px, 4.4vw, 18px)", whiteSpace: "nowrap", fontFamily: T.fontTitle, fontWeight: 800, fontSize: "clamp(13px, 4.15vw, 15.5px)", lineHeight: 1.4 }}>{etiqueta}</span>}
        {onCerrar ? <Redondo onClick={onCerrar} ariaLabel="Salir de la semilla (tu avance se guarda)">M3 3l12 12M15 3L3 15</Redondo> : <span style={{ width: 44 }} />}
      </div>
      <div ref={scroll} style={{ flex: 1, minHeight: 0, overflowX: "hidden", overflowY: "auto" }}>
        <div style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
          <div className="mj-pantalla" style={{ ...columna, maxWidth: barra || ancho ? "none" : 480, flex: 1, display: "flex", flexDirection: "column" }}>{children}</div>
          {barra && <div style={{ flexShrink: 0, background: C.papel, borderTop: `2.4px solid ${C.linea}` }}><div style={{ ...columna, padding: "14px 16px 4px" }}>{barra}</div></div>}
        </div>
      </div>
      <div style={{ flexShrink: 0, background: barra ? C.papel : "transparent" }}>
        <div style={{ ...columna, padding: "10px 16px calc(env(safe-area-inset-bottom, 0px) + 20px)" }}>{boton}</div>
      </div>
    </div>
  );
}
