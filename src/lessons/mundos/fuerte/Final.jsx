import React from "react";
import { T } from "../../ui";
import { valor } from "../../../logic/leccionFlow";
import { Encabezado, Nota } from "../jacaranda/base";
import { C, Cojin, Fuerte, Imagen, Lienzo, PANDA, PISO } from "./dibujos";

export default function Final({ p, respuestas }) {
  return (
    <>
      <Encabezado titulo={p.titulo}><span style={{ color: C.tinta }}>{valor(p.subtitulo, respuestas)}</span></Encabezado>
      <Lienzo piso={PISO} min="min(290px, 40vh)">
        <Fuerte prendidos={5} fiesta />
        <Imagen src={PANDA.corazon} x={83} y={384} w={224} />
        {p.cojines(respuestas).map((t, i) => <Cojin key={i} x={[38, 145, 252][i]} y={i === 1 ? 538 : 528} color={[C.amarillo, C.durazno, C.lila][i]}>{t}</Cojin>)}
      </Lienzo>
    </>
  );
}
Final.fondo = "#C9B3F2";
Final.Barra = ({ p, config }) => (
  <>
    <div style={{ padding: "11px 14px", borderRadius: 18, border: `2.3px solid ${C.linea}`, background: "#FDE0E8", textAlign: "center" }}>
      <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.25 }}>{config.textoHabito}</div>
      <div style={{ color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.yaEsta}</div>
    </div>
    <Nota>{p.nota}</Nota>
  </>
);
