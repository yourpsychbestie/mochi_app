// Cómo suena escuchar y cómo suena ayudar.
import React from "react";
import { T } from "../../ui";
import { conPareja, Recuadro } from "../puente/base";
import { C, PANDA, Paraguas, Titulo } from "./dibujos";

const COLORES = ["#FFF3C4", "#D6EAF7"];
const PANDAS = [PANDA.tu, PANDA.suyo];
const letra = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };

export default function Diferencia({ p, nombrePareja }) {
  return (
    <>
      <Titulo p={p} nombre={nombrePareja} />
      <div style={{ padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        {p.tarjetas.map((t, i) => (
          <section key={t.id} style={{ padding: "10px 14px 13px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: COLORES[i] }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <svg viewBox="0 0 100 112" width="96" aria-hidden="true" style={{ flexShrink: 0, overflow: "visible" }}><Paraguas x={50} y={0} w={98} palo={150} /><image href={PANDAS[i]} x="26" y="36" width="48" height="76" /></svg>
              <div style={{ minWidth: 0 }}>
                <h2 style={{ ...letra, margin: 0, fontSize: 20, lineHeight: 1.2 }}>{t.titulo}</h2>
                <p style={{ margin: "4px 0 0", color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{conPareja(t.texto, nombrePareja)}</p>
              </div>
            </div>
            {t.frases.map(f => <div key={f} style={{ ...letra, marginTop: 9, minHeight: 38, boxSizing: "border-box", padding: "6px 10px", display: "grid", placeItems: "center", textAlign: "center", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: "#fff", fontSize: 16, lineHeight: 1.2 }}>{f}</div>)}
          </section>
        ))}
        <div style={{ marginTop: -10 }}><Recuadro>{p.duda}<b style={{ ...letra, display: "block", fontSize: 17 }}>{p.pregunta}</b></Recuadro></div>
      </div>
    </>
  );
}
Diferencia.fondo = "#E3D8F8";
