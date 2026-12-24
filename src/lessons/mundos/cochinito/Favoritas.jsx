// Las tres cosas que más le llenan. Se comparten cuando los dos terminan.
import React from "react";
import { alternarOpcion, opcionDesactivada } from "../../../logic/leccionFlow";
import { faltan, textoFaltan } from "../../../logic/cochinito";
import { C, Cochinito, LILA, MonedaIcono } from "./dibujos";
import { Cabeza, Tarjeta, enRenglones, texto, titulo } from "./base";

export default function Favoritas({ p, respuestas, setResp }) {
  const v = respuestas[p.campo] || [];
  return (
    <>
      <Cabeza p={p} />
      <div className="mk-sin-linea" style={{ flex: 1, marginTop: -35, paddingTop: 40, background: C.papel }}>
        <div role="group" aria-label={p.titulo} style={{ maxWidth: 480, minHeight: "100%", boxSizing: "border-box", margin: "0 auto", padding: "4px 10px 0", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", alignContent: "space-evenly", rowGap: 8 }}>
          {p.opciones.map(o => {
            const on = v.includes(o.id), no = opcionDesactivada(p, v, o.id);
            return (
              <button key={o.id} type="button" role="checkbox" aria-checked={on} disabled={no} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })} className="ml-press"
                style={{ minWidth: 0, padding: 0, border: "none", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, opacity: no ? 0.5 : 1, cursor: "pointer", textAlign: "center", ...titulo(14), lineHeight: 1.2, color: on ? C.fuerteTexto : C.tinta }}><MonedaIcono icono={o.icono} elegida={on} />{enRenglones(o.label)}</button>
            );
          })}
        </div>
      </div>
    </>
  );
}
// El papel picado queda encima del fondo claro
Favoritas.fondo = "#BFE8E0";
Favoritas.Barra = ({ p, respuestas }) => {
  const n = (respuestas[p.campo] || []).length;
  return (
    <Tarjeta color={LILA} style={{ display: "flex", alignItems: "center", gap: 12, textAlign: "left", padding: "8px 12px" }}>
      <svg viewBox="86 280 226 178" width="104" aria-hidden="true" style={{ flexShrink: 0 }}><Cochinito monedas={n} /></svg>
      <span><span aria-live="polite" style={{ display: "block", ...titulo(18) }}>{n === p.max ? p.listo : textoFaltan(faltan(respuestas[p.campo], p.max))}</span><span style={{ display: "block", marginTop: 2, ...texto(14) }}>{p.secreto}</span></span>
    </Tarjeta>
  );
};
