import React from "react";
import { T } from "../../ui";
import { IMG } from "../../textos";
import { conNombre } from "../../componentes/base";
import { valor } from "../../../logic/leccionFlow";
import { armarFrase, nombreO } from "../../../logic/jacaranda";
import { C, Corazon, Escena, Liston, Lluvia } from "./dibujos";
import { Encabezado } from "./base";

export default function Final({ p, respuestas, nombrePareja }) {
  return (
    <>
      <Encabezado titulo={p.titulo}><span aria-live="polite">{conNombre(valor(p.subtitulo, respuestas), nombreO(nombrePareja))}</span></Encabezado>
      {/* El pasto baja un poco más: ahí se asoma la tarjeta del sobre */}
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", paddingBottom: ASOMA - 2, background: `linear-gradient(transparent calc(100% - ${ASOMA}px), ${C.verde} 0)` }}>
        <Escena copa="#A98BE0" flores={23} colorFlores={["#D9C8F7", "#EFE7FF", "#F9CFE0"]} tamFlor={25} pandas={IMG.corazon.src} pandasAncho={236}>
          {[[83, C.rosa], [195, C.amarillo], [307, C.azul]].map(([x, c]) => <Liston key={x} x={x} y={113} hilo={19} w={38} h={58} color={c} corazon={19} />)}
        </Escena>
        <Lluvia />
      </div>
    </>
  );
}
Final.fondo = C.cielo;

const ASOMA = 64; // lo que la tarjeta sube sobre el pasto
const linea = { stroke: C.linea, strokeWidth: 2.4, strokeLinejoin: "round" };
const Capa = ({ children }) => (
  <svg viewBox="0 0 330 172" width="100%" height="172" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }}>{children}</svg>
);

// La frase sale de un sobre abierto; si es larga, la tarjeta crece hacia arriba y el sobre se queda igual
Final.Barra = ({ p, respuestas, config, nombrePareja }) => (
  <div style={{ position: "relative", width: 330, maxWidth: "100%", margin: `-${ASOMA + 14}px auto 0`, paddingBottom: 56 }}>
    <Capa>
      <path d="M6 78L150 0Q165 -8 180 0L324 78Z" fill="#E98BA6" {...linea} />
      <rect x="6" y="76" width="318" height="70" fill="#E98BA6" />
    </Capa>
    <div style={{ position: "relative", margin: "0 24px", minHeight: 150, boxSizing: "border-box", padding: "12px 14px 40px", borderRadius: 16, border: `2.4px solid ${C.linea}`, background: C.amarillo, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, textAlign: "center" }}>
      <div style={{ fontSize: 14.5, color: C.tinta2, overflowWrap: "anywhere" }}>{conNombre(p.para, nombreO(nombrePareja))}</div>
      <div style={{ fontSize: armarFrase(config.pantallas.arma, respuestas).length > 80 ? 17 : 20, lineHeight: 1.22, marginTop: 5, overflowWrap: "anywhere", textWrap: "balance" }}>{armarFrase(config.pantallas.arma, respuestas)}</div>
    </div>
    <Capa><path d="M6 78L150 134Q165 140 180 134L324 78V158Q324 170 312 170H18Q6 170 6 158Z" fill={C.rosa} {...linea} /></Capa>
    <span aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: 15, width: 40, height: 40, marginLeft: -20, boxSizing: "border-box", borderRadius: "50%", border: `2.4px solid ${C.linea}`, background: "#fff", display: "grid", placeItems: "center" }}><Corazon ancho={19} /></span>
  </div>
);
