// La brújula: de 1 a 3 valores. La aguja se mueve con cada uno (solo es adorno: ninguna respuesta apunta "mejor").
import React from "react";
import { T } from "../../ui";
import { alternarOpcion, opcionDesactivada, opcionesElegidas } from "../../../logic/leccionFlow";
import { Brujula, C, Capa, Charco, CIELO, Hoja, Lienzo, Nube, Ondas, Pasto, PASTO, Picado, Prado } from "./dibujos";
import { Abrazo, conPareja, Encabezado, Koi, Loto, Opcion, Panda, Pregunta, Rejilla, Texto } from "./base";

const COLORES = [C.rosa, C.azul, C.amarillo, C.durazno, C.lila, C.verde];
const elegidos = (p, r) => (Array.isArray(r[p.campo]) ? r[p.campo] : []);

export default function MiBrujula({ p, respuestas }) {
  const v = elegidos(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={184} alto={328}>
        <Capa><Nube x={250} y={190} /><Prado /><Charco x={14} y={384} w={256} h={118} /><Hoja cx={134} cy={446} w={150} /><Brujula cx={130} cy={350} r={74} giro={v.reduce((s, id) => s + 40 + p.opciones.findIndex(o => o.id === id) * 36, 0)} /><Ondas en={[[200, 484]]} /><Pasto en={[[320, 488]]} /></Capa>
        <Loto x={204} y={430} w={44} /><Koi x={32} y={430} /><Panda x={230} y={304} />
      </Lienzo>
    </>
  );
}
MiBrujula.fondo = CIELO;
MiBrujula.notaPropia = true; // quién lo verá se dice en la bandeja
MiBrujula.Barra = ({ p, respuestas, setResp, config, nombrePareja, suyas }) => {
  const v = elegidos(p, respuestas);
  return (
    <>
      <div style={{ position: "relative" }}><Pregunta id="me-valores">{p.bandeja}</Pregunta>
        <span aria-live="polite" style={{ position: "absolute", right: 0, top: 2, color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.contador.replace("{n}", v.length).replace("{max}", p.max)}</span></div>
      <Rejilla role="group" aria-labelledby="me-valores">
        {p.opciones.map((o, i) => <Opcion key={o.id} rol="checkbox" alto={38} on={v.includes(o.id)} disabled={opcionDesactivada(p, v, o.id)} color={COLORES[i % 6]} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })}><span style={{ fontSize: 15 }}>{o.label}</span></Opcion>)}
      </Rejilla>
      <Texto aria-live="polite">{v.length && !suyas ? conPareja(config.mochi.esperando, nombrePareja) : p.nota}</Texto>
    </>
  );
};

export const Valores = ({ valores }) => (
  <ul style={{ listStyle: "none", margin: "12px 0 0", padding: "0 16px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 9 }}>
    {valores.map((o, i) => <li key={o.id} className="me-sale" style={{ padding: "6px 20px", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: COLORES[i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18 }}>{o.label}</li>)}
  </ul>
);
// Los dos ya contestaron: los valores de su pareja
MiBrujula.Juntas = function Juntas({ p, suya, nombrePareja }) {
  return (
    <>
      <Encabezado titulo={conPareja(p.mochi.titulo, nombrePareja)} />
      <Valores valores={opcionesElegidas(p, { [p.campo]: suya })} />
      <Lienzo y0={176} alto={344}><Capa><Picado /><Prado /><Charco x={24} y={430} w={342} h={74} /><Pasto en={[[46, 370], [340, 380]]} /></Capa><Loto x={64} y={446} /><Loto x={276} y={448} /><Koi x={184} y={452} /><Abrazo /></Lienzo>
    </>
  );
};
MiBrujula.Juntas.ancho = true;
MiBrujula.Juntas.fondo = `linear-gradient(${CIELO} calc(100% - 160px), ${PASTO} 0)`;
