// Una tabla de la repisa con objetos encima y su nombre escrito en la madera.
// Si un nombre ocupa varios renglones, la tabla crece. `alto`: espacio para los dibujos.
import React from "react";
import { T, titleStyle, LockIcon } from "../../ui";
import { C } from "./piezas";

export const enFilas = (lista, n) => Array.from({ length: Math.ceil(lista.length / n) }, (_, i) => lista.slice(i * n, i * n + n));

export const Encabezado = ({ children, privado, ayuda, size = 28 }) => (
  <>
    <h1 style={{ ...titleStyle, color: C.tinta, fontSize: size }}>{children}</h1>
    {ayuda && <p style={{ margin: "4px 0 6px", textAlign: "center", color: C.tinta, fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>{ayuda}</p>}
    {privado && <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, color: C.tinta2, fontSize: 13.5, fontWeight: 800 }}><LockIcon color={C.tinta2} /> {privado}</div>}
  </>
);

export const Nombre = ({ on, children }) => (
  <span style={{ boxSizing: "border-box", maxWidth: "100%", padding: "0 clamp(5px, 2.4vw, 10px)", borderRadius: 10, background: on ? C.tinta : C.papel, color: on ? "#fff" : C.tinta, fontSize: "clamp(12px, 3.7vw, 14.5px)", fontWeight: 800, lineHeight: "19px", textAlign: "center", overflowWrap: "anywhere", transition: "background 140ms ease-out" }}>{children}</span>
);

export const Tabla = ({ arriba }) => (
  <>
    {[12, 88].map(x => <span key={x} aria-hidden="true" style={{ position: "absolute", left: `${x}%`, bottom: -11, width: 12, height: 14, marginLeft: -6, boxSizing: "border-box", background: C.madera2, border: `2.5px solid ${C.linea}`, borderRadius: "0 0 6px 6px" }} />)}
    <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: arriba, bottom: 0, boxSizing: "border-box", background: C.madera, border: `2.5px solid ${C.linea}`, borderRadius: 9 }} />
  </>
);

const Mas = () => <span style={{ width: 48, height: 46, marginBottom: 3, boxSizing: "border-box", display: "grid", placeItems: "center", background: C.papel, border: `2.5px dashed ${C.linea}`, borderRadius: "8px 8px 16px 16px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 26, lineHeight: 1, color: C.tinta }}>+</span>;

// Selección única: `dibujo(opcion)` va sobre la tabla; la opción que `abreCampo` es un "+" y abre un campo corto.
// Guarda lo mismo que ElegirUna: el id en p.campo y, con "Otro", el texto en p.campoOtro.
export default function Repisas({ p, respuestas, setResp, porFila, alto, dibujo, etiqueta = p.titulo }) {
  const v = respuestas[p.campo];
  const elegida = p.opciones.find(o => o.id === v);
  return (
    <>
      <div role="radiogroup" aria-label={etiqueta} style={{ marginTop: 14 }}>
        {enFilas(p.opciones, porFila).map((fila, n) => (
          <div key={n} style={{ position: "relative", display: "grid", gridTemplateColumns: `repeat(${porFila}, minmax(0, 1fr))`, marginBottom: 12, padding: "0 4px" }}>
            <Tabla arriba={alto} />
            {fila.map(o => {
              const on = v === o.id;
              return (
                <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ [p.campo]: o.id })}
                  style={{ position: "relative", gridColumn: porFila === 2 && fila.length === 1 ? "1 / -1" : undefined, minWidth: 0, padding: 0, border: "none", background: "transparent", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                  <span aria-hidden="true" style={{ height: alto, flexShrink: 0, display: "flex", alignItems: "flex-end", opacity: on ? 0.28 : 1, transition: "opacity 180ms ease-out" }}>{o.abreCampo ? <Mas /> : dibujo(o)}</span>
                  <span style={{ flex: 1, boxSizing: "border-box", minHeight: 28, maxWidth: "100%", padding: "4.5px 3px", display: "flex", alignItems: "center" }}><Nombre on={on}>{o.label}</Nombre></span>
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
