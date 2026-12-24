// Su forma de cruzar. Privado: no se comparte y nunca muestra números.
import React from "react";
import { T } from "../../ui";
import { TEST_APEGO } from "../../semilla6.config";
import { resultadoDe } from "../../../logic/puente";
import { Agua, Bandera, C, Capa, Flor, Imagen, Lienzo, Orilla, PANDA } from "./dibujos";
import { conPareja, Encabezado, Privado } from "./base";

const COLOR = { pasa: C.amarillo, porque: C.azul, ayuda: C.verde };

export default function Resultado({ p, respuestas, config, nombrePareja }) {
  const x = config.resultados[resultadoDe(TEST_APEGO, respuestas) || "depende"];
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <Lienzo y0={170} alto={172} minimo="min(140px, 17vh)">
        <Capa>
          <Agua y={246} olas={[]} /><Orilla y={212} />
          <Flor x={49} y={243} color={C.fuerte} /><Flor x={105} y={240} color="#8F74D1" /><Flor x={339} y={243} /><Bandera x={248} y={192} />
          {[[84, 297], [146, 291], [208, 301], [270, 293], [330, 299]].map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx="23" ry="11" fill={C.rosa} stroke={C.linea} strokeWidth="2.2" />)}
        </Capa>
        <Imagen src={PANDA.tu} x={165} y={171} w={60} />
      </Lienzo>
      <section style={{ position: "relative", margin: "-18px 16px 4px", padding: "12px 13px 13px", borderRadius: 22, border: `2.2px solid ${C.linea}`, background: C.papel, textAlign: "center" }}>
        <div style={{ color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.etiqueta}</div>
        <h2 style={{ margin: "0 0 9px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 24, lineHeight: 1.15, textWrap: "balance" }}>{x.titulo}</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 11 }}>
          {Object.entries(p.partes).map(([k, t]) => (
            <div key={k} style={{ padding: "7px 12px 9px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: COLOR[k] }}>
              <h3 style={{ margin: 0, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17, lineHeight: 1.3 }}>{t}</h3>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 700, lineHeight: 1.35, textWrap: "balance" }}>{conPareja(x[k], nombrePareja)}</p>
            </div>
          ))}
        </div>
        <Privado>{p.privado}</Privado>
      </section>
    </>
  );
}
// Abajo del agua sigue la arena, detrás de la tarjeta
Resultado.fondo = "#FFDCCB";
