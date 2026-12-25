// Al volver a abrir la semilla terminada: sus llamaditos y, cuando los dos terminaron, los de los dos.
// Solo se ven los llamaditos; el juego, el aviso y el hábito siguen siendo privados.
import React from "react";
import { PrimaryButton } from "../../ui";
import { textoListo } from "../../../logic/leccionFlow";
import { llamaditosDe } from "../../../logic/golondrinas";
import { Encabezado } from "../jacaranda/base";
import { C, EscenaNidoLleno, FONDO } from "./dibujos";
import Escenario from "./Escenario";
import { Alambre, Bandeja, NotaChica, conPareja, titulo } from "./base";

export default function Completada({ config, mias, mochi, nombrePareja, onCerrar }) {
  const m = config.mochi, p = config.pantallas.llamaditos;
  const marco = { onCerrar, etiqueta: config.portada.etiqueta, fondo: FONDO.durazno, boton: <PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton> };
  if (!mochi.abierto) {
    const lista = llamaditosDe(p, mias);
    return (
      <Escenario {...marco} barra={lista.length > 0 && <><Bandeja>{m.tuyos}</Bandeja><Alambre lista={lista} /></>}>
        <div key="espera" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
          <Encabezado titulo={m.tituloEspera}>{conPareja(m.esperando, nombrePareja)}</Encabezado>
          <EscenaNidoLleno />
        </div>
      </Escenario>
    );
  }
  // El momento solo existe si alguien lo compartió en la versión anterior
  const Tarjeta = ({ nombre, x, color }) => {
    const lista = llamaditosDe(p, x), momento = x.escuchado?.compartido && textoListo(x.escuchado.texto) ? x.escuchado.texto : null;
    return (
      <section style={{ overflow: "hidden", padding: "12px 16px 14px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: color }}>
        <h2 style={{ ...titulo(18.5), margin: "0 0 8px", textAlign: "center" }}>{nombre}</h2>
        {lista.length > 0 ? <Alambre lista={lista} /> : <NotaChica style={{ margin: 0 }}>{m.sinElegir}</NotaChica>}
        {momento && <NotaChica>{m.momento}<b style={{ ...titulo(16), display: "block", marginTop: 2, overflowWrap: "anywhere" }}>{momento}</b></NotaChica>}
      </section>
    );
  };
  return (
    <Escenario {...marco} barra={<><Bandeja>{m.platicarTitulo}</Bandeja><p style={{ ...titulo(17), margin: "-4px 0 6px", textAlign: "center" }}>{m.platicar}</p></>}>
      <div key="abiertos" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
        <Encabezado titulo={m.titulo}>{m.abierto}</Encabezado>
        <div style={{ width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          <Tarjeta nombre={conPareja(m.suyos, nombrePareja)} x={mochi.suya} color={C.amarillo} />
          <Tarjeta nombre={m.tuyos} x={mochi.mia} color="#D3E9F7" />
        </div>
        <EscenaNidoLleno minimo="130px" />
      </div>
    </Escenario>
  );
}
