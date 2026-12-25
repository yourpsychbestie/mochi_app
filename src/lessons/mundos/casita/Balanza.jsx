// El corazón se arrastra (o se mueve con las flechas del teclado) y la balanza se inclina hacia quien siente que hace más.
import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { reparto } from "../../../logic/casita";
import { Corazon } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, Capa, Escena, Imagen, PANDA } from "./dibujos";

const ALTO = 330, EJE = [194, 66], BRAZO = 122;
const nombre = n => { const x = nombreO(n); return x === "tu pareja" ? "Mi pareja" : x; };

function Plato({ x, y, base, color, panda, children }) {
  return (
    <div className="mc-mueve" style={{ position: "absolute", left: x, top: 0, transform: `translateY(${y}px)` }}>
      <svg viewBox="0 0 108 160" width="108" height="160" aria-hidden="true" style={{ position: "absolute", left: -54, top: 0, overflow: "visible" }}>
        <path d="M54 0L10 118M54 0L98 118" fill="none" stroke={C.linea} strokeWidth="2.2" />
      </svg>
      <Imagen src={PANDA[panda]} x={-31} y={24} w={62} />
      <svg viewBox="0 0 108 160" width="108" height="160" aria-hidden="true" style={{ position: "absolute", left: -54, top: 0, overflow: "visible" }}>
        <path d="M1 118H107C107 138 84 147 54 147S1 138 1 118Z" fill={color} stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
      <span style={{ position: "absolute", left: -50, width: 100, top: 120, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14.5, lineHeight: 1.35 }}>{children}</span>
    </div>
  );
}

export default function Balanza({ p, respuestas, nombrePareja }) {
  const giro = reparto(respuestas) * 8;
  const baja = BRAZO * Math.sin((giro * Math.PI) / 180), ancho = BRAZO * Math.cos((giro * Math.PI) / 180);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Escena h={ALTO} piso={{ y: 296, color: C.lila }}>
        <Capa h={ALTO}>
          <g stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round">
            <rect x="188" y="66" width="12" height="214" fill={C.naranja} />
            <path d="M131 306C131 286 140 277 156 277H232C248 277 257 286 257 306Z" fill={C.naranja} />
            <g className="mc-mueve" style={{ transform: `rotate(${giro}deg)`, transformOrigin: `${EJE[0]}px ${EJE[1]}px` }}><rect x={EJE[0] - BRAZO - 6} y={EJE[1] - 6} width={BRAZO * 2 + 12} height="12" rx="6" fill={C.amarillo} /></g>
            <circle cx={EJE[0]} cy={EJE[1]} r="13" fill={C.fuerte} />
          </g>
        </Capa>
        <Plato x={EJE[0] - ancho} y={EJE[1] - baja} color={C.rosa} panda="a">{p.yo}</Plato>
        <Plato x={EJE[0] + ancho} y={EJE[1] + baja} color="#8CCBBE" panda="b">{nombre(nombrePareja)}</Plato>
      </Escena>
    </>
  );
}
Balanza.fondo = "#EDE2FB";
Balanza.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const v = reparto(respuestas);
  const escala = p.escala.map(x => conNombre(x, nombre(nombrePareja)));
  const pct = ((v + 2) / 4) * 100;
  const elegida = p.opciones.find(o => o.id === respuestas.deseo);
  return (
    <>
      <div style={{ position: "relative", height: 44, margin: "0 18px" }}>
        <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 15, height: 14, boxSizing: "border-box", borderRadius: 8, border: `2.4px solid ${C.linea}`, background: `linear-gradient(90deg, ${C.rosa} ${pct}%, #E4D6FA ${pct}%)` }} />
        <input type="range" className="mc-rango" min={-2} max={2} step={1} value={v} aria-label={p.titulo} aria-valuetext={escala[v < 0 ? 0 : v > 0 ? 2 : 1]} onChange={e => setResp({ reparto: Number(e.target.value) })}
          style={{ position: "absolute", left: -20, width: "calc(100% + 40px)", top: 0, height: 44, margin: 0, opacity: 0, cursor: "pointer", zIndex: 1 }} />
        <span aria-hidden="true" className="mc-perilla" style={{ position: "absolute", left: `${pct}%`, top: 3, width: 38, height: 38, marginLeft: -19, boxSizing: "border-box", borderRadius: "50%", border: `3.5px solid ${C.fuerte}`, background: "#fff", display: "grid", placeItems: "center", transition: "left .15s" }}><Corazon ancho={19} /></span>
      </div>
      <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, margin: "2px 0 12px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14, lineHeight: 1.2, overflowWrap: "anywhere" }}>
        {escala.map((x, i) => <span key={x} style={{ textAlign: ["left", "center", "right"][i] }}>{x}</span>)}
      </div>
      <TituloBandeja id="mc-deseo">{p.bandeja}</TituloBandeja>
      <div role="radiogroup" aria-labelledby="mc-deseo" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {p.opciones.map(o => { const on = respuestas.deseo === o.id; return <Ficha key={o.id} role="radio" aria-checked={on} orilla={on} color={on ? C.amarillo : "#fff"} onClick={() => setResp({ deseo: o.id })}>{o.label}</Ficha>; })}
      </div>
      <div aria-live="polite">{elegida && <div key={elegida.id} className="mc-cae" style={{ marginTop: 10, padding: "8px 12px", borderRadius: 14, background: "#FFF1BD", textAlign: "center", fontSize: 14.5, fontWeight: 700, lineHeight: 1.35 }}>{elegida.pista}</div>}</div>
      <Nota>{p.nota}</Nota>
    </>
  );
};
