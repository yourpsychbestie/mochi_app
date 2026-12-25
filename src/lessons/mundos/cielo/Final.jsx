// Sus estrellas forman un corazón; abajo, en rosa, el gesto que acaba de elegir.
import React from "react";
import { T } from "../../ui";
import { cieloFinal, estrellasDe, hayLuz } from "../../../logic/cielo";
import { Brillo, C, Capa, Estrella, Imagen, Lienzo, Loma, NOCHE, PANDA, lomita } from "./dibujos";
import { EncabezadoNoche, Texto, conPareja } from "./base";

// Lugares: tres momentos del día, la cita (en medio) y la plática. `yo` = distancia del nombre a la estrella
const LUGARES = [[110, 236, -45], [280, 236, -45], [62, 318, 24], [195, 274, 24], [328, 318, 24]];
export const nombresEstrellas = config => Object.fromEntries([...config.pantallas.dia.escenas, ...config.pantallas.semana.ratos].map(x => [x.id, x.label]));

// Sin `nuevo` (al volver a abrirla) se ven las seis: el momento de la noche ocupa la punta
export function Cielo({ config, estrellas, momento, nuevo }) {
  const nombres = nombresEstrellas(config);
  const ids = cieloFinal(nuevo ? momento : "dormir");
  const letrero = (x, y, t) => <span key={t} style={{ position: "absolute", left: x - 65, top: y, width: 130, textAlign: "center", color: "#fff", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14, lineHeight: 1.2 }}>{t}</span>;
  return (
    <Lienzo piso={lomita(480)} y0={184} alto={374} minimo="min(280px, 34vh)">
      <Capa>
        <path d="M195 274L110 236L62 318L195 382L328 318L280 236Z" fill="#6A5AA8" stroke={C.amarillo} strokeWidth="2" strokeLinejoin="round" />
        {[[28, 200, 12], [186, 200, 10, C.amarillo], [352, 216, 12], [22, 400, 12, C.amarillo], [356, 404, 12], [60, 424, 9], [322, 430, 9, C.amarillo]].map(([x, y, t, c], i) => <Brillo key={x} x={x} y={y} t={t} color={c} i={i} />)}
        {ids.map((id, i) => <Estrella key={id} x={LUGARES[i][0]} y={LUGARES[i][1]} valor={estrellas[id]} apagada="#8F7CC4" />)}
        {nuevo && <circle cx="195" cy="381" r="32" fill="#FDE0E9" stroke={C.fuerte} strokeWidth="3" />}
        {nuevo ? <Estrella x={195} y={382} color={C.fuerte} /> : <Estrella x={195} y={382} valor={estrellas.dormir} apagada="#8F7CC4" />}
      </Capa>
      {ids.map((id, i) => letrero(LUGARES[i][0], LUGARES[i][1] + LUGARES[i][2], nombres[id]))}
      {letrero(195, nuevo ? 416 : 407, nuevo || nombres.dormir)}
      <Loma y={480} />
      <Imagen src={PANDA.platicando} x={119} y={440} w={152} />
    </Lienzo>
  );
}

export default function Final({ p, respuestas, config }) {
  const { miGesto } = config.resultado(respuestas);
  return (
    <>
      <EncabezadoNoche titulo={p.titulo}>{hayLuz(estrellasDe(respuestas)) ? p.subtitulo : p.subtituloSinLuz}</EncabezadoNoche>
      <Cielo config={config} estrellas={estrellasDe(respuestas)} momento={miGesto?.momento} nuevo={p.nuevo} />
    </>
  );
}
Final.fondo = NOCHE;
Final.Barra = ({ p, respuestas, config, nombrePareja, suyas }) => {
  const { miGesto } = config.resultado(respuestas);
  return (
    <>
      {miGesto && (
        <div style={{ padding: "11px 14px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: C.amarillo, textAlign: "center" }}>
          <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.25 }}>{miGesto.texto}</div>
          <div style={{ color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.yaEsta} · {miGesto.detalle}</div>
        </div>
      )}
      <Texto style={{ marginTop: 11 }}>{conPareja(suyas ? p.yaTermino : p.nota, nombrePareja)}</Texto>
    </>
  );
};
