// "Cómo me siento": cada opción es una taza de la repisa. La elegida se sirve en la barra.
// Guarda lo mismo que ElegirUna: el id en p.campo y, con "Otro", el texto en p.campoOtro.
import React from "react";
import { T, titleStyle, LockIcon } from "../../ui";
import { C, ORDEN_TAZAS, Taza } from "./piezas";

const colorDe = (p, id) => {
  const i = p.opciones.findIndex(o => o.id === id);
  return i < 0 ? null : p.opciones[i].abreCampo ? "papel" : ORDEN_TAZAS[i % ORDEN_TAZAS.length];
};
const deTres = lista => Array.from({ length: Math.ceil(lista.length / 3) }, (_, i) => lista.slice(i * 3, i * 3 + 3));

export default function Tazas({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  const elegida = p.opciones.find(o => o.id === v);
  return (
    <>
      <h1 style={{ ...titleStyle, color: C.tinta, fontSize: 28 }}>{p.titulo}</h1>
      {p.privado && <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, color: C.tinta2, fontSize: 13.5, fontWeight: 800 }}><LockIcon color={C.tinta2} /> {p.privado}</div>}
      <div role="radiogroup" aria-label={p.titulo} style={{ marginTop: 14 }}>
        {deTres(p.opciones).map((fila, n) => (
          <div key={n} style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", marginBottom: 12, padding: "0 4px" }}>
            {[12, 88].map(x => <span key={x} aria-hidden="true" style={{ position: "absolute", left: `${x}%`, bottom: -11, width: 12, height: 14, marginLeft: -6, boxSizing: "border-box", background: C.madera2, border: `2.5px solid ${C.linea}`, borderRadius: "0 0 6px 6px" }} />)}
            <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 28, boxSizing: "border-box", background: C.madera, border: `2.5px solid ${C.linea}`, borderRadius: 9 }} />
            {fila.map(o => {
              const on = v === o.id;
              return (
                <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ [p.campo]: o.id })}
                  style={{ position: "relative", minWidth: 0, height: 84, padding: 0, border: "none", background: "transparent", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", cursor: "pointer" }}>
                  <span aria-hidden="true" style={{ height: 55, marginBottom: 1, display: "flex", alignItems: "flex-end", opacity: on ? 0.28 : 1, transition: "opacity 180ms ease-out", transform: o.abreCampo ? undefined : "translateX(5px)" }}>
                    {o.abreCampo
                      ? <span style={{ width: 48, height: 46, marginBottom: 3, boxSizing: "border-box", display: "grid", placeItems: "center", background: C.papel, border: `2.5px dashed ${C.linea}`, borderRadius: "8px 8px 16px 16px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 26, lineHeight: 1, color: C.tinta }}>+</span>
                      : <Taza color={colorDe(p, o.id)} />}
                  </span>
                  <span style={{ height: 28, display: "flex", alignItems: "center" }}>
                    <span style={{ padding: "0 clamp(5px, 2.4vw, 10px)", borderRadius: 99, background: on ? C.tinta : C.papel, color: on ? "#fff" : C.tinta, fontSize: "clamp(12px, 3.7vw, 14.5px)", fontWeight: 800, lineHeight: "19px", whiteSpace: "nowrap", transition: "background 140ms ease-out" }}>{o.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {elegida?.abreCampo && (
        <input autoFocus value={respuestas[p.campoOtro] || ""} onChange={e => setResp({ [p.campoOtro]: e.target.value })} aria-label={elegida.label} maxLength={p.maxOtro}
          style={{ width: "100%", boxSizing: "border-box", marginTop: 8, minHeight: 50, padding: "0 16px", borderRadius: 16, border: `2.5px solid ${C.linea}`, background: C.papel, color: C.tinta, fontSize: 16, fontWeight: 700, fontFamily: T.font, outline: "none" }} />
      )}
    </>
  );
}

// Lo que se ve sobre la barra: la taza elegida, ya servida
Tazas.Barra = ({ p, respuestas }) => {
  const color = colorDe(p, respuestas[p.campo]);
  return color ? <div key={respuestas[p.campo]} className="mc-quieto" style={{ animation: "mcBaja 340ms ease-out" }}><Taza color={color} llena /></div> : null;
};
