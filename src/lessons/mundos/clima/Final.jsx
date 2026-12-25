import React from "react";
import { T } from "../../ui";
import { Arcoiris, C, Capa, Flores, Lienzo, NOTA, Nube, Panda, Prado, Sol, SOL } from "./dibujos";
import { Encabezado, Pregunta, Recuadro, TarjetaRutina } from "./base";

export default function Final({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo y0={164} alto={348}>
        <Capa><Arcoiris /><Sol x={24} y={180} d={42} r={13} /><Nube x={304} y={214} w={72} /><Prado /><Flores en={[[24, 400, C.lila], [350, 410, "#fff"]]} /></Capa>
        <Panda id="celebrando" x={70} piso={502} w={250} />
      </Lienzo>
    </>
  );
}
Final.fondo = SOL;
Final.Barra = ({ p, mision, yaHecha }) => (
  <>
    <Pregunta>{p.planTitulo}</Pregunta>
    {mision && <TarjetaRutina texto={mision.texto} privado={[p.privado, mision.detalle].filter(Boolean).join(" · ")} color="#FDE0EA" />}
    {!yaHecha && <div style={{ width: "fit-content", margin: "10px auto 0", padding: "3px 18px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: C.verde, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16 }}>{p.premio}</div>}
    <Recuadro color={NOTA}>{p.nota}</Recuadro>
  </>
);
