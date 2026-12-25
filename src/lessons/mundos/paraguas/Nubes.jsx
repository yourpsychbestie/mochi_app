// Lo que le pesa se vuelve una nube del cielo. Es privado y no se guarda al terminar.
import React from "react";
import { T } from "../../ui";
import { escribirNube, nubesDe, tocarNube } from "../../../logic/paraguas";
import { EscribirPropio } from "../jacaranda/base";
import { Opcion, Pregunta, Privado, Rejilla } from "../puente/base";
import { C, Campo, Capa, Imagen, Lluvia, PANDA, Pastilla, Piso, Titulo } from "./dibujos";

const COLORES = [C.rosa, C.azul, C.amarillo, C.durazno, C.lila, C.verde];
// Con una o dos nubes, grandes como en el diseño; con más, se acomodan todas
const GRANDES = [[34, 196], [206, 214]];
const CHICAS = [[6, 186], [137, 194], [268, 186], [18, 240], [144, 248], [264, 240], [10, 294]];
const GOTAS = [[74, 272], [112, 284], [160, 270], [234, 286], [276, 292], [316, 284], [352, 300], [62, 340], [108, 356], [300, 344], [342, 336], [70, 402], [336, 408]];

export default function Nubes({ p, respuestas, nombrePareja }) {
  const nubes = nubesDe(p, respuestas);
  const grandes = nubes.length <= 2, w = grandes ? 150 : 116;
  return (
    <>
      <Titulo p={p} nombre={nombrePareja} />
      <Campo>
        <Capa>{nubes.length > 0 && <Lluvia gotas={nubes.length > 3 ? GOTAS.slice(7) : GOTAS} />}<Piso /></Capa>
        <div aria-live="polite">
          {nubes.map((n, i) => {
            const [x, y] = (grandes ? GRANDES : CHICAS)[i];
            return (
              <div key={n.id} className="mg-nube" style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.42 }}>
                <svg viewBox="-2 -2 88 38" width={w} aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M16 34C6 34 0 28 0 21C0 14 7 9 14 11C18 3 30 -2 40 4C50 -1 62 4 64 13C74 11 84 16 84 24C84 30 78 34 70 34Z" fill="#fff" stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
                <span style={{ position: "absolute", left: "7%", right: "7%", bottom: grandes ? 10 : 6, textAlign: "center", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: grandes ? (n.label.length > 13 ? 14 : 17) : n.label.length > 12 ? 11 : 14, lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{n.label}</span>
              </div>
            );
          })}
        </div>
        <Imagen src={PANDA.tu} x={150} y={338} w={90} /><Pastilla x={246} y={446}>Tú</Pastilla>
      </Campo>
    </>
  );
}
Nubes.fondo = "#D9D5E6";
Nubes.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas.nubes || [];
  const propia = nubesDe(p, respuestas).find(n => n.id === "otra");
  const boton = (o, color) => <Opcion key={o.id} rol="checkbox" alto={42} on={v.includes(o.id)} color={color} onClick={() => setResp(tocarNube(p, respuestas, o.id))}>{o.label}</Opcion>;
  return (
    <>
      <Pregunta id="mg-nubes" nota={p.instruccion}>{p.bandeja}</Pregunta>
      <Rejilla role="group" aria-labelledby="mg-nubes">
        {p.opciones.filter(o => !o.excluyente).map((o, i) => boton(o, COLORES[i]))}
        {propia ? boton(propia, "#fff") : <Otra p={p} onAgregar={t => setResp(escribirNube(p, respuestas, t))} />}
        {p.opciones.filter(o => o.excluyente).map(o => boton(o, "#fff"))}
      </Rejilla>
      <div style={{ marginTop: 9 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
// "+ Otra cosa" ocupa todo el renglón mientras escribe
const Otra = ({ p, onAgregar }) => <div className="mg-otra" style={{ display: "flex", minWidth: 0 }}><style>{".mg-otra:has(input) { grid-column: 1 / -1; }"}</style><EscribirPropio {...p.otra} onAgregar={onAgregar} /></div>;
