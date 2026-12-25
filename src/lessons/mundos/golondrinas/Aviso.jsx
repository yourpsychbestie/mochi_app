// Armar un aviso: qué pasa + cuándo vuelves. El globo se va llenando con lo que elige.
import React from "react";
import { avisoArmado } from "../../../logic/golondrinas";
import { Encabezado } from "../jacaranda/base";
import { C, Capa, Escena, FONDO, Golondrina, Imagen, LILA, PANDA } from "./dibujos";
import { Bandeja, Globo, NotaChica, Opcion, chico, conPareja } from "./base";

export default function Aviso({ p, respuestas, nombrePareja }) {
  const { que, cuando } = avisoArmado(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Escena corto={{ y0: 192, alto: 190 }} pared={{ color: C.azul, tejas: false }}>
        <Imagen src={PANDA.a} x={32} y={304} w={106} /><Imagen src={PANDA.b} x={250} y={304} w={106} />
        <Capa><g className="mg-flota"><Golondrina x={142} y={336} s={0.82} derecha /></g></Capa>
        <Globo x={14} abajo={276} w={146} punta={72} etiqueta={conPareja(p.dice, nombrePareja)}>{p.pide}</Globo>
        <Globo x={170} abajo={282} w={210} punta={132} color={C.amarillo} etiqueta={p.contestas} aria-live="polite">{`${que ? `${que.label}.` : "…"}\n${cuando?.frase || "…"}`}</Globo>
      </Escena>
    </>
  );
}
Aviso.fondo = FONDO.amarillo;
const Hilera = ({ id, titulo, opciones, colores, elegida, onElegir }) => (
  <>
    <div id={id} style={{ ...chico, fontSize: 14.5, margin: "8px 0 7px" }}>{titulo}</div>
    <div role="radiogroup" aria-labelledby={id} style={{ display: "flex", gap: 7 }}>
      {opciones.map((o, i) => <Opcion key={o.id} on={elegida === o.id} color={colores[i]} alto={44} onClick={() => onElegir(o.id)} style={{ flex: "1 1 auto", fontSize: "clamp(13px, 3.75vw, 15px)", paddingLeft: 4, paddingRight: 4 }}>{o.label}</Opcion>)}
    </div>
  </>
);
Aviso.Barra = ({ p, respuestas, setResp, nombrePareja }) => (
  <>
    <Bandeja ayuda={p.ayuda}>{p.bandeja}</Bandeja>
    <Hilera id="mg-que" titulo={p.queTitulo} opciones={p.que} colores={[C.amarillo, C.durazno, LILA]} elegida={respuestas.avisoQue} onElegir={avisoQue => setResp({ avisoQue })} />
    <Hilera id="mg-cuando" titulo={p.cuandoTitulo} opciones={p.cuando} colores={[C.verde, C.azul, "#F9B7C4"]} elegida={respuestas.avisoCuando} onElegir={avisoCuando => setResp({ avisoCuando })} />
    <NotaChica>{conPareja(p.nota, nombrePareja)}</NotaChica>
  </>
);
