import React from "react";
import { T } from "../../ui";
import { IMG } from "../../textos";
import { valor } from "../../../logic/leccionFlow";
import { armarFrase } from "../../../logic/jacaranda";
import { C, Escena, Liston, Lluvia } from "./dibujos";
import { Encabezado, Nota } from "./base";

export default function Final({ p, respuestas }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{valor(p.subtitulo, respuestas)}</Encabezado>
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column" }}>
        <Escena copa="#A98BE0" flores={23} colorFlores={["#D9C8F7", "#EFE7FF", "#F9CFE0"]} tamFlor={25} pandas={IMG.corazon.src} pandasAncho={236}>
          {[[83, C.rosa], [195, C.amarillo], [307, C.azul]].map(([x, c]) => <Liston key={x} x={x} y={113} hilo={19} w={38} h={58} color={c} corazon={19} />)}
        </Escena>
        <Lluvia />
      </div>
    </>
  );
}
Final.fondo = C.cielo;
Final.Barra = ({ p, respuestas, config }) => (
  <>
    <div style={{ padding: "13px 16px", borderRadius: 18, border: `2.4px solid ${C.linea}`, background: C.amarillo, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.35, textAlign: "center", overflowWrap: "anywhere" }}>{armarFrase(config.pantallas.arma, respuestas)}</div>
    <Nota>{p.nota}</Nota>
  </>
);
