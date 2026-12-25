// Al volver a abrir la semilla terminada: el plan de los dos, «Respirar ahora», STOP y TIPP para consultar,
// las preguntas para platicar y lo privado de quien la abre. Lo de su pareja, solo cuando los dos terminaron.
import React from "react";
import { T, PrimaryButton, SecondaryButton } from "../../ui";
import { sinEmoji } from "../../../logic/mundos";
import { suyaVisible } from "../../../logic/leccionFlow";
import Escenario from "./Escenario";
import { Arcoiris, C, Capa, Flores, Lienzo, NOTA, Nube, Panda, Prado, SOL } from "./dibujos";
import { Encabezado, Letras, Privado } from "./base";
import { PlanJunto } from "./Plan";

const Seccion = ({ titulo, nota, children, color = C.papel }) => (
  <section style={{ padding: "12px 13px 14px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: color }}>
    <h2 style={{ margin: "0 0 9px", textAlign: "center", textWrap: "balance", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.2 }}>{titulo}</h2>
    {nota && <p style={{ margin: "-6px 0 9px", textAlign: "center", color: C.tinta2, fontSize: 15, fontWeight: 700 }}>{nota}</p>}{children}
  </section>
);
const parrafo = { margin: "0 0 8px", textAlign: "center", fontSize: 16, fontWeight: 700, lineHeight: 1.4 };

export default function Completada({ config, mias, suya, estado, nombreYo, nombrePareja, onElegirPalabra, onPracticar, onCerrar }) {
  const c = config.completada, p = config.pantallas[c.plan.pantalla];
  const hayPlan = mias.meAyuda?.length || mias.palabraPropuesta;
  const propias = c.propias.map(id => config.pantallas[id]).map(x => [x, x.opciones.find(o => o.id === mias[x.campo])]).filter(([, o]) => o);
  return (
    <Escenario onCerrar={onCerrar} etiqueta={config.portada.etiqueta} fondo={SOL} boton={<PrimaryButton onClick={onCerrar}>{config.mochi.boton}</PrimaryButton>}>
      <div key="completada" style={{ paddingBottom: 8 }}>
        <Encabezado titulo={config.portada.titulo}>{estado}</Encabezado>
        <div style={{ height: 230, display: "flex", margin: "8px 16px 0", borderRadius: 20, overflow: "hidden", border: `2.2px solid ${C.linea}`, background: "#CFE4F4" }}>
          <Lienzo y0={186} alto={286} minimo={226}><Capa><Arcoiris y={344} cielo="#CFE4F4" /><Nube x={6} y={214} w={72} /><Nube x={312} y={214} w={72} /><Prado /><Flores en={[[24, 390, C.rosa], [350, 390, C.lila]]} /></Capa><Panda id="portada" x={65} piso={464} w={260} /></Lienzo>
        </div>
        <div style={{ padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          {hayPlan && <Seccion titulo={p.mochi.titulo}><PlanJunto p={p} mias={mias} suya={suya ? suyaVisible(p, mias, suya) : null} nombreYo={nombreYo} nombrePareja={nombrePareja} onElegir={onElegirPalabra} /></Seccion>}
          <SecondaryButton onClick={onPracticar}>{c.practicar.boton}</SecondaryButton>
          {c.consulta.map(x => <Seccion key={x.titulo} titulo={sinEmoji(x.titulo)} nota={x.subtitulo}><Letras letras={x.letras} /></Seccion>)}
          <Seccion titulo={c.platicar.tituloMundo} color={NOTA}>{c.platicar.preguntas.map(q => <p key={q} style={parrafo}>{q}</p>)}</Seccion>
          {propias.map(([x, o]) => <Seccion key={x.campo} titulo={x.titulo}><p style={parrafo}>{o.label.split(" · ").pop()}</p><Privado>{c.notaPrivada}</Privado></Seccion>)}
        </div>
      </div>
    </Escenario>
  );
}
