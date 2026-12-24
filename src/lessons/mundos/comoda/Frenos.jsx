// Cada freno es un cajón cerrado; al abrirlo hay un consejo corto adentro.
import React from "react";
import { T } from "../../ui";
import { Palomita } from "../jacaranda/dibujos";
import { Encabezado, Globo } from "../jacaranda/base";
import Ayuda from "./Ayuda";
import { C, ICONO, PANDA } from "./dibujos";

export default function Frenos({ p, respuestas, setResp }) {
  const abiertos = respuestas[p.campo] || [];
  const tocar = o => (abiertos.includes(o.id) ? setResp({ [p.campo]: abiertos.filter(x => x !== o.id) })
    // "No tengo dinero" deja puesto "Sin gastar"; en el siguiente paso se puede cambiar
    : setResp({ [p.campo]: [...abiertos, o.id], ...(o.presupuesto && !respuestas.presupuesto ? { presupuesto: o.presupuesto } : {}) }));
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Ayuda style={{ margin: "10px 24px 0" }}>{p.ayuda}</Ayuda>
      <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 11 }}>
        {p.opciones.map(o => {
          const on = abiertos.includes(o.id);
          return (
            <button key={o.id} type="button" aria-expanded={on} onClick={() => tocar(o)} className="ml-press"
              style={{ width: "100%", boxSizing: "border-box", minHeight: 54, padding: on ? "9px 12px 12px" : "6px 14px", borderRadius: 16, border: on ? `3.8px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, background: on ? C.amarillo : "#fff", color: C.tinta, cursor: "pointer", textAlign: "left" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.2 }}>
                <svg viewBox="0 0 48 42" width="44" aria-hidden="true" style={{ flexShrink: 0 }}>{ICONO[o.id]}</svg><span style={{ flex: 1 }}>{o.label}</span>
                {on ? <Palomita size={30} /> : <span aria-hidden="true" style={{ width: 14, height: 14, boxSizing: "border-box", borderRadius: "50%", border: `2px solid ${C.linea}`, background: C.fuerte, boxShadow: "inset 0 0 0 1.4px #fff" }} />}
              </span>
              {on && <span style={{ display: "block", marginTop: 9, padding: "12px 10px", borderRadius: 13, background: C.papel, fontFamily: T.font, fontSize: 15.5, fontWeight: 700, lineHeight: 1.35, textAlign: "center", color: C.tinta2, animation: `mlIn ${T.anim}` }}>{o.tip}</span>}
            </button>
          );
        })}
      </div>
      <div className="mc-adorno" style={{ flex: 1, padding: "16px 20px 0", display: "flex", alignItems: "center", gap: 28 }}>
        <img src={PANDA.a} alt="" style={{ width: "clamp(58px, 18vw, 72px)" }} />
        <span style={{ flex: 1 }}><Globo>{p.panda}</Globo></span>
      </div>
    </>
  );
}
Frenos.fondo = "#ECE3FB";
