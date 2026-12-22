// La lectura en la cocina: el mismo carrusel de siempre, con tarjetas de papel.
// `partes` de cada tarjeta: textos sueltos, ejemplos que se voltean ({ antes, despues, de?, a? })
// o renglones con nombre ({ paso, t }). Dicen lo mismo que `texto` (lo cuida mundos.test.js).
import React, { useState } from "react";
import { T, titleStyle } from "../../ui";
import { Carrusel } from "../../componentes/Lectura";
import { sinEmoji } from "../../../logic/mundos";
import { C, Taza, Frasco, Camara, Receta } from "./piezas";

const DosTazas = () => <div style={{ display: "flex", gap: 14 }}><Taza color="coral" llena ancho={64} /><Taza color="lila" llena ancho={64} /></div>;
const DIBUJOS = { tazas: <DosTazas />, camara: <Camara />, taza: <Taza color="coral" llena ancho={72} />, frasco: <Frasco color="rosa" ancho={54} />, receta: <Receta ancho={62} /> };
const parrafo = { margin: "10px 0 0", textAlign: "center", fontSize: 16.5, fontWeight: 700, lineHeight: 1.45, color: C.tinta };

// Se toca para voltear. Las dos caras ocupan el mismo espacio, para que nada brinque.
function Volteable({ x, activa }) {
  const [vuelta, setVuelta] = useState(false);
  const cara = (atras, etiqueta, texto, pie) => {
    const visible = vuelta === atras;
    return (
      <span aria-hidden={!visible} style={{ gridArea: "1 / 1", visibility: visible ? "visible" : "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3,
        padding: "11px 14px", borderRadius: 16, border: `2.5px solid ${C.linea}`, background: atras ? "#DCEBD5" : "#FBDDE4" }}>
        <span style={{ fontSize: 13, fontWeight: 800, color: atras ? "#2F6B45" : "#9A3057" }}>{etiqueta}</span>
        <span style={{ fontSize: 16.5, fontWeight: 800, lineHeight: 1.35, color: C.tinta }}>{texto}</span>
        {pie && <span style={{ fontSize: 12.5, fontWeight: 800, color: "#9A3057", marginTop: 2 }}>{pie}</span>}
      </span>
    );
  };
  return (
    <button type="button" tabIndex={activa ? 0 : -1} aria-live="polite" onClick={() => setVuelta(!vuelta)}
      style={{ display: "block", width: "100%", margin: "12px 0 0", padding: 0, border: "none", background: "transparent", textAlign: "center", cursor: "pointer" }}>
      <span key={String(vuelta)} className="mc-quieto" style={{ display: "grid", animation: "mcVoltea 200ms ease-out" }}>
        {cara(false, x.de ?? "En lugar de", x.antes, "Toca para voltear")}
        {cara(true, x.a ?? "Prueba con", x.despues)}
      </span>
    </button>
  );
}

function TarjetaPapel({ c, i, activa }) {
  return (
    <div style={{ background: C.papel, border: `2.5px solid ${C.linea}`, borderRadius: 24, padding: "16px 16px 18px", margin: "4px 0 14px" }}>
      {DIBUJOS[c.dibujo] && <div style={{ display: "flex", justifyContent: "center", paddingTop: /taza/.test(c.dibujo) ? 22 : 0, marginBottom: 8 }}>{DIBUJOS[c.dibujo]}</div>}
      <h1 style={{ ...titleStyle, color: C.tinta, fontSize: i === 0 ? 29 : 25 }}>
        {c.numero && <span style={{ display: "inline-grid", placeItems: "center", width: 32, height: 32, marginRight: 8, borderRadius: "50%", background: C.tinta, color: "#fff", fontSize: 19, lineHeight: 1, verticalAlign: "2px" }}>{c.numero}</span>}
        {sinEmoji(c.titulo)}
      </h1>
      {c.autor && <div style={{ textAlign: "center", color: C.tinta2, fontSize: 13.5, fontWeight: 800, marginTop: 4 }}>{c.autor}</div>}
      {c.partes.map((x, n) => (typeof x === "string" ? <p key={n} style={parrafo}>{x}</p>
        : x.antes ? <Volteable key={n} x={x} activa={activa} />
          : (
            <p key={n} style={{ ...parrafo, textAlign: "left", borderTop: "2px dotted #CDBFA6", paddingTop: 8 }}>
              <span style={{ display: "block", fontSize: 13, fontWeight: 800, color: C.rosaTexto }}>{x.paso}</span>{x.t}
            </p>
          )))}
    </div>
  );
}

export default function LecturaCocina({ p, respuestas, setResp }) {
  const idx = Math.min(respuestas.lecturaIdx || 0, p.tarjetas.length - 1);
  return <Carrusel tarjetas={p.tarjetas} idx={idx} onIdx={i => setResp({ lecturaIdx: i })} margen={14} lleno Tarjeta={TarjetaPapel} />;
}
// Llena el escenario, y los puntos de arriba cuentan las tarjetas (la lectura no es un paso)
LecturaCocina.lleno = true;
LecturaCocina.avance = ({ p, respuestas }) => ({ paso: Math.min(respuestas.lecturaIdx || 0, p.tarjetas.length - 1) + 1, total: p.tarjetas.length });
