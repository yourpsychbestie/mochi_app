// El test de 10 frases: cada respuesta lleva al panda a la siguiente piedra. No se ven puntajes.
import React, { useEffect, useRef, useState } from "react";
import { T } from "../../ui";
import { estadoEscenas } from "../../../logic/leccionFlow";
import { responderPiedra } from "../../../logic/puente";
import { Agua, Bandera, C, Capa, Flor, Lienzo, Loma, Orilla, PANDA } from "./dibujos";
import { Cuenta, Encabezado, Opcion, Privado } from "./base";

// En zigzag, para que el panda nunca tape la piedra que sigue
const PIEDRAS = [[58, 402], [150, 406], [242, 402], [332, 388], [262, 336], [172, 334], [84, 338], [146, 276], [238, 268], [326, 274]];
const COLORES = [C.azul, C.verde, C.amarillo, C.durazno, C.rosa];

export default function Rio({ p, respuestas }) {
  const { idx } = estadoEscenas(p, respuestas);
  const dadas = respuestas[p.campo]?.respuestas || {};
  const [x, y] = PIEDRAS[idx];
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo y0={172} alto={294} minimo="min(200px, 50vh - 222px)">
        <Capa>
          <Agua y={212} olas={[[180, 238, 34], [14, 262, 34], [16, 312, 30], [340, 326, 34], [18, 366, 28], [270, 306, 22]]} />
          <Orilla y={178} /><Bandera x={166} y={172} /><Flor x={49} y={209} /><Flor x={262} y={206} color={C.fuerte} />
          <Loma y={424} /><Flor x={39} y={452} color={C.fuerte} /><Flor x={349} y={452} color="#8F74D1" />
          {PIEDRAS.map(([a, b], i) => (
            <g key={i}>
              <ellipse cx={a} cy={b} rx="28" ry="14.5" fill={i === idx ? C.amarillo : dadas[p.escenas[i].id] ? C.rosa : C.papel} stroke={C.linea} strokeWidth="2.2" style={{ transition: "fill .3s" }} />
              <text x={a} y={b + 5.5} textAnchor="middle" fill={C.tinta} style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16 }}>{i + 1}</text>
            </g>
          ))}
        </Capa>
        <div className="mp-panda" style={{ position: "absolute", left: x - 27, top: y - 80, width: 54, transition: "left .42s ease-in-out, top .42s ease-in-out" }}>
          <img key={idx} src={PANDA.tu} alt="" className="mp-brinca" style={{ width: "100%", display: "block" }} />
        </div>
      </Lienzo>
    </>
  );
}
Rio.fondo = "#FFDCCB";
Rio.Barra = ({ p, respuestas, setResp, onContinuar }) => {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  // Al tocar se ve la palomita y luego avanza sola
  const [toque, setToque] = useState(0);
  const ocupado = useRef(false), seguir = useRef(onContinuar);
  seguir.current = onContinuar;
  useEffect(() => {
    if (!toque) return undefined;
    const t = setTimeout(() => { ocupado.current = false; seguir.current?.(); }, 420);
    return () => clearTimeout(t);
  }, [toque]);
  const elegir = v => {
    if (ocupado.current) return;
    ocupado.current = true;
    setResp(responderPiedra(p, respuestas, escena.id, v));
    setToque(n => n + 1);
  };
  return (
    <>
      <Cuenta>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length)}</Cuenta>
      {/* Siempre el alto de 2 renglones: las respuestas no se mueven de lugar entre frases */}
      <h2 key={escena.id} id="mp-frase" aria-live="polite" style={{ margin: "0 0 10px", minHeight: 50, display: "grid", placeItems: "center", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.3, textWrap: "balance", animation: `mlIn ${T.anim}` }}><span>“{escena.label}”</span></h2>
      <div role="radiogroup" aria-labelledby="mp-frase" className="mp-escala" style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {p.escala.map((o, i) => <Opcion key={`${escena.id}_${o.valor}`} on={elegida === o.valor} color={COLORES[i]} onClick={() => elegir(o.valor)}>{o.label}</Opcion>)}
      </div>
      <div style={{ marginTop: 11 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
