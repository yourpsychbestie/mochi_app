// "Nuestro plan de emergencia" junto (Semilla no.12): lo que le ayuda a cada quien y "Nuestra palabra".
// Lo usan el mochi del paso 6 (MochiCompartido) y la semilla completada. Sin `suya` solo se ve la mitad propia.
// Tocar una palabra la elige como "Nuestra palabra" (onElegir); gana la que se tocó al último (logic/semilla12).
import React from "react";
import { T, titleStyle, Chip } from "../ui";
import { conNombre } from "./base";
import { palabrasPropuestas, nuestraPalabra } from "../../logic/semilla12";

const tarjeta = { background: T.pinkBg, border: `1.5px solid ${T.pink}`, borderRadius: T.radius, padding: "12px 16px", textAlign: "left", marginTop: 10 };
const conN = (t, nombre) => String(t || "").replace("{nombre}", nombre);

export default function PlanJunto({ p, mias = {}, suya = null, nombreYo, nombrePareja, onElegir }) {
  const m = p.mochi;
  const label = id => p.chips.opciones.find(o => o.id === id)?.label;
  const ayuda = (nombre, r) => {
    const lista = (r?.meAyuda || []).map(label).filter(Boolean);
    return lista.length > 0 && (
      <div key={nombre} style={tarjeta}>
        <div style={{ color: T.text2, fontSize: 13, fontWeight: 800 }}>{conN(m.leAyuda, nombre)}</div>
        <div style={{ color: T.text, fontSize: 16, fontWeight: 800, lineHeight: 1.4, marginTop: 4 }}>{lista.join(" · ")}</div>
      </div>
    );
  };
  const propuestas = palabrasPropuestas(mias, suya || {});
  const nuestra = nuestraPalabra(mias, suya || {});
  return (
    <>
      {ayuda(nombreYo, mias)}
      {ayuda(nombrePareja, suya)}
      {propuestas.length > 0 && (
        <section style={{ marginTop: 22 }}>
          <h2 style={{ ...titleStyle, fontSize: 20, textAlign: "left" }}>{m.palabraTitulo}</h2>
          {nuestra && <div aria-live="polite" style={{ ...titleStyle, fontSize: 26, color: T.pinkTexto, marginTop: 6 }}>{nuestra}</div>}
          {/* Para elegir hacen falta dos propuestas distintas (con una sola, esa ya es "Nuestra palabra") */}
          {suya && propuestas.length > 1 && (
            <>
              <p style={{ color: T.text2, fontSize: 14, fontWeight: 700, lineHeight: 1.4, margin: "8px 0 0" }}>{m.palabraInstruccion}</p>
              <div role="radiogroup" aria-label={m.palabraTitulo} style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
                {propuestas.map(x => (
                  <div key={x.texto} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <Chip label={x.texto} role="radio" selected={nuestra === x.texto} onClick={() => onElegir?.(x.texto)} />
                    <span style={{ color: T.text2, fontSize: 12, fontWeight: 700 }}>{conN(m.propuso, x.quien === "yo" ? nombreYo : conNombre("{pareja}", nombrePareja))}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
}
