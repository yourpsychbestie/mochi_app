import React from "react";
import { T } from "../../ui";
import { C, Capa, Charco, CIELO, Lienzo, Nube, Pasto, Prado } from "./dibujos";
import { campo, comillas, Encabezado, Koi, Loto, Opcion, Panda, Sauce } from "./base";

const COLORES = [C.rosa, C.amarillo, C.azul];

export default function Mision({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={184} alto={328}>
        <Capa><Nube x={34} y={196} /><Prado /><Charco x={20} y={410} w={350} h={94} /><Pasto en={[[50, 370], [320, 380]]} /></Capa>
        <Sauce x={254} y={190} w={132} /><Loto x={52} y={436} w={54} /><Loto x={168} y={452} w={54} /><Loto x={280} y={436} w={54} /><Koi x={128} y={446} w={22} /><Panda x={112} y={270} w={154} />
      </Lienzo>
    </>
  );
}
Mision.fondo = CIELO;
Mision.Barra = ({ p, opciones, eleccion, setEleccion }) => {
  const set = x => setEleccion({ ...eleccion, ...x }), v = eleccion[p.campo], elegida = opciones.find(o => o.id === v);
  return (
    <>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {opciones.map((o, i) => {
          // La acción propia lleva su nombre arriba y qué hacer abajo; las demás, el valor arriba y un ejemplo al elegirla
          const [arriba, abajo] = o.abreCampo ? [o.label, comillas(o.detalle).replace(/[“”]|\.$|\.(?=”)/g, "")] : [o.etiqueta, o.label];
          return (
            <Opcion key={o.id} izquierda alto={52} on={v === o.id} color={COLORES[i]} onClick={() => set({ [p.campo]: o.id })}>
              <span style={{ display: "block", color: C.tinta2, fontFamily: T.font, fontSize: 14, fontWeight: 700 }}>{arriba}</span>
              <span style={{ display: "block", paddingRight: 8 }}>{abajo}</span>
              {v === o.id && !o.abreCampo && <span style={{ display: "block", marginTop: 2, fontFamily: T.font, fontSize: 14.5, fontWeight: 700 }}>{comillas(o.detalle)}</span>}
            </Opcion>
          );
        })}
      </div>
      {elegida?.abreCampo && <input value={eleccion[p.campoOtro] || ""} onChange={e => set({ [p.campoOtro]: e.target.value })} maxLength={p.maxOtro} aria-label={p.otroTitulo} placeholder={p.otroTitulo} style={{ ...campo, marginTop: 9 }} />}
      {p.grupos.map(g => (
        <React.Fragment key={g.campo}>
          <h2 id={`me-${g.campo}`} style={{ margin: "9px 0 8px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17, lineHeight: 1.25 }}>{g.titulo}</h2>
          <div role="radiogroup" aria-labelledby={`me-${g.campo}`} style={{ display: "flex", gap: 8 }}>
            {g.opciones.map(o => <Opcion key={o.id} alto={40} on={eleccion[g.campo] === o.id} color="#fff" onClick={() => set({ [g.campo]: o.id })}><span style={{ fontSize: 14.5 }}>{o.label}</span></Opcion>)}
          </div>
        </React.Fragment>
      ))}
    </>
  );
};
