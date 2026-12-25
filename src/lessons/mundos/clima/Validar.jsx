// ¿Valida o no valida? Se toca una frase en la bandeja y luego la nube donde va.
import React from "react";
import { T } from "../../ui";
import { sinEmoji } from "../../../logic/mundos";
import { juegoTerminado, soltarTarjeta, tableroCompleto } from "../../../logic/leccionFlow";
import { C, Capa, CIELO, Flores, Gotas, Lienzo, NOTA, Nube, Panda, Pasto, Prado, Rayo, Sol } from "./dibujos";
import { comillas, Encabezado, Opcion, Pregunta, Recuadro } from "./base";

const NUBES = { valida: [28, 194, 152, "#fff"], no_valida: [206, 194, 168, "#7A70A6"] };
const limpia = t => t.replace(/^"|"$/g, "");

export default function Validar({ p, tablero, onTablero }) {
  const { elegida, colocadas = {} } = tablero;
  const soltar = caja => {
    if (!elegida) return;
    const nuevo = soltarTarjeta(p, tablero, elegida, caja);
    // En la otra nube: la frase se queda elegida para intentar de nuevo
    onTablero(nuevo.ultima?.ok ? nuevo : { ...nuevo, elegida });
  };
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={184} alto={330}>
        <Capa><Sol x={14} y={192} d={44} r={13} /><Prado /><Rayo x={276} y={256} /><Gotas en={[[236, 270], [322, 268], [346, 276]]} /><Pasto en={[[300, 480]]} /><Flores en={[[340, 450, C.rosa]]} /></Capa>
        {p.cajas.map(c => {
          const [x, y, w, color] = NUBES[c.id], dentro = p.tarjetas.filter(t => colocadas[t.id] === c.id);
          return (
            <button key={c.id} type="button" className="ml-press" aria-disabled={!elegida} aria-label={[c.label, ...dentro.map(t => limpia(t.texto))].join(". ")} onClick={() => soltar(c.id)}
              style={{ position: "absolute", left: x, top: y, width: w, height: 70, padding: 0, border: "none", background: "transparent", cursor: "pointer", color: color === "#fff" ? C.tinta : "#fff", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 21 }}>
              <svg viewBox={`0 0 ${w} 70`} width={w} height="70" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Nube x={0} y={0} w={w} h={70} color={color} />{elegida && <Contorno w={w} />}</svg>
              <span style={{ position: "relative", display: "block", paddingTop: 12 }}>{c.label}</span>
            </button>
          );
        })}
        <Panda id="quiz" x={6} piso={506} w={204} />
        <div style={{ position: "absolute", left: 212, top: 326, width: 170, boxSizing: "border-box", padding: "8px 8px 10px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: "#fff", textAlign: "center" }}>
          <svg viewBox="0 0 18 18" width="18" aria-hidden="true" style={{ position: "absolute", left: -17, top: 38 }}><path d="M18 0L1 9L18 18" fill="#fff" stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>
          <span style={{ display: "block", color: C.tinta2, fontSize: 14, fontWeight: 700 }}>{p.etiquetaGlobo}</span>
          <span style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.25, textWrap: "balance" }}>{comillas(p.globo)}</span>
        </div>
      </Lienzo>
    </>
  );
}
// Orilla rosa: la frase ya está elegida y falta tocar su nube
const Contorno = ({ w }) => <path d="M16 34C6 34 0 28 0 21C0 14 7 9 14 11C18 3 30 -2 40 4C50 -1 62 4 64 13C74 11 84 16 84 24C84 30 78 34 70 34Z" transform={`scale(${w / 84} ${70 / 34})`} stroke={C.fuerte} fill="none" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />;
Validar.fondo = CIELO;
Validar.Barra = ({ p, respuestas, setResp }) => {
  const tablero = respuestas.tablero || (respuestas[p.campo]?.terminado ? tableroCompleto(p) : {});
  const { ultima, elegida, colocadas = {} } = tablero, u = ultima && p.tarjetas.find(t => t.id === ultima.tarjeta);
  const buena = u && ultima.ok ? <><b>{p.cajas.find(c => c.id === u.caja).label}:</b> {u.retro}</> : null;
  if (juegoTerminado(p, tablero)) {
    return (
      <>
        <Pregunta>{p.terminado}</Pregunta>
        {buena && <p aria-live="polite" style={{ margin: "0 0 10px", textAlign: "center", fontSize: 15, fontWeight: 700 }}>{buena}</p>}
        <div style={{ padding: "11px 14px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: C.verde, textAlign: "center" }}>
          <h2 style={{ margin: 0, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.25 }}>{sinEmoji(p.final.titulo)}</h2>
          <p style={{ margin: "4px 0 0", fontSize: 15, fontWeight: 700, lineHeight: 1.38 }}>{comillas(p.final.texto)}</p>
        </div>
      </>
    );
  }
  return (
    <>
      <Pregunta id="mk-frases">{p.bandeja}</Pregunta>
      <div role="group" aria-labelledby="mk-frases" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {p.tarjetas.map((t, i) => !colocadas[t.id] && <Opcion key={t.id} rol="checkbox" alto={42} on={elegida === t.id} color={["#fff", C.amarillo, C.azul, C.lila][i]} onClick={() => setResp({ tablero: { ...tablero, elegida: elegida === t.id ? null : t.id } })}><span style={{ fontSize: 15 }}>{comillas(t.texto)}</span></Opcion>)}
      </div>
      <div aria-live="polite">{u && !ultima.ok && u.id === elegida ? <Recuadro>{u.equivocada} {p.intenta}</Recuadro> : buena && !elegida && <Recuadro color={NOTA}>{buena}</Recuadro>}</div>
    </>
  );
};
