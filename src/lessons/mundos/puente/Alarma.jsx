// Dani no contesta: qué le pasa a quien espera. Se puede tocar todo lo que sienta.
import React from "react";
import { T } from "../../ui";
import { alternarOpcion } from "../../../logic/leccionFlow";
import { soloSigue } from "../../../logic/puente";
import { C, Capa, Imagen, Lienzo, Loma, PANDA } from "./dibujos";
import { conPareja, EncabezadoNoche, Opcion, Pregunta, Recuadro, Rejilla } from "./base";

const COLORES = [C.rosa, C.durazno, C.amarillo, C.azul, C.lila, C.verde];
const letra = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };

export default function Alarma({ p, nombrePareja }) {
  return (
    <>
      <EncabezadoNoche titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</EncabezadoNoche>
      <Lienzo y0={176} alto={320} minimo="min(210px, 50vh - 200px)">
        <Capa>
          {[[24, 200], [120, 216], [18, 264], [300, 186], [350, 232]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="2.4" ry="3.4" fill="#FFF3C4" />)}
          <circle cx="341" cy="202" r="19" fill={C.amarillo} {...{ stroke: C.linea, strokeWidth: 2.2 }} />
          <Loma y={424} color="#8F74D1" />
          <g stroke="#FF9F7C" strokeWidth="5"><path d="M283 256L292 265M374 256L365 265M274 284H286M371 284H383" /></g>
          <g transform="translate(297 258)"><g className="mp-suena">
            <circle cx="32" cy="61" r="6" fill="#FF9F7C" stroke={C.linea} strokeWidth="2.2" />
            <path d="M32 0C18 0 13 11 13 24C13 40 8 45 2 52H62C56 45 51 40 51 24C51 11 46 0 32 0Z" fill={C.amarillo} stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" />
          </g></g>
        </Capa>
        <div style={{ position: "absolute", left: 122, top: 180, width: 150, height: 292, boxSizing: "border-box", borderRadius: 24, border: `7px solid ${C.linea}`, background: C.papel, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "flex-end", ...letra }}>
          <div style={{ width: "100%", padding: "9px 6px", boxSizing: "border-box", background: C.lila, textAlign: "center", fontSize: 16, lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{conPareja("{pareja}", nombrePareja)}</div>
          {p.mensajes.map(m => (
            <div key={m.hora} style={{ margin: "11px 9px 0", textAlign: "center" }}>
              <span style={{ display: "block", padding: "5px 11px", borderRadius: 12, background: C.rosa, fontSize: 15, lineHeight: 1.3 }}>{m.texto}</span>
              <span style={{ fontFamily: T.font, fontSize: 12.5, color: C.tinta2 }}>{m.hora}</span>
            </div>
          ))}
          <span style={{ alignSelf: "center", marginTop: 14, padding: "3px 12px", borderRadius: 14, border: `2px solid ${C.lila}`, background: "#fff", fontSize: 14 }}>{p.sinRespuesta}</span>
        </div>
        <Imagen src={PANDA.tu} x={28} y={374} w={74} />
      </Lienzo>
    </>
  );
}
Alarma.fondo = "#5A4A9A";
Alarma.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const v = respuestas[p.campo] || [];
  return (
    <>
      <Pregunta id="mp-alarma" nota={p.instruccion}>{p.bandeja}</Pregunta>
      <Rejilla role="group" aria-labelledby="mp-alarma">
        {p.opciones.map((o, i) => <Opcion key={o.id} rol="checkbox" on={v.includes(o.id)} color={COLORES[i]} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })}>{o.label}</Opcion>)}
      </Rejilla>
      {/* Alto fijo: el botón no brinca cuando aparece la explicación */}
      <div aria-live="polite" style={{ minHeight: 69 }}>{v.length > 0 && <Recuadro>{conPareja(soloSigue(v) ? p.explicaSigo : p.explica, nombrePareja)}</Recuadro>}</div>
    </>
  );
};
