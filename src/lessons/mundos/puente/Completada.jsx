// Al volver a abrir la semilla terminada: su puente y, cuando los dos terminaron, los dos puentes.
// Solo se ven las tablas; el resultado y el gesto siguen siendo privados.
import React from "react";
import { T, PrimaryButton } from "../../ui";
import { tablasDe } from "../../../logic/puente";
import Escenario from "./Escenario";
import { C, COLOR_TABLA, PANDA, Puente } from "./dibujos";
import { conPareja, Encabezado, Pregunta, Recuadro } from "./base";

// Un puente visto de frente: dos cuerdas y sus tablas
const Puentecito = ({ titulo, tablas, color }) => (
  <section style={{ padding: "12px 14px 14px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: color }}>
    <h2 style={{ margin: "0 0 10px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.2 }}>{titulo}</h2>
    <ul style={{ position: "relative", listStyle: "none", margin: 0, padding: "7px 0", display: "flex", flexDirection: "column", gap: 7 }}>
      {["16%", "84%"].map(x => <li key={x} aria-hidden="true" style={{ position: "absolute", left: x, top: 0, bottom: 0, width: 7, marginLeft: -3.5, background: "#8D6240" }} />)}
      {tablas.map((t, i) => <li key={t.id} style={{ position: "relative", minHeight: 38, boxSizing: "border-box", padding: "6px 10px", display: "grid", placeItems: "center", borderRadius: 10, border: `2.2px solid ${C.linea}`, background: COLOR_TABLA[i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16 }}>{t.label}</li>)}
    </ul>
  </section>
);

export default function Completada({ config, mias, mochi, nombrePareja, onCerrar }) {
  const m = config.mochi, { mia, suya, abierto } = mochi;
  const tablas = x => tablasDe(config.pantallas.calma, x?.meAyuda);
  const marco = { onCerrar, boton: <PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton>, etiqueta: config.portada.etiqueta, fondo: "#FFD3DC" };
  if (!abierto) {
    return (
      <Escenario {...marco} barra={<><Pregunta>{conPareja(m.falta, nombrePareja)}</Pregunta><Recuadro>{m.nota}</Recuadro></>}>
        <div key="espera" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
          <Encabezado titulo={m.tituloEspera}>{conPareja(m.esperando, nombrePareja)}</Encabezado>
          <Puente tablas={tablas(mias)} nombre={conPareja("{pareja}", nombrePareja)} />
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
          <Puentecito titulo={conPareja(m.suya, nombrePareja)} tablas={tablas(suya)} color="#D9F1F4" />
          <Puentecito titulo={m.tuya} tablas={tablas(mia)} color={C.papel} />
          <Recuadro>{m.nota}</Recuadro>
        </div>
      </div>
    </Escenario>
  );
}
