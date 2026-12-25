// Lo que le ayuda en un mal día cuelga de su paraguas. La pareja lo ve cuando terminan los dos.
import React from "react";
import { ayudasDe } from "../../../logic/paraguas";
import Calma from "../puente/Calma";
import { conPareja } from "../puente/base";
import { C, Campo, Capa, Imagen, Letrero, Lluvia, PANDA, Paraguas, Pastilla, Piso, Titulo } from "./dibujos";

export const COLOR_LETRERO = [C.rosa, C.amarillo, C.azul];
const GOTAS = [[34, 200], [78, 192], [318, 194], [360, 208], [24, 256], [372, 262], [36, 324], [344, 328], [62, 352], [362, 354], [30, 392], [354, 404]];

// El paraguas con sus letreros en el mango y el panda abajo
export const ParaguasConLetreros = ({ ayudas, nombre = "Tú", panda = PANDA.tu }) => (
  <Campo>
    <Capa><Lluvia gotas={GOTAS} /><Piso /><Paraguas x={195} y={180} palo={230} /></Capa>
    <div aria-live="polite">{ayudas.map((a, i) => <Letrero key={a.id} color={COLOR_LETRERO[i]} style={{ position: "absolute", left: 105, top: 289 + i * 31, width: 180, height: 28 }}>{a.label}</Letrero>)}</div>
    <Imagen src={panda} x={161} y={383} w={68} /><Pastilla x={240} y={448}>{nombre}</Pastilla>
  </Campo>
);

export default function Ayuda({ p, respuestas, nombrePareja }) {
  return (
    <>
      <Titulo p={p} nombre={nombrePareja} />
      <ParaguasConLetreros ayudas={ayudasDe(p, respuestas[p.campo])} />
    </>
  );
}
Ayuda.fondo = "#FFEFB5";
Ayuda.Barra = Calma.Barra; // las mismas 6 opciones, hasta 3
