// La cocina: pared, barra con el panda y mueble con los botones. Mismas props que LessonScreen, más:
// `etiqueta` ("Semilla no.13"), `lleno` (la pieza usa todo el espacio y se desliza sola), `barra` (lo que hay sobre la barra) y `hojita` ("Mi mensaje").
// En pantallas bajitas o con el teclado abierto se esconde la barra, para dejarle espacio a lo que se contesta.
import React, { useEffect, useRef } from "react";
import { T, LESSON_CSS } from "../../ui";
import { usePantallaVisible } from "../../../usePantallaVisible";
import { C } from "./piezas";

const ALTO_MIN = 620; // px visibles para que quepa la barra (una pieza puede pedir más con `altoMin`)
const CSS = `
.mundo-cocina .ml-primario { height: 54px !important; border-radius: 20px !important; background: ${C.rosa} !important; box-shadow: 0 5px 0 #B8456C; font-family: ${T.fontTitle} !important; font-size: 20px !important; }
.mundo-cocina .ml-primario:active:not(:disabled) { transform: translateY(3px) !important; box-shadow: 0 2px 0 #B8456C; }
.mundo-cocina .ml-primario:disabled { opacity: .5 !important; }
.mundo-cocina .ml-retro { background: #FBDDE4 !important; border: none !important; color: ${C.tinta} !important; }
.mc-juego > [aria-live] { scroll-margin-bottom: 215px; } /* que la repisa fija no tape la explicación */
.mundo-cocina textarea::placeholder { color: ${C.tinta2}; opacity: 1; }
.mundo-cocina .ml-saltar { color: ${C.verdeTexto} !important; margin-top: 8px !important; }
.mundo-cocina button:focus-visible { outline: 3px solid ${C.tinta}; outline-offset: 2px; }
@keyframes mcBaja { from { opacity: 0; transform: translateY(-46px); } 70% { transform: translateY(3px); } to { opacity: 1; transform: none; } }
@keyframes mcVapor { 0%, 100% { transform: translateY(1px); opacity: .55; } 50% { transform: translateY(-3px); opacity: 1; } }
@keyframes mcVoltea { from { transform: perspective(700px) rotateY(80deg); } to { transform: none; } }
.mc-panda { right: 4px; } .mc-servida { right: 122px; } .mc-hojita { width: 172px; font-size: 13px; }
@media (max-width: 359px) { .mc-panda { right: -16px; } .mc-servida { right: 102px; } .mc-servida svg { width: 48px; } .mc-hojita { width: 156px; font-size: 12px; } }
.mundo-cocina .mc-vapor { animation: mcVapor 2.4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .mundo-cocina .mc-vapor, .mundo-cocina .mc-quieto { animation: none !important; } }
`;

const Redondo = ({ onClick, ariaLabel, children }) => (
  <button type="button" onClick={onClick} aria-label={ariaLabel} className="ml-press"
    style={{ width: 44, height: 44, flexShrink: 0, borderRadius: "50%", border: "none", background: "#fff", padding: 0, display: "grid", placeItems: "center", cursor: "pointer" }}>
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={children} stroke={C.tinta} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </button>
);

export default function Escenario({ paso, total, nombrePaso = "Paso", onCerrar, onAtras, boton, children, etiqueta, barra = null, hojita = null, lleno = false, panda = true, altoMin = ALTO_MIN }) {
  const scroll = useRef(null);
  const visible = usePantallaVisible();
  const bajita = !!visible.height && visible.height < altoMin;
  useEffect(() => { scroll.current?.scrollTo?.(0, 0); }, [children?.key]);
  // Al abrirse el teclado, el campo donde escribe se queda a la vista
  useEffect(() => {
    const campo = document.activeElement;
    if (/^(INPUT|TEXTAREA)$/.test(campo?.tagName) && scroll.current?.contains(campo)) campo.scrollIntoView({ block: "center" });
  }, [visible.height]);
  return (
    <div className="mochi-lesson mundo-cocina" style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 6000, background: C.pared, fontFamily: T.font, color: C.tinta, display: "flex", justifyContent: "center", overflow: "hidden" }}>
      <style>{LESSON_CSS + CSS}</style>
      <div style={{ width: "100%", maxWidth: 480, height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "calc(var(--margen-arriba, 0px) + 10px) 14px 6px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          {onAtras ? <Redondo onClick={onAtras} ariaLabel="Regresar">M11.5 3L5.5 9l6 6</Redondo> : <span style={{ width: 44 }} />}
          <div style={{ background: "#fff", borderRadius: 22, padding: "5px 16px 6px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15, lineHeight: 1.3 }}>
            {etiqueta}
            {!!paso && !!total && (
              <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={paso} aria-label={`${nombrePaso} ${paso} de ${total}`} style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 2 }}>
                {Array.from({ length: total }, (_, i) => <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: i < paso ? C.rosa : "#E3D9EC" }} />)}
              </div>
            )}
          </div>
          {onCerrar ? <Redondo onClick={onCerrar} ariaLabel="Salir de la semilla (tu avance se guarda)">M4 4l10 10M14 4L4 14</Redondo> : <span style={{ width: 44 }} />}
        </div>

        <div ref={scroll} style={{ flex: 1, minHeight: 0, overflowX: "hidden", ...(lleno ? { overflowY: "hidden" } : { overflowY: "auto", padding: "6px 14px 14px" }) }}>{children}</div>

        {!bajita && (
          <div aria-hidden={hojita ? undefined : true} style={{ position: "relative", flexShrink: 0, height: 112, margin: "0 -50vw", padding: "0 50vw", borderTop: `2px solid #B9AE93`,
            background: `repeating-linear-gradient(90deg, ${C.zocalo} 0 30px, ${C.junta} 30px 32px)` }}>
            <div aria-hidden="true" style={{ position: "relative", height: "100%", overflow: "hidden" }}>
              {panda && <img src="/onboarding/jardin-panda-b.webp" alt="" className="mc-panda" style={{ position: "absolute", width: 116, top: -14 }} />}
            </div>
            {barra && <div aria-hidden="true" style={{ position: "absolute", right: "50vw", bottom: 0 }}><div className="mc-servida" style={{ position: "absolute", bottom: -5, zIndex: 3 }}>{barra}</div></div>}
            {hojita && <div style={{ position: "absolute", left: "calc(50vw + 10px)", bottom: -48, zIndex: 4 }}>{hojita}</div>}
          </div>
        )}
        <div style={{ position: "relative", flexShrink: 0, margin: "0 -50vw", padding: "0 50vw", background: C.mueble }}>
          {!bajita && <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: -4, height: 22, boxSizing: "border-box", background: C.madera, borderTop: `2.5px solid ${C.linea}`, borderBottom: `2.5px solid ${C.linea}`, zIndex: 2 }} />}
          <div style={{ padding: `${bajita ? 10 : hojita ? 56 : 32}px 16px calc(env(safe-area-inset-bottom, 0px) + 16px)` }}>{boton}</div>
        </div>
      </div>
    </div>
  );
}
