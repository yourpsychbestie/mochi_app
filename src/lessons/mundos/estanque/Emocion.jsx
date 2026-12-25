import React from "react";
import { textoListo } from "../../../logic/leccionFlow";
import { Burbujitas, C, Capa, Charco, Hoja, Lienzo, NubeTexto, Ondas, Pasto, Prado, TARDE } from "./dibujos";
import { campo, Encabezado, Koi, Loto, Opcion, Panda, Pregunta, Privado, Rejilla } from "./base";

const COLORES = [C.rosa, C.azul, C.amarillo, C.durazno, C.lila, C.verde];

export default function Emocion({ p, respuestas }) {
  const o = p.opciones.find(x => x.id === respuestas[p.campo]);
  const texto = !o || o.sinRetro ? null : o.abreCampo && textoListo(respuestas[p.campoOtro]) ? respuestas[p.campoOtro] : o.label;
  return (
    <>
      <Encabezado largo titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={196} alto={316}>
        <Capa><Prado /><Charco x={14} y={372} w={246} h={128} /><Hoja cx={140} cy={424} w={70} /><Hoja cx={86} cy={468} w={50} /><Ondas en={[[80, 396]]} /><Pasto en={[[60, 330], [320, 488]]} /><Burbujitas x={203} y={291} /></Capa>
        <Loto x={30} y={412} w={44} /><Koi x={176} y={456} /><Panda x={226} y={300} w={154} /><NubeTexto key={texto} className="me-sale" aria-hidden="true" x={34} y={206} w={168} h={72} size={19} lineas={2}>{texto}</NubeTexto>
      </Lienzo>
    </>
  );
}
Emocion.fondo = TARDE;
Emocion.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo], o = p.opciones.find(x => x.id === v);
  const retro = o && !o.sinRetro ? p.retro.texto : null;
  return (
    <>
      <Pregunta id="me-emocion">{p.bandeja}</Pregunta>
      <p aria-live="polite" style={{ margin: "-6px 0 10px", minHeight: 40, display: "grid", placeItems: "center", textAlign: "center", color: retro ? C.fuerteTexto : C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.3, textWrap: "balance" }}>{retro || p.explica}</p>
      <Rejilla role="radiogroup" aria-labelledby="me-emocion">
        {p.opciones.map((x, i) => <Opcion key={x.id} alto={40} on={v === x.id} color={COLORES[i] || "#fff"} onClick={() => setResp({ [p.campo]: x.id })}><span style={{ fontSize: 15 }}>{x.label}</span></Opcion>)}
      </Rejilla>
      {o?.abreCampo && <input value={respuestas[p.campoOtro] || ""} onChange={e => setResp({ [p.campoOtro]: e.target.value })} maxLength={p.maxOtro} aria-label={p.otroTitulo} placeholder={p.otroTitulo} style={{ ...campo, marginTop: 10 }} />}
      <div style={{ marginTop: 10 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
