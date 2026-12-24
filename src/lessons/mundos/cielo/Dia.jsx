// El arco de su día: cada momento que ya cuidan prende su estrella.
import React from "react";
import { T } from "../../ui";
import { estadoEscenas } from "../../../logic/leccionFlow";
import { responder } from "../../../logic/cielo";
import { Encabezado } from "../jacaranda/base";
import { Arco, C, Capa, Flor, Imagen, Lienzo, Loma, MOMENTO, PANDA, lomita } from "./dibujos";
import { Cuenta, Pregunta, Respuestas, Texto, conPareja } from "./base";

export default function Dia({ p, respuestas }) {
  const { escena } = estadoEscenas(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo piso={lomita(448)} y0={186} alto={334} minimo="min(230px, 26vh)">
        <Arco escenas={p.escenas} valores={respuestas[p.campo]?.respuestas} actual={escena.id} />
        {p.escenas.map(e => { const m = MOMENTO[e.id], on = e.id === escena.id; return <span key={e.id} className="mz-letrero" style={{ position: "absolute", left: m.x - 45, top: m.y + (on ? 34 : 24), width: 90, textAlign: "center", color: m.claro || C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14.5, lineHeight: 1.2 }}>{e.label}</span>; })}
        <Loma y={448} />
        <Capa><Flor x={40} y={492} color={C.rosa} /><Flor x={82} y={476} color="#fff" /><Flor x={312} y={480} color={C.lila} /><Flor x={352} y={498} color={C.rosa} /></Capa>
        <Imagen src={PANDA.platicando} x={119} y={407} w={152} />
      </Lienzo>
    </>
  );
}
Dia.fondo = "#FFE3D3";
Dia.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  return (
    <>
      <Cuenta>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length).replace("{momento}", escena.momento)}</Cuenta>
      <Pregunta id="mz-dia">{escena.pregunta}</Pregunta>
      <Texto>{escena.ejemplo}</Texto>
      <Respuestas etiqueta="mz-dia" opciones={p.opciones} valor={elegida} onElegir={v => setResp(responder(p, respuestas, escena.id, v))} />
      <Texto style={{ marginTop: 11 }}>{conPareja(p.nota, nombrePareja)}</Texto>
    </>
  );
};
