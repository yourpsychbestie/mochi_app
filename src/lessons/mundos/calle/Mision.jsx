import React from "react";
import { T } from "../../ui";
import { C, Globo, Lienzo, Visita } from "./dibujos";
import { comillas, Encabezado, letra, Opcion } from "./base";

export default function Mision({ p }) {
  return <><Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado><Lienzo y0={190} alto={322}><Visita adentro="b" afuera="a"><Globo x={236} y={192} w={142}>“Gracias por contarme”</Globo></Visita></Lienzo></>;
}
Mision.Barra = ({ p, opciones, eleccion, setEleccion }) => {
  const set = x => setEleccion({ ...eleccion, ...x });
  return (
    <>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {opciones.map((o, i) => (
          <Opcion key={o.id} izquierda alto={50} on={eleccion[p.campo] === o.id} color={[C.azul, C.rosa, C.amarillo][i]} onClick={() => set({ [p.campo]: o.id })}>
            {o.etiqueta && <span style={{ display: "inline-block", marginBottom: 2, padding: "0 10px", borderRadius: 10, background: "#fff", fontSize: 13.5, lineHeight: 1.5 }}>{o.etiqueta}</span>}
            <span style={{ display: "block" }}>{comillas(o.label)}</span>
            <span style={{ display: "block", marginTop: 1, fontFamily: T.font, fontSize: 14.5, fontWeight: 700 }}>{comillas(o.detalle)}</span>
          </Opcion>
        ))}
      </div>
      {p.grupos.map(g => (
        <React.Fragment key={g.campo}>
          <h2 id={`ma-${g.campo}`} style={{ margin: "9px 0 8px", textAlign: "center", ...letra, fontSize: 17, lineHeight: 1.25 }}>{g.titulo}</h2>
          <div role="radiogroup" aria-labelledby={`ma-${g.campo}`} style={{ display: "flex", gap: 8 }}>
            {g.opciones.map(o => <Opcion key={o.id} alto={40} on={eleccion[g.campo] === o.id} color="#fff" onClick={() => set({ [g.campo]: o.id })}><span style={{ fontSize: 14.5 }}>{o.label}</span></Opcion>)}
          </div>
        </React.Fragment>
      ))}
    </>
  );
};
