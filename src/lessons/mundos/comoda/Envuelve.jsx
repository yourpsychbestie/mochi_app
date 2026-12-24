// Qué le da, con qué papel y su tarjetita. La caja cambia con cada decisión.
import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { Corazon } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, TituloBandeja } from "../jacaranda/base";
import { regaloElegido, regalosPosibles, textoTarjeta } from "../../../logic/comoda";
import Ayuda from "./Ayuda";
import { C, Capa, Cosa, Imagen, Lienzo, Mono, Muestra, PANDA, Patron } from "./dibujos";

const linea = { stroke: C.linea, strokeWidth: 2.4, strokeLinejoin: "round" };
const papelDe = (p, r) => p.papeles.find(x => x.id === r.papel) || p.papeles[0];

export default function Envuelve({ p, respuestas, config, nombrePareja }) {
  const regalo = regaloElegido(config.pantallas.pistas, p, respuestas);
  const papel = papelDe(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo y0={160} alto={252} min="min(210px, 27vh)" piso={{ y: 374, color: "#F7BCCD", borde: "none" }}>
        <Imagen src={PANDA.a} x={29} y={289} w={61} /><Imagen src={PANDA.b} x={300} y={289} w={61} />
        {regalo && <div key={regalo.id} className="mc-guarda" style={{ position: "absolute", left: 150, top: 212 }}><Cosa id={regalo.dibujo} t={90} /></div>}
        <Capa>
          <svg x="126" y="289" width="138" height="102" viewBox="0 0 138 102"><rect width="138" height="102" rx="6" fill={papel.color} /><Patron patron={papel.patron} w={138} h={102} color={papel.id === "amarillo" ? C.frente : "#fff"} /></svg>
          <rect x="186" y="289" width="18" height="102" fill={C.fuerte} /><rect x="126" y="289" width="138" height="102" rx="6" fill="none" {...linea} />
          <g className="mc-tapa" key={`${papel.id}${regalo?.id}`}>
            <g transform={regalo ? "rotate(-8 195 220)" : "translate(0 57)"}><rect x="114" y="206" width="162" height="27" rx="6" fill={papel.color} {...linea} /><rect x="186" y="207.5" width="18" height="24.5" fill={C.fuerte} /><Mono x={163} y={174} w={64} /></g>
          </g>
        </Capa>
        <div style={{ position: "absolute", left: 126, top: 332, width: 138, display: "grid", placeItems: "center" }}>
          <span style={{ maxWidth: 124, boxSizing: "border-box", padding: "3px 12px", borderRadius: 8, border: `2.4px solid ${C.linea}`, background: "#fff", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15, lineHeight: 1.4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{conNombre(p.para, nombreO(nombrePareja))}</span>
        </div>
      </Lienzo>
    </>
  );
}
Envuelve.fondo = "#FDE3EC";
Envuelve.Barra = ({ p, respuestas, setResp, config }) => {
  const cajones = config.pantallas.pistas;
  const regalo = regaloElegido(cajones, p, respuestas), papel = papelDe(p, respuestas);
  return (
    <>
      <TituloBandeja id="mc-que">{p.queTitulo}</TituloBandeja>
      <Ayuda>{p.ayuda}</Ayuda>
      <Fila role="radiogroup" aria-labelledby="mc-que">
        {regalosPosibles(cajones, p, respuestas).map(o => { const on = regalo?.id === o.id; return <Ficha key={o.id} role="radio" aria-checked={on} orilla={on} color={on ? C.rosa : "#fff"} onClick={() => setResp({ regalo: o.id })}>{o.label}</Ficha>; })}
      </Fila>
      <div style={{ height: 14 }} />
      <TituloBandeja id="mc-papel">{p.papelTitulo}</TituloBandeja>
      <div role="radiogroup" aria-labelledby="mc-papel" style={{ display: "flex", justifyContent: "center", gap: 14 }}>
        {p.papeles.map(x => {
          const on = papel.id === x.id;
          return (
            <button key={x.id} type="button" role="radio" aria-checked={on} aria-label={x.label} onClick={() => setResp({ papel: x.id })} className="ml-press"
              style={{ width: 48, height: 48, boxSizing: "border-box", padding: 0, borderRadius: 13, overflow: "hidden", border: on ? `4px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, background: x.color, cursor: "pointer" }}>
              <svg viewBox="0 0 44 44" width="100%" height="100%" aria-hidden="true" style={{ display: "block" }}><Muestra patron={x.patron} /></svg>
            </button>
          );
        })}
      </div>
      <div style={{ height: 14 }} />
      <TituloBandeja>{p.tarjetaTitulo}</TituloBandeja>
      <Ayuda>{p.tarjetaAyuda}</Ayuda>
      <label style={{ display: "block", padding: "11px 13px 13px", borderRadius: 18, border: `2.4px solid ${C.linea}`, background: C.tarjeta }}>
        <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17 }}>{p.tarjetaInicio}<Corazon ancho={19} /></span>
        <input value={textoTarjeta(cajones, respuestas)} maxLength={60} placeholder={p.tarjetaPlaceholder} enterKeyHint="done" onChange={e => setResp({ tarjeta: e.target.value })}
          style={{ display: "block", width: "100%", boxSizing: "border-box", minHeight: 48, marginTop: 8, padding: "0 13px", borderRadius: 13, border: `2.4px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.font, fontSize: 16, fontWeight: 700, outline: "none" }} />
      </label>
    </>
  );
};
