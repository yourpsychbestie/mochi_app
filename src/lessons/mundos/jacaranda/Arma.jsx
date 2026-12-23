// Rompecabezas de tres piezas. La pieza activa enseña sus opciones en la bandeja; al elegir, pasa a la siguiente vacía.
import React from "react";
import { T } from "../../ui";
import { IMG } from "../../textos";
import { textoListo } from "../../../logic/leccionFlow";
import { conInicio, opcionesDePieza } from "../../../logic/jacaranda";
import { C, Pasto } from "./dibujos";
import { EscribirPropio, Encabezado, Ficha, Fila, TituloBandeja } from "./base";

const PIEZA = "M14 0H306C314 0 320 6 320 14V56C320 64 314 70 306 70H186C180 70 180 74 182 78C186 88 176 92 160 92C144 92 134 88 138 78C140 74 140 70 134 70H14C6 70 0 64 0 56V14C0 6 6 0 14 0Z";
const LISA = "M14 0H306C314 0 320 6 320 14V56C320 64 314 70 306 70H14C6 70 0 64 0 56V14C0 6 6 0 14 0Z";
const activa = (p, r) => p.piezas.find(x => x.id === r.piezaActiva) || p.piezas.find(x => !textoListo(r.frase?.[x.id])) || p.piezas[p.piezas.length - 1];

export default function Arma({ p, respuestas, setResp }) {
  const act = activa(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ position: "relative", width: "min(320px, calc(100vw - 40px))", margin: "18px auto 0", flexShrink: 0 }}>
        {p.piezas.map((x, i) => {
          const texto = respuestas.frase?.[x.id];
          const ultima = i === p.piezas.length - 1;
          return (
            <button key={x.id} type="button" onClick={() => setResp({ piezaActiva: x.id })} aria-pressed={act.id === x.id} aria-label={texto ? `${texto}. Cambiar` : x.pregunta}
              style={{ position: "relative", zIndex: p.piezas.length - i, display: "block", width: "100%", height: 72, padding: 0, border: "none", background: "transparent", cursor: "pointer" }}>
              <svg key={texto || "vacia"} className={texto ? "mj-embona" : undefined} viewBox="0 0 320 92" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 92, overflow: "visible" }}>
                <path d={ultima ? LISA : PIEZA} fill={C[x.color]} fillOpacity={texto ? 1 : 0.35} stroke={act.id === x.id ? C.fuerte : C.linea} strokeWidth={act.id === x.id ? 3.4 : 2.4} strokeLinejoin="round" strokeDasharray={texto ? undefined : "7 6"} />
              </svg>
              <span style={{ position: "absolute", inset: "0 10px 2px", display: "grid", placeItems: "center", color: texto ? C.tinta : C.tinta2, fontFamily: T.fontTitle, fontWeight: 800, fontSize: (texto || "").length > 32 ? 15.5 : 19, lineHeight: 1.15, textAlign: "center", overflowWrap: "anywhere" }}>{texto || x.pregunta}</span>
            </button>
          );
        })}
      </div>
      <div className="mj-pasto" style={{ position: "relative", flex: 1, minHeight: 124, marginTop: 14 }}>
        <Pasto alto={86} />
        <img src={IMG.sentados.src} alt="" style={{ position: "absolute", left: "50%", bottom: 18, width: 158, marginLeft: -79 }} />
      </div>
    </>
  );
}
Arma.fondo = "#E4F3DC";
Arma.Barra = ({ p, respuestas, setResp }) => {
  const x = activa(p, respuestas);
  const v = respuestas.frase?.[x.id];
  const elegir = t => {
    const frase = { ...(respuestas.frase || {}), [x.id]: t };
    setResp({ frase, piezaActiva: p.piezas.find(y => !textoListo(frase[y.id]))?.id || x.id });
  };
  const opciones = opcionesDePieza(x, respuestas);
  // Lo que escribió se queda como una opción más
  const todas = textoListo(v) && !opciones.includes(v) ? [v, ...opciones] : opciones;
  return (
    <>
      <TituloBandeja aria-live="polite">{x.pregunta}</TituloBandeja>
      <Fila key={x.id} role="radiogroup" aria-label={x.pregunta}>
        {todas.map(t => <Ficha key={t} role="radio" aria-checked={v === t} color={v === t ? C[x.color] : "#fff"} onClick={() => elegir(t)}>{t}</Ficha>)}
        <EscribirPropio label={x.otro} placeholder={x.placeholder} agregar={p.agregar} max={60} onAgregar={t => elegir(conInicio(t, x.empieza))} />
      </Fila>
    </>
  );
};
