// Un gesto y un momento; la bandeja enseña cómo quedará en su rutina.
import React from "react";
import { T } from "../../ui";
import { etiquetaGesto, gestoElegido, momentoDe } from "../../../logic/cielo";
import { Palomita } from "../jacaranda/dibujos";
import { Encabezado, TituloBandeja } from "../jacaranda/base";
import { subtituloGesto } from "../../semilla9.config";
import { C, Cuadrito, MORADO } from "./dibujos";
import { Renglon, TarjetaRutina, Texto } from "./base";

export default function Gesto({ p, respuestas, setResp }) {
  const momento = momentoDe(respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{subtituloGesto(respuestas)}</Encabezado>
      <div style={{ flex: 1, width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "16px 18px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {p.gestos.map(g => { const on = respuestas.miGesto === g.id; return <Renglon key={g.id} izquierda on={on} color={on ? "#FDE0E9" : "#fff"} onClick={() => setResp({ miGesto: g.id })}><Cuadrito id={g.dibujo} />{etiquetaGesto(g, momento)}</Renglon>; })}
        </div>
        <h2 id="mz-momento" style={{ margin: "16px 0 10px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.25 }}>{p.momentosTitulo}</h2>
        <div role="radiogroup" aria-labelledby="mz-momento" style={{ display: "flex", gap: 8 }}>
          {p.momentos.map(m => {
            const on = momento === m.id;
            return (
              <button key={m.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ momento: m.id })} className="ml-press"
                style={{ position: "relative", flex: "1 1 0", minWidth: 0, minHeight: 46, boxSizing: "border-box", padding: "4px 2px", borderRadius: 14, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: on ? MORADO : "#fff", color: on ? "#fff" : C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: "clamp(12.5px, 3.6vw, 14.5px)", lineHeight: 1.1, cursor: "pointer" }}>
                {m.label}{on && <Palomita size={22} style={{ position: "absolute", top: -11, right: -6 }} />}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
Gesto.fondo = "#D6ECD0";
Gesto.Barra = ({ p, respuestas, config }) => {
  const { gesto, momento } = gestoElegido(p, respuestas);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <TarjetaRutina texto={gesto?.label || p.vacio} detalle={[momento?.label, p.dias].filter(Boolean).join(" · ")} etiqueta={config.portada.etiqueta} />
      <Texto style={{ marginTop: 11 }}>{p.nota}</Texto>
    </>
  );
};
