import React from "react";
import { T } from "../../ui";
import { C, Capa, CIELO, Flores, Lienzo, Nube, Panda, Prado, Sol, Veleta } from "./dibujos";
import { comillas, Encabezado, Opcion } from "./base";

export default function Mision({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={184} alto={328}>
        <Capa><Sol x={34} y={198} /><Nube x={56} y={232} w={62} /><Nube x={270} y={192} /><Prado /><Veleta x={344} y={300} /><Flores en={[[26, 380, C.rosa], [40, 450, "#fff"]]} /></Capa>
        <Panda id="orden" x={80} piso={502} w={230} />
      </Lienzo>
    </>
  );
}
Mision.fondo = CIELO;
Mision.Barra = ({ p, opciones, eleccion, setEleccion }) => {
  const set = x => setEleccion({ ...eleccion, ...x }), v = eleccion[p.campo];
  // Respirar es de toda la semana: esa misión deja fijo el "¿Cuándo?"
  const fija = opciones.find(o => o.id === v)?.fija || {};
  return (
    <>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {opciones.map((o, i) => (
          <Opcion key={o.id} izquierda alto={52} on={v === o.id} color={[C.azul, C.rosa, C.amarillo][i]} onClick={() => set({ [p.campo]: o.id, ...(o.fija || {}) })}>
            <span style={{ display: "block" }}>{o.label}</span>
            <span style={{ display: "block", marginTop: 1, fontFamily: T.font, fontSize: 14.5, fontWeight: 700 }}>{comillas(o.detalle)}</span>
          </Opcion>
        ))}
      </div>
      {p.grupos.map(g => (
        <React.Fragment key={g.campo}>
          <h2 id={`mk-${g.campo}`} style={{ margin: "9px 0 8px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17, lineHeight: 1.25 }}>{g.titulo}</h2>
          <div role="radiogroup" aria-labelledby={`mk-${g.campo}`} style={{ display: "flex", gap: 8 }}>
            {g.opciones.map(o => <Opcion key={o.id} alto={40} on={(fija[g.campo] || eleccion[g.campo]) === o.id} disabled={!!fija[g.campo] && fija[g.campo] !== o.id} color="#fff" onClick={() => set({ [g.campo]: fija[g.campo] || o.id })}><span style={{ fontSize: 14.5 }}>{o.label}</span></Opcion>)}
          </div>
        </React.Fragment>
      ))}
    </>
  );
};
