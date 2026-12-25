import React from "react";
import FinalPuente from "../puente/Final";
import { C, Campo, Capa, Imagen, Nube, PANDA, Paraguas, Piso, Titulo } from "./dibujos";

const FONDO = "#FFEFB5";
const ARCO = [C.rosa, C.amarillo, C.verde, C.azul, FONDO];

export default function Final({ p, nombrePareja }) {
  return (
    <>
      <Titulo p={p} nombre={nombrePareja} />
      <Campo>
        <Capa>
          <circle cx="51" cy="213" r="26" fill="#FF9F7C" stroke={C.linea} strokeWidth="2.2" /><Nube x={296} y={190} />
          <g className="mg-sale">{ARCO.map((color, i) => <ellipse key={color} cx="195" cy="446" rx={175 - i * 20} ry={218 - i * 25} fill={color} stroke={C.linea} strokeWidth="2.2" />)}</g>
          <Piso /><Paraguas x={338} y={386} w={88} palo={280} />
        </Capa>
        <Imagen src={PANDA.corazon} x={106} y={352} w={172} />
      </Campo>
    </>
  );
}
Final.fondo = FONDO;
Final.Barra = FinalPuente.Barra;
