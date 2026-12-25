import React from "react";
import PortadaPuente from "../puente/Portada";
import { conPareja } from "../puente/base";
import { Campo, Capa, Charco, Imagen, Lluvia, NubeG, PANDA, Paraguas, Pastilla, Piso, Titulo } from "./dibujos";

const GOTAS = [[42, 250], [76, 264], [112, 250], [150, 262], [188, 246], [234, 236], [352, 244], [36, 302], [166, 312], [34, 352], [208, 332], [374, 300], [180, 408], [376, 364], [36, 404]];

export default function Portada({ p, nombrePareja }) {
  return (
    <>
      <Titulo p={p} nombre={nombrePareja} />
      <Campo>
        <Capa><NubeG x={46} y={194} w={117} /><NubeG x={226} y={188} color="#fff" /><Lluvia gotas={GOTAS} /><Piso /><Paraguas x={284} y={252} w={172} palo={150} /><Charco x={182} y={492} /></Capa>
        <Imagen src={PANDA.suyo} x={58} y={340} w={90} /><Imagen src={PANDA.tu} x={239} y={340} w={90} />
        <Pastilla x={22} y={446}>{conPareja("{pareja}", nombrePareja)}</Pastilla><Pastilla x={338} y={446}>Tú</Pastilla>
      </Campo>
    </>
  );
}
Portada.fondo = "#CFE4F4";
Portada.Barra = PortadaPuente.Barra;
