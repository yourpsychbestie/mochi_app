// Al volver a abrir la semilla terminada: los valores de los dos (los de su pareja, solo cuando los dos terminaron),
// las preguntas para platicar, lo que escribió para los 5 años (privado) y «Practicar defusión».
import React from "react";
import { T, PrimaryButton, SecondaryButton } from "../../ui";
import { opcionesElegidas, textoListo } from "../../../logic/leccionFlow";
import Escenario from "./Escenario";
import { C, Capa, Charco, Lienzo, Pasto, Prado, Sol, SOL } from "./dibujos";
import { Abrazo, conPareja, Encabezado, Koi, Loto, Privado, Sauce } from "./base";
import { Valores } from "./MiBrujula";

const Seccion = ({ titulo, children, color = C.papel }) => (
  <section style={{ padding: "12px 0 14px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: color }}>
    <h2 style={{ margin: 0, padding: "0 12px", textAlign: "center", textWrap: "balance", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.2 }}>{titulo}</h2>{children}
  </section>
);
const parrafo = { margin: "9px 0 0", padding: "0 16px", textAlign: "center", fontSize: 16, fontWeight: 700, lineHeight: 1.4, overflowWrap: "anywhere", whiteSpace: "pre-line" };

export default function Completada({ config, mias, suya, estado, nombrePareja, onPracticar, onCerrar }) {
  const c = config.completada, p = config.pantallas.brujula;
  const mios = opcionesElegidas(p, mias), suyos = suya ? opcionesElegidas(p, suya) : [];
  return (
    <Escenario onCerrar={onCerrar} etiqueta={config.portada.etiqueta} fondo={SOL} boton={<PrimaryButton onClick={onCerrar}>{config.mochi.boton}</PrimaryButton>}>
      <div key="completada" style={{ paddingBottom: 8 }}>
        <Encabezado titulo={config.portada.titulo}>{estado}</Encabezado>
        <div style={{ height: 230, display: "flex", margin: "8px 16px 0", borderRadius: 20, overflow: "hidden", border: `2.2px solid ${C.linea}`, background: "#CFE4F4" }}>
          <Lienzo y0={206} alto={300} minimo={226}><Capa><Sol x={-20} y={240} /><Prado /><Charco x={24} y={424} w={342} h={74} /><Pasto en={[[44, 370], [336, 396]]} /></Capa><Sauce x={262} y={212} w={124} /><Loto x={70} y={440} /><Loto x={262} y={448} /><Koi x={180} y={446} /><Abrazo x={96} y={282} /></Lienzo>
        </div>
        <div style={{ padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          {suyos.length > 0 && <Seccion titulo={conPareja(c.bloques[0].titulo, nombrePareja)} color="#FDE0EA"><Valores valores={suyos} /></Seccion>}
          {mios.length > 0 && <Seccion titulo={p.titulo}><Valores valores={mios} /></Seccion>}
          <Seccion titulo={c.platicar.tituloMundo} color="#E3D7FA">{c.platicar.preguntas.map(q => <p key={q} style={parrafo}>{q}</p>)}</Seccion>
          {textoListo(mias.cincoAnos) && <Seccion titulo={config.pantallas.cincoAnos.titulo}><p style={parrafo}>{mias.cincoAnos}</p><div style={{ marginTop: 9 }}><Privado>{c.notaPrivada}</Privado></div></Seccion>}
          <SecondaryButton onClick={onPracticar}>{c.practicar.boton}</SecondaryButton>
        </div>
      </div>
    </Escenario>
  );
}
