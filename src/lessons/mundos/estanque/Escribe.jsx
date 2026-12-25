// Un campo para escribir en la bandeja. Arriba: la nube con su pensamiento (`p.escena` = "nube") o el aniversario.
import React from "react";
import { useEscribir } from "../../componentes/Escribir";
import { Burbujitas, C, Capa, Charco, Hoja, Lienzo, NubeTexto, Ondas, Pasto, Picado, Prado, SOL, TARDE } from "./dibujos";
import { Abrazo, campo, Encabezado, Koi, Loto, Opcion, Panda, Pregunta, Privado, Recuadro, Sauce } from "./base";

const Pensando = ({ texto }) => (
  <Lienzo y0={186} alto={326}>
    <Capa><Prado /><Charco x={14} y={384} w={246} h={118} /><Hoja cx={120} cy={438} w={74} /><Ondas en={[[150, 484]]} /><Pasto en={[[50, 350], [170, 356]]} /><Burbujitas x={239} y={297} /></Capa>
    <Loto x={184} y={420} /><Koi x={62} y={458} /><Panda x={226} y={306} /><NubeTexto aria-hidden="true" x={16} y={192} w={232} h={98}>{texto.trim()}</NubeTexto>
  </Lienzo>
);
const Aniversario = () => (
  <Lienzo y0={180} alto={332}>
    <Capa><Picado /><Prado /><Charco x={24} y={430} w={342} h={74} /><Hoja cx={190} cy={472} w={56} /><Pasto en={[[46, 360]]} /></Capa>
    <Sauce x={286} y={262} w={100} /><Loto x={64} y={446} /><Loto x={276} y={448} /><Abrazo />
  </Lienzo>
);

export default function Escribe({ p, respuestas }) {
  return (
    <>
      <Encabezado largo titulo={p.titulo}>{p.ayuda}</Encabezado>
      {p.escena === "nube" ? <Pensando texto={respuestas[p.campo]?.texto || ""} /> : <Aniversario />}
    </>
  );
}
Escribe.fondo = ({ p }) => (p.escena === "nube" ? TARDE : SOL);
Escribe.Barra = ({ p, respuestas, setResp }) => {
  const { ref, texto, cambiar, pista } = useEscribir(p, respuestas, setResp);
  return (
    <>
      <Pregunta id="me-campo">{p.bandeja}</Pregunta>
      {p.pistas.length > 0 && <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        {p.pistas.map((x, i) => <div key={x.label} style={{ flex: i ? "2 1 0" : "1 1 0", minWidth: 0 }}><Opcion rol="button" color={[C.amarillo, C.azul][i]} onClick={() => pista(x)}><span style={{ fontSize: 14.5 }}>{x.label}</span></Opcion></div>)}
      </div>}
      <textarea ref={ref} rows={3} value={texto} onChange={e => cambiar({ texto: e.target.value })} placeholder={p.placeholder} aria-labelledby="me-campo" style={campo} />
      <div style={{ marginTop: 9 }}><Privado>{p.privado}</Privado></div>
      {p.explica && <Recuadro color="#E3D7FA">{p.explica}</Recuadro>}
    </>
  );
};
