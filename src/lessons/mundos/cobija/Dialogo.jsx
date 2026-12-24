// Practicar con globos: ofrecer, decir "ahorita no" y recibirlo. A la izquierda habla quien hace la semilla.
import React from "react";
import { T } from "../../ui";
import { Encabezado, Nota, TituloBandeja } from "../jacaranda/base";
import { C, Imagen, Lienzo, PANDA, Tapete } from "./dibujos";
import { conPareja, Renglon } from "./base";

function Globo({ x, y, w, punta, color, children }) {
  return (
    <div className="mc-globo" style={{ position: "absolute", left: x, bottom: 608 - y, width: w, boxSizing: "border-box", minHeight: 50, padding: "10px 14px", display: "grid", placeItems: "center", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: color, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.25, textAlign: "center", textWrap: "balance", transformOrigin: `${punta}px 100%` }}>
      {children}
      <svg viewBox="0 0 24 18" width="24" height="18" aria-hidden="true" style={{ position: "absolute", left: punta - 14, top: "calc(100% - 1.5px)" }}><path d="M1 0L14 16L23 0" fill={color} stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>
    </div>
  );
}

export default function Dialogo({ p, respuestas, nombrePareja }) {
  const o = p.opciones.find(x => x.id === respuestas[p.campo]);
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <Lienzo y0={156} alto={340} minimo="min(230px, 26vh)">
        {/* La capa mide 608 de alto, como todas; aquí solo se ve hasta 496 */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 608 }}>
          <Tapete x={30} y={430} w={330} h={60} />
          <Imagen src={PANDA.platicando} x={88} y={316} w={212} />
          <div aria-live="polite">
            {o && <Globo key={o.id} x={16} y={250} w={196} punta={118} color="#fff">{o.label}</Globo>}
            <Globo key={o ? `${o.id}_r` : "antes"} x={204} y={308} w={174} punta={46} color="#D6C6F5">{o ? o.respuesta : p.antes.suya}</Globo>
          </div>
        </div>
      </Lienzo>
    </>
  );
}
Dialogo.fondo = "#FFEEBD";
Dialogo.Barra = ({ p, respuestas, setResp }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <div role="radiogroup" aria-label={p.bandeja} style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {p.opciones.map((o, i) => <Renglon key={o.id} on={respuestas[p.campo] === o.id} color={[C.amarillo, C.azul, C.verde][i]} onClick={() => setResp({ [p.campo]: o.id })}>{o.label}</Renglon>)}
    </div>
    <Nota>{p.nota}</Nota>
  </>
);
