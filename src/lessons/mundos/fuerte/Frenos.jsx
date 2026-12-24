// Toca lo que les estorba y abajo embonan las dos piezas de su plan: "Si pasa…" y "entonces…".
import React, { useEffect, useRef } from "react";
import { T } from "../../ui";
import { planRescate } from "../../../logic/fuerte";
import { Palomita } from "../jacaranda/dibujos";
import { EscribirPropio, Encabezado, Nota, TituloBandeja } from "../jacaranda/base";
import { C, Icono } from "./dibujos";

const FONDO = [C.amarillo, C.azul, C.verde, C.durazno, C.rosa, C.lila];

export default function Frenos({ p, respuestas, setResp }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div role="radiogroup" aria-label={p.titulo} style={{ width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "16px 18px 18px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {p.opciones.map((o, i) => {
          const on = respuestas.freno === o.id;
          return (
            <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ freno: o.id })} className="ml-press"
              style={{ position: "relative", boxSizing: "border-box", height: 84, padding: "4px 6px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, borderRadius: 18, border: on ? `4px solid ${C.fuerte}` : `2.3px solid ${C.linea}`, background: FONDO[i], color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16.5, lineHeight: 1.2, cursor: "pointer" }}>
              <Icono id={o.id} />{o.label}
              {on && <Palomita size={28} style={{ position: "absolute", top: -11, right: -8 }} />}
            </button>
          );
        })}
      </div>
    </>
  );
}
Frenos.fondo = "#D3F0E4";
const pieza = { position: "relative", boxSizing: "border-box", border: `2.3px solid ${C.linea}`, borderRadius: 14, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17, lineHeight: 1.25, textAlign: "center", display: "grid", placeItems: "center", overflowWrap: "anywhere" };
Frenos.Barra = ({ p, respuestas, setResp }) => {
  const plan = planRescate(p, respuestas);
  const caja = useRef(null);
  const antes = useRef(respuestas.freno);
  // En pantallas bajitas el plan queda abajo: se acerca solo al elegir
  useEffect(() => { if (plan && antes.current !== respuestas.freno) caja.current?.scrollIntoView?.({ block: "end", behavior: "smooth" }); antes.current = respuestas.freno; }, [respuestas.freno]);
  return (
    <div ref={caja}>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <div aria-live="polite" style={{ minHeight: 122, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        {plan ? (
          <div key={plan.si}>
            <div className="mf-pieza" style={{ ...pieza, zIndex: 1, minHeight: 58, padding: "8px 14px", background: C.azul }}>
              {plan.si}
              <svg viewBox="0 0 46 17" width="46" height="17" aria-hidden="true" style={{ position: "absolute", left: "50%", marginLeft: -23, bottom: -16 }}><path d="M0 1C8 1 5 15 23 15S38 1 46 1" fill={C.azul} stroke={C.linea} strokeWidth="2.3" /><path d="M1 0H45V1H1Z" fill={C.azul} /></svg>
            </div>
            <div style={{ ...pieza, minHeight: 70, marginTop: -2, padding: "17px 14px 8px", background: C.amarillo }}>{plan.entonces}</div>
          </div>
        ) : <Nota>{p.vacio}</Nota>}
      </div>
      {plan && <Nota>{p.nota}</Nota>}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}><div style={{ flex: "0 1 320px", display: "flex" }}>
        <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={32} onAgregar={t => setResp({ freno: "otro", frenoOtro: t.trim() })} />
      </div></div>
    </div>
  );
};
