// Tres malos días. Según lo que contesta, el paraguas se queda de su lado o los tapa a los dos. Nada se marca como malo.
import React, { useEffect, useRef } from "react";
import { estadoEscenas } from "../../../logic/leccionFlow";
import { responderAguacero, tapaALosDos } from "../../../logic/paraguas";
import { conPareja, Cuenta, Opcion, Pregunta, Texto } from "../puente/base";
import { C, Campo, Capa, Charco, Imagen, Lluvia, NubeG, PANDA, Paraguas, Pastilla, Piso, Titulo } from "./dibujos";

const COLORES = [C.azul, C.amarillo, C.lila];
const GOTAS = [[30, 250], [58, 262], [100, 240], [134, 232], [262, 234], [334, 250], [364, 264], [40, 312], [22, 356], [368, 326], [334, 368], [52, 398], [372, 412], [20, 420]];
const SOBRE_DANI = [[112, 322], [140, 306], [168, 326], [98, 366]];

export default function Aguacero({ p, respuestas, nombrePareja }) {
  const { escena, elegida } = estadoEscenas(p, respuestas);
  const dos = tapaALosDos(escena, elegida);
  return (
    <>
      <Titulo p={p} nombre={nombrePareja}>{escena.llega}</Titulo>
      <Campo minimo="min(200px, 25vh)" corto={{ y0: 238, alto: 270 }}>
        <Capa>
          <NubeG x={22} y={186} w={94} /><NubeG x={154} y={180} color="#fff" /><NubeG x={276} y={188} w={94} />
          <Lluvia gotas={GOTAS} /><Piso /><Charco x={58} y={488} /><Charco x={334} y={492} rx={28} />
          <g className="mg-mueve" style={{ transform: dos ? "translate(195px, 244px) scale(1)" : "translate(247px, 284px) scale(.52)" }}>
            <g key={dos ? "dos" : `${escena.id}_${elegida}`} className={elegida && !dos ? "mg-tiembla" : undefined}><Paraguas w={260} palo={218} /></g>
          </g>
        </Capa>
        <Imagen src={PANDA.suyo} x={108} y={364} w={76} /><Imagen src={PANDA.tu} x={207} y={364} w={76} />
        {!dos && <Capa><Lluvia gotas={SOBRE_DANI} /></Capa>}
        <Pastilla x={46} y={440}>{conPareja("{pareja}", nombrePareja)}</Pastilla><Pastilla x={294} y={440}>Tú</Pastilla>
      </Campo>
    </>
  );
}
Aguacero.fondo = "#B9D8EE";
Aguacero.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  const op = escena.opciones.find(o => o.id === elegida);
  // En teléfonos bajitos, lo que pasó se asoma sin tener que buscarlo
  const retro = useRef(null);
  useEffect(() => { if (elegida) retro.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [elegida]);
  return (
    <>
      <Cuenta>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length)}</Cuenta>
      <Pregunta id="mg-aguacero" nota={p.instruccion}>{p.bandeja}</Pregunta>
      <div key={escena.id} role="radiogroup" aria-labelledby="mg-aguacero" style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {escena.opciones.map((o, i) => <Opcion key={o.id} on={elegida === o.id} color={COLORES[i]} onClick={() => setResp(responderAguacero(p, respuestas, escena.id, o.id))}>{o.label}</Opcion>)}
      </div>
      <div ref={retro} aria-live="polite" style={{ minHeight: 52 }}>{op && <Texto fuerte>{conPareja(op.porque, nombrePareja)}</Texto>}</div>
    </>
  );
};
