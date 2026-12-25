// MUESTRA (25 dic 2026), sin aprobar: final de la Semilla 1 con "Mándaselo ahora". No entra en la app publicada.
import "../../src/fonts";
import React from "react";
import { createRoot } from "react-dom/client";
import { T } from "../../src/lessons/ui";
import { IMG } from "../../src/lessons/textos";
import Escenario from "../../src/lessons/mundos/jacaranda/Escenario";
import { C, Corazon, Escena, Liston, Lluvia } from "../../src/lessons/mundos/jacaranda/dibujos";
import { Encabezado } from "../../src/lessons/mundos/jacaranda/base";

const linea = { stroke: C.linea, strokeWidth: 2.4, strokeLinejoin: "round" };
const letra = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };

// La frase sale de un sobre abierto
const Sobre = () => (
  <div style={{ position: "relative", height: 206, width: 330, maxWidth: "100%", margin: "-64px auto 0" }}>
    <svg viewBox="0 0 330 206" width="100%" height="206" aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d="M6 112L150 34Q165 26 180 34L324 112Z" fill="#E98BA6" {...linea} />
      <rect x="6" y="110" width="318" height="70" fill="#E98BA6" />
    </svg>
    <div style={{ position: "absolute", left: 24, right: 24, top: 0, height: 150, boxSizing: "border-box", padding: "12px 14px", borderRadius: 16, border: `2.4px solid ${C.linea}`, background: C.amarillo, textAlign: "center", ...letra }}>
      <div style={{ fontSize: 14.5, color: C.tinta2 }}>Para Beto</div>
      <div style={{ fontSize: 20, lineHeight: 1.22, marginTop: 5, textWrap: "balance" }}>Me encanta cuando te ríes conmigo porque me da calma</div>
    </div>
    <svg viewBox="0 0 330 206" width="100%" height="206" aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d="M6 112L150 168Q165 174 180 168L324 112V192Q324 204 312 204H18Q6 204 6 192Z" fill={C.rosa} {...linea} />
    </svg>
    <span style={{ position: "absolute", left: "50%", top: 151, width: 40, height: 40, marginLeft: -20, boxSizing: "border-box", borderRadius: "50%", border: `2.4px solid ${C.linea}`, background: "#fff", display: "grid", placeItems: "center" }}><Corazon ancho={19} /></span>
  </div>
);

const Botones = () => (
  <>
    <button type="button" className="ml-press ml-primario" style={{ width: "100%", border: "none", color: "#fff", fontWeight: 800 }}>Mandar por WhatsApp</button>
    <button type="button" className="ml-press" style={{ width: "100%", minHeight: 44, marginTop: 10, border: "none", background: "none", fontSize: 17, ...letra, color: "#6B4FB0" }}>Mejor se la digo después</button>
  </>
);

await document.fonts.ready;
createRoot(document.getElementById("raiz")).render(
  <Escenario etiqueta="Semilla no.1" onCerrar={() => {}} barra={<Sobre />} boton={<Botones />}>
    <Encabezado titulo="¡Tu jacaranda floreció!">Tu frase ya está lista. ¿Se la mandas a Beto?</Encabezado>
    <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", paddingBottom: 62, background: `linear-gradient(transparent calc(100% - 64px), ${C.verde} 0)` }}>
      <Escena copa="#A98BE0" flores={23} colorFlores={["#D9C8F7", "#EFE7FF", "#F9CFE0"]} tamFlor={25} pandas={IMG.corazon.src} pandasAncho={236}>
        {[[83, C.rosa], [195, C.amarillo], [307, C.azul]].map(([x, c]) => <Liston key={x} x={x} y={113} hilo={19} w={38} h={58} color={c} corazon={19} />)}
      </Escena>
      <Lluvia />
    </div>
  </Escenario>
);
