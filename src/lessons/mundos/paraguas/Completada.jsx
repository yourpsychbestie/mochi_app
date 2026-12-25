// Al volver a abrir la semilla terminada: su paraguas y, cuando los dos terminaron, los dos paraguas.
// Solo se ve lo que le ayuda a cada quien; las nubes y el hábito siguen siendo privados.
import React from "react";
import { T, PrimaryButton } from "../../ui";
import { ayudasDe } from "../../../logic/paraguas";
import { conPareja, Encabezado, Pregunta, Recuadro } from "../puente/base";
import Escenario from "./Escenario";
import { COLOR_LETRERO, ParaguasConLetreros } from "./Ayuda";
import { C, Letrero, PANDA, Paraguas } from "./dibujos";

const Tarjeta = ({ titulo, ayudas, color, panda }) => (
  <section style={{ padding: "12px 14px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: color, display: "flex", alignItems: "center", gap: 14 }}>
    <svg viewBox="0 0 100 112" width="96" aria-hidden="true" style={{ flexShrink: 0, overflow: "visible" }}><Paraguas x={50} y={0} w={98} palo={150} /><image href={panda} x="26" y="36" width="48" height="76" /></svg>
    <div style={{ flex: 1, minWidth: 0 }}>
      <h2 style={{ margin: "0 0 8px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17, lineHeight: 1.2, overflowWrap: "anywhere" }}>{titulo}</h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>{ayudas.map((a, i) => <li key={a.id}><Letrero color={COLOR_LETRERO[i]} style={{ minHeight: 34, padding: "4px 8px" }}>{a.label}</Letrero></li>)}</ul>
    </div>
  </section>
);

export default function Completada({ config, mias, mochi, nombrePareja, onCerrar }) {
  const m = config.mochi, { mia, suya, abierto } = mochi;
  const ayudas = x => ayudasDe(config.pantallas.ayuda, x?.meAyuda);
  const marco = { onCerrar, boton: <PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton>, etiqueta: config.portada.etiqueta, fondo: "#FFEFB5" };
  if (!abierto) {
    return (
      <Escenario {...marco} barra={<><Pregunta>{conPareja(m.falta, nombrePareja)}</Pregunta><Recuadro>{m.nota}</Recuadro></>}>
        <div key="espera" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
          <Encabezado titulo={m.tituloEspera}>{conPareja(m.esperando, nombrePareja)}</Encabezado>
          <ParaguasConLetreros ayudas={ayudas(mias)} />
        </div>
      </Escenario>
    );
  }
  return (
    <Escenario {...marco}>
      <div key="abiertos" style={{ paddingBottom: 14 }}>
        <Encabezado titulo={m.titulo}>{m.abierto}</Encabezado>
        <img src={PANDA.corazon} alt="" style={{ display: "block", width: 150, margin: "10px auto 0" }} />
        <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          <Tarjeta titulo={conPareja(m.suya, nombrePareja)} ayudas={ayudas(suya)} color="#D6EAF7" panda={PANDA.suyo} />
          <Tarjeta titulo={m.tuya} ayudas={ayudas(mia)} color={C.papel} panda={PANDA.tu} />
          <Recuadro>{m.nota}</Recuadro>
        </div>
      </div>
    </Escenario>
  );
}
