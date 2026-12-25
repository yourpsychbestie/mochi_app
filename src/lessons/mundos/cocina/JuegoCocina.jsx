// Los juegos de clasificar: papelitos que se llevan a dos objetos de la repisa. La mecánica es la de JuegoClasificar.
import React from "react";
import JuegoClasificar from "../../componentes/JuegoClasificar";
import { Nombre, Tabla } from "./Repisa";
import { C, DIBUJOS } from "./piezas";

const ALTO = 72;
const vista = {
  titulo: { color: C.tinta, marginTop: 0 },
  ayuda: { color: C.tinta, fontSize: 15, fontWeight: 700, lineHeight: 1.4, marginTop: 4 },
  // Palabras sueltas: de dos en dos. Frases: una por renglón.
  tarjetas: p => ({ marginTop: 12, ...(p.tarjetas.every(t => t.texto.length < 14) ? { display: "grid", gridTemplateColumns: "1fr 1fr" } : {}) }),
  tarjeta: activa => ({ border: `2.5px solid ${C.linea}`, borderRadius: 14, background: activa ? "#FBE9A6" : C.papel, color: C.tinta, fontSize: 15.5 }),
  cajas: { order: 9, position: "sticky", bottom: -14, zIndex: 2, gap: 0, marginTop: "auto", padding: "10px 0 26px", background: C.pared },
  caja: { position: "relative", minHeight: ALTO + 28, padding: 0, border: "none", borderRadius: 12, background: "transparent", color: C.tinta, justifyContent: "flex-start", gap: 0 },
  Interior: ({ c, dentro, activa, elegida }) => (
    <>
      <span aria-hidden="true" style={{ height: ALTO, display: "flex", alignItems: "flex-end", transform: activa ? "scale(1.12)" : undefined, transformOrigin: "bottom", transition: "transform 140ms ease-out" }}>{DIBUJOS[c.dibujo]}</span>
      <span style={{ height: 28, display: "flex", alignItems: "center" }}><Nombre on={activa || elegida}>{c.label}</Nombre></span>
      {dentro.length > 0 && <span style={{ marginTop: 12, padding: "0 8px", display: "flex", flexDirection: "column", gap: 3 }}>
        {dentro.map(t => <span key={t.id} style={{ color: C.tinta2, fontSize: 12.5, fontWeight: 800, lineHeight: 1.25 }}>{t.texto}</span>)}
      </span>}
    </>
  ),
  Fondo: () => <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 10, height: ALTO + 28 }}><Tabla arriba={ALTO} /></span>,
};

export default function JuegoCocina(props) {
  return <div className="mc-juego" style={{ flex: 1, display: "flex", flexDirection: "column" }}><JuegoClasificar {...props} vista={vista} /></div>;
}
JuegoCocina.altoMin = 760;
