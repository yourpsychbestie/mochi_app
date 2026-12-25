import React from "react";
import { C, Fiesta, Lienzo, NOTA } from "./dibujos";
import { Encabezado, letra, Pregunta, Recuadro, TarjetaRutina } from "./base";

export default function Final({ p }) {
  return <><Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado><Lienzo y0={176} alto={336}><Fiesta /></Lienzo></>;
}
Final.Barra = ({ p, mision, yaHecha }) => (
  <>
    <Pregunta>{p.planTitulo}</Pregunta>
    {mision && <TarjetaRutina texto={mision.texto} privado={[p.privado, mision.detalle].filter(Boolean).join(" · ")} color="#FDE0EA" />}
    {!yaHecha && <div style={{ width: "fit-content", margin: "10px auto 0", padding: "3px 18px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: C.verde, ...letra, fontSize: 16 }}>{p.premio}</div>}
    <Recuadro color={NOTA}>{p.nota}</Recuadro>
  </>
);
