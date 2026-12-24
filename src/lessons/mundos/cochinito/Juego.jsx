// Seis situaciones: ¿mete o saca moneda? Al contestar, la moneda entra o sale y se explica por qué. Sin puntos ni regaños.
import React, { useEffect, useRef } from "react";
import { estadoEscenas, responderEscena } from "../../../logic/leccionFlow";
import { monedasJuego } from "../../../logic/cochinito";
import { Nota, TituloBandeja } from "../jacaranda/base";
import { Palomita } from "../jacaranda/dibujos";
import { C, Chispa, EscenaCuarto, FlechaG, FlechaUI, MonedaG, MonedaUI, ORO } from "./dibujos";
import { Cabeza, Tarjeta, conPareja, enRenglones, texto, titulo } from "./base";

export default function Juego({ p, respuestas }) {
  const { escena, elegida } = estadoEscenas(p, respuestas);
  return (
    <>
      <Cabeza p={p} />
      <EscenaCuarto monedas={monedasJuego(p, respuestas)} brinca={elegida ? escena.id : undefined}>
        {/* Antes de contestar no hay flecha: sería dar la respuesta */}
        <g key={`${escena.id}${elegida ? "_ya" : ""}`} className={elegida ? (escena.correcta === "mete" ? "mk-entra" : "mk-sale") : "mk-flota"}><MonedaG x={182} y={252} d={44} sw={2.4} /></g>
        {elegida && escena.correcta === "saca" && <FlechaG x={220} y={252} a="saca" color={C.fuerte} />}
        <Chispa x={140} y={240} t={13} /><Chispa x={236} y={232} t={15} color={ORO} i={1} /><Chispa x={242} y={270} t={10} i={2} /><Chispa x={144} y={274} t={9} color={ORO} i={3} />
      </EscenaCuarto>
    </>
  );
}
Juego.fondo = "#BFE8E0";
Juego.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  const porque = useRef(null);
  // En pantallas bajitas el porqué queda abajo del botón: se acerca solo
  useEffect(() => { if (elegida) porque.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); }, [elegida, idx]);
  const opcion = (id, color, sombra) => {
    const es = elegida && escena.correcta === id;
    return (
      <button key={id} type="button" role="radio" aria-checked={elegida === id} aria-disabled={!!elegida} onClick={() => setResp(responderEscena(p, respuestas, id))} className="ml-press"
        style={{ position: "relative", minHeight: elegida ? 58 : 84, boxSizing: "border-box", padding: "8px 6px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, borderRadius: 18, border: es ? `4px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: color, boxShadow: `0 5px 0 ${sombra}`, opacity: elegida && !es ? 0.5 : 1, cursor: elegida ? "default" : "pointer", ...titulo(18) }}>
        {!elegida && <span style={{ display: "flex", alignItems: "center", gap: 8 }}><MonedaUI size={32} /><FlechaUI a={id} /></span>}{p[id]}
        {es && <Palomita size={28} style={{ position: "absolute", top: -12, right: -6 }} />}
      </button>
    );
  };
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <Tarjeta key={escena.id} color={C.amarillo} aria-live="polite" style={{ padding: "14px 10px", ...titulo(17.5) }}>{enRenglones(conPareja(escena.texto, nombrePareja))}</Tarjeta>
      <div style={{ height: 12 }} />
      <TituloBandeja id="mk-pregunta">{p.pregunta}</TituloBandeja>
      <div role="radiogroup" aria-labelledby="mk-pregunta" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {opcion("mete", C.verde, "#86AD74")}{opcion("saca", C.durazno, "#D18A74")}
      </div>
      <div ref={porque} aria-live="polite" style={{ marginTop: 14, scrollMarginBottom: 8, textAlign: "center" }}>
        {elegida ? <><div style={titulo(16.5)}>{p.resultado[escena.correcta]}</div><p style={{ margin: "3px 0 0", ...texto(15) }}>{escena.porque}</p></> : <Nota>{p.pista}</Nota>}
      </div>
      <Nota>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length)}</Nota>
    </>
  );
};
