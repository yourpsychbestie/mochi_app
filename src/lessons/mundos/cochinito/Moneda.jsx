// Su moneda de cada día: qué va a hacer y en qué momento. La tarjeta enseña cómo queda el plan.
import React from "react";
import { T } from "../../ui";
import { fraseDelPlan, planElegido } from "../../../logic/cochinito";
import { C, MonedaUI, ORO } from "./dibujos";
import { Boton, Cabeza, Dos, Tarjeta, enRenglones, texto, titulo } from "./base";

export default function Moneda({ p, respuestas, setResp }) {
  const propia = respuestas.accion === "propia";
  return (
    <>
      <Cabeza p={p} />
      <div className="mk-sin-linea" style={{ flex: 1, marginTop: -35, paddingTop: 46, background: C.papel }}>
        <div style={{ maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "0 16px" }}>
          <h2 id="mk-accion" style={{ margin: "0 0 8px", ...titulo(18) }}>{p.accionTitulo}</h2>
          <div role="radiogroup" aria-labelledby="mk-accion">
            <Dos>{p.acciones.map(a => { const on = respuestas.accion === a.id; return <Boton key={a.id} radio on={on} colorOn={ORO} onClick={() => setResp({ accion: a.id })} style={{ minHeight: 54, fontSize: 15 }}><MonedaUI size={29} vacia={!on} />{enRenglones(a.corto)}</Boton>; })}</Dos>
            {propia ? (
              <input autoFocus value={respuestas.idea || ""} maxLength={p.propia.max} placeholder={p.propia.placeholder} aria-label={p.propia.label} enterKeyHint="done"
                onChange={e => setResp({ idea: e.target.value })} onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); }}
                style={{ width: "100%", boxSizing: "border-box", minHeight: 46, marginTop: 9, padding: "0 16px", borderRadius: 22, border: `3px solid ${C.fuerte}`, background: "#fff", color: C.tinta, fontFamily: T.font, fontSize: 16, fontWeight: 700, outline: "none" }} />
            ) : <Boton radio on={false} onClick={() => setResp({ accion: "propia" })} style={{ width: "100%", minHeight: 44, marginTop: 9, justifyContent: "center", borderRadius: 22, borderColor: "#B9A0E6", color: C.tinta2, fontSize: 15 }}>{p.propia.label}</Boton>}
          </div>
          <h2 id="mk-momento" style={{ margin: "14px 0 0", ...titulo(18) }}>{p.momentoTitulo}</h2>
          <p style={{ margin: "1px 0 8px", ...texto(14), color: C.tinta2, textWrap: "wrap" }}>{p.momentoTexto}</p>
          <Dos role="radiogroup" aria-labelledby="mk-momento">
            {p.momentos.map(m => <Boton key={m.id} radio on={respuestas.momento === m.id} colorOn="#B9A0E6" onClick={() => setResp({ momento: m.id })} style={{ minHeight: 46, padding: "4px 6px", justifyContent: "center", textAlign: "center", borderRadius: 23, fontSize: 15 }}>{m.label}</Boton>)}
          </Dos>
        </div>
      </div>
    </>
  );
}
Moneda.fondo = "#BFE8E0";
Moneda.Barra = ({ p, respuestas }) => {
  const frase = fraseDelPlan(planElegido(p, respuestas));
  return (
    <Tarjeta color="#D5EFE9">
      <div style={{ ...titulo(16), color: C.tinta2 }}>{p.planTitulo}</div>
      <div aria-live="polite" style={{ margin: "4px 0", minHeight: 45, display: "grid", placeItems: "center", overflowWrap: "anywhere", ...titulo(frase ? 18 : 16) }}>{frase ? enRenglones(frase.join("\n")) : p.planVacio}</div>
      <div style={{ ...texto(14), color: C.tinta2 }}>{p.privado}</div>
    </Tarjeta>
  );
};
