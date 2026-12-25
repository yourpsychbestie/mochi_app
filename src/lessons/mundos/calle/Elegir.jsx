// Elegir varias: ¿Qué te frena? (privado) y lo que necesito cuando me abro (se comparte cuando los dos contestan).
import React from "react";
import { alternarOpcion, opcionDesactivada } from "../../../logic/leccionFlow";
import { C, Lienzo, Una, Ventanal } from "./dibujos";
import { COLORES, conPareja, Encabezado, letra, Opcion, Privado, Rejilla, Texto } from "./base";

const Chips = ({ p, respuestas, setResp, colores = COLORES }) => {
  const v = Array.isArray(respuestas[p.campo]) ? respuestas[p.campo] : [];
  return (
    <>
      <Rejilla role="group" aria-label={p.titulo}>
        {p.opciones.map((o, i) => <Opcion key={o.id} rol="checkbox" ancha={p.opciones.length % 2 === 1 && i === p.opciones.length - 1} alto={46} on={v.includes(o.id)} disabled={opcionDesactivada(p, v, o.id)} color={colores[i]} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })}><span style={{ fontSize: 15 }}>{o.label}</span></Opcion>)}
      </Rejilla>
      <Texto aria-live="polite">{p.contador.replace("{n}", v.length).replace("{max}", p.max)}</Texto>
    </>
  );
};

// Entre más cosas te frenan, más cerrada la ventana; con "Nada" se abre
export function Frenos({ p, respuestas }) {
  const v = respuestas[p.campo] || [];
  return <><Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado><Lienzo y0={206} alto={306}><Una ventana={{ panda: "b", ab: v.includes("nada") ? 1 : 0.6 - v.length * 0.12 }} /></Lienzo></>;
}
Frenos.Barra = x => <><Chips {...x} /><div style={{ marginTop: 10 }}><Privado>{x.p.privado}</Privado></div></>;

export function Necesito({ p }) {
  return <><Encabezado largo titulo={p.titulo}>{p.ayuda}</Encabezado><Lienzo y0={216} alto={296}><Ventanal /></Lienzo></>;
}
Necesito.notaPropia = true; // quién lo verá se dice en la bandeja
Necesito.Barra = x => (
  <>
    <Chips {...x} colores={[C.rosa, C.amarillo, C.azul, C.verde, C.lila]} />
    <Texto aria-live="polite">{x.respuestas[x.p.campo]?.length && !x.suyas ? conPareja(x.config.mochi.esperando, x.nombrePareja) : x.p.nota}</Texto>
  </>
);

// Lo que necesita alguien cuando se abre
export const LoQueNecesita = ({ p, nombre, elegidas, color = C.azul }) => {
  const lista = (elegidas || []).map(id => p.opciones.find(o => o.id === id)?.label).filter(Boolean);
  return lista.length > 0 && (
    <div style={{ marginBottom: 10, padding: "10px 14px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: color, textAlign: "center", overflowWrap: "anywhere" }}>
      <span style={{ display: "block", color: C.tinta, fontSize: 15, fontWeight: 700 }}>{conPareja(p.mochi.titulo, nombre)}</span>
      {lista.map(t => <span key={t} style={{ display: "block", ...letra, fontSize: 17, lineHeight: 1.3 }}>{t}</span>)}
    </div>
  );
};
Necesito.Juntas = function Juntas({ p }) {
  return <><Encabezado titulo={p.mochi.juntos} /><Lienzo y0={206} alto={306}><Ventanal /></Lienzo></>;
};
Necesito.Juntas.Barra = ({ p, respuestas, suya, nombreYo, nombrePareja }) => <><LoQueNecesita p={p} nombre={nombrePareja} elegidas={suya} /><LoQueNecesita p={p} nombre={nombreYo} elegidas={respuestas[p.campo]} color={C.rosa} /></>;
