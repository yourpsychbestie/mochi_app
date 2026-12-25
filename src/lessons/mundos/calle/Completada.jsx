// Al volver a abrir la semilla terminada: "Mis ventanitas", lo que necesita cada quien al abrirse (lo de su pareja,
// solo cuando los dos terminaron) y las preguntas para platicar.
// Una enviada solo dice "Enviada" mientras no haya respuesta: nunca "visto" ni "leído". "Ocultar" no borra ni avisa.
import React from "react";
import { PrimaryButton } from "../../ui";
import { suyaVisible } from "../../../logic/leccionFlow";
import Escenario from "./Escenario";
import { C, Lienzo, Mini, NOTA, Tres } from "./dibujos";
import { ConCorazon, conPareja, Encabezado, letra, Texto } from "./base";
import { LoQueNecesita } from "./Elegir";

const boton = { minHeight: 44, minWidth: 44, padding: "0 4px", border: "none", background: "transparent", color: C.tinta2, fontSize: 14.5, fontWeight: 700, cursor: "pointer", flexShrink: 0 };

export const Tarjeta = ({ t, v, nombrePareja, onOcultar }) => {
  const dijo = v.enviada && t.respuestas.find(o => o.id === v.respuesta)?.label;
  return (
    <li style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 8px 7px 10px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: v.enviada ? "#FFF0B8" : "#fff" }}>
      <Mini ab={v.enviada ? 1 : 0} size={50} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ ...letra, fontSize: 16, lineHeight: 1.3, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{v.texto}</div>
        <div style={{ marginTop: 2, color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.35 }}>
          {[t.profundidad.find(o => o.id === v.profundidad)?.label, dijo ? null : v.enviada ? t.enviada : t.soloParaMi].filter(Boolean).join(" · ")}
          {dijo && <span style={{ display: "block", color: C.tinta }}>{conPareja(t.respondio, nombrePareja)}: <ConCorazon>{dijo}</ConCorazon></span>}
        </div>
      </div>
      <button type="button" onClick={() => onOcultar(v.id)} aria-label={t.ocultarAria} style={boton}>{t.ocultar}</button>
    </li>
  );
};

export default function Completada({ config, mias, suya, estado, nombreYo, nombrePareja, ventanitas, onAbrirVentanita, onCerrar }) {
  const c = config.completada, t = c.ventanitas, p = config.pantallas[c.bloques[0].pantalla], lista = ventanitas?.lista || [];
  return (
    <Escenario onCerrar={onCerrar} etiqueta={config.portada.etiqueta} boton={ventanitas ? <PrimaryButton onClick={onAbrirVentanita}>{t.abrir.boton}</PrimaryButton> : <PrimaryButton onClick={onCerrar}>{config.mochi.boton}</PrimaryButton>}
      barra={(
        <>
          {lista.length > 0
            ? <ul style={{ listStyle: "none", margin: "0 0 12px", padding: 0, display: "flex", flexDirection: "column", gap: 9 }}>{lista.map(v => <Tarjeta key={v.id} t={t} v={v} nombrePareja={nombrePareja} onOcultar={ventanitas.onOcultar} />)}</ul>
            : <div style={{ marginBottom: 14 }}><Texto>{t.vacia}</Texto></div>}
          {estado && <div style={{ marginBottom: 12 }}><Texto>{estado}</Texto></div>}
          {suya && <LoQueNecesita p={p} nombre={nombrePareja} elegidas={suyaVisible(p, mias, suya)} />}
          <LoQueNecesita p={p} nombre={nombreYo} elegidas={mias[p.campo]} color={C.rosa} />
          <section style={{ padding: "12px 13px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: NOTA }}>
            <h2 style={{ ...letra, margin: "0 0 7px", textAlign: "center", fontSize: 18.5, lineHeight: 1.2 }}>{c.platicar.tituloMundo}</h2>
            {c.platicar.preguntas.map(q => <p key={q} style={{ margin: "0 0 7px", textAlign: "center", fontSize: 16, fontWeight: 700, lineHeight: 1.4, textWrap: "balance" }}>{q}</p>)}
          </section>
        </>
      )}>
      <div key="completada" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}><Encabezado titulo={t.titulo}>{t.explica}</Encabezado><Lienzo y0={186} alto={326}><Tres /></Lienzo></div>
    </Escenario>
  );
}
