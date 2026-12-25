// La misión: notas pegadas en el refri (rosa, como el de la casita) y "¿Cuándo?" abajo. Guarda lo mismo que ElegirPlan.
import React from "react";
import { T, Chip } from "../../ui";
import { Encabezado } from "./Repisa";
import { C, Iman } from "./piezas";

const PAPELES = ["#FBE9A6", "#D5C7E8", "#CFE3C8"];

// Un papelito pegado en el refri
export const nota = i => ({ position: "relative", padding: "15px 14px 10px", textAlign: "left", background: PAPELES[i % PAPELES.length], color: C.tinta,
  border: `2.5px solid ${C.linea}`, borderRadius: 6, transform: `rotate(${[-1, 0.8, -0.6][i % 3]}deg)` });

export const Puerta = ({ children }) => (
  <div style={{ position: "relative", marginTop: 10, padding: "18px 14px 16px 34px", background: "#F7C6CC", border: `2.5px solid ${C.linea}`, borderRadius: 26 }}>
    <span aria-hidden="true" style={{ position: "absolute", left: 11, top: 26, width: 13, height: 62, boxSizing: "border-box", background: C.papel, border: `2.5px solid ${C.linea}`, borderRadius: 7 }} />
    {children}
  </div>
);

export default function Refri({ p, opciones, eleccion, setEleccion }) {
  const set = patch => setEleccion({ ...eleccion, ...patch });
  return (
    <>
      <Encabezado ayuda={p.ayuda}>{p.titulo}</Encabezado>
      <Puerta>
        <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {opciones.map((o, i) => {
            const on = eleccion[p.campo] === o.id;
            return (
              <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => set({ [p.campo]: o.id })}
                style={{ ...nota(i), width: "100%", minHeight: 58, ...(on ? { background: C.tinta, color: "#fff" } : {}), fontFamily: T.font, cursor: "pointer", transition: "background 140ms ease-out" }}>
                <span aria-hidden="true" style={{ position: "absolute", top: -11, left: "50%", marginLeft: -11 }}><Iman /></span>
                <span style={{ display: "block", fontSize: 16, fontWeight: 800, lineHeight: 1.3 }}>{o.label}</span>
                {o.detalle && <span style={{ marginTop: 3, fontSize: 13.5, fontWeight: 700, lineHeight: 1.35, overflowWrap: "anywhere", overflow: "hidden", display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 4 }}>{o.detalle}</span>}
              </button>
            );
          })}
        </div>
        {(p.grupos || []).map(g => (
          <div key={g.campo} style={{ marginTop: 14 }}>
            <div style={{ fontFamily: T.fontTitle, fontSize: 18, fontWeight: 800 }}>{g.titulo}</div>
            <div role="radiogroup" aria-label={g.titulo} style={{ display: "flex", gap: 6, marginTop: 4 }}>
              {g.opciones.map(o => <Chip key={o.id} label={o.label} role="radio" estirar="texto" selected={eleccion[g.campo] === o.id} onClick={() => set({ [g.campo]: o.id })} />)}
            </div>
          </div>
        ))}
      </Puerta>
    </>
  );
}
Refri.altoMin = 780;
