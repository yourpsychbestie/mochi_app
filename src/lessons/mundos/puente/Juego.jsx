// Tres frases que se dicen con enojo y lo que puede haber detrás. Ninguna respuesta está mal: siempre se termina preguntando.
import React from "react";
import { T } from "../../ui";
import { estadoEscenas } from "../../../logic/leccionFlow";
import { responderPiedra } from "../../../logic/puente";
import { C, Capa, Cerros, Flor, Imagen, Lienzo, Loma, Nube, PANDA, Pastilla, Sol } from "./dibujos";
import { conPareja, Cuenta, Encabezado, Opcion, Pregunta, Recuadro, Rejilla } from "./base";

const COLORES = [C.azul, C.durazno, C.amarillo];

export default function Juego({ p, respuestas, nombrePareja }) {
  const { escena } = estadoEscenas(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <Lienzo y0={176} alto={290} minimo="min(190px, 50vh - 215px)">
        <Capa><Sol x={44} y={208} r={21} /><Nube x={296} y={212} /><Cerros y={328} /><Loma y={372} /><Flor x={48} y={430} color={C.fuerte} /><Flor x={104} y={440} /><Flor x={294} y={446} /><Flor x={338} y={424} color="#8F74D1" /></Capa>
        <div key={escena.id} aria-live="polite" className="mp-globo" style={{ position: "absolute", left: 80, top: 188, width: 230, height: 76, boxSizing: "border-box", padding: "8px 14px", display: "grid", placeItems: "center", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 20, lineHeight: 1.2, textAlign: "center" }}>
          {escena.dice}
          <svg viewBox="0 0 34 20" width="34" height="20" aria-hidden="true" style={{ position: "absolute", left: 116, top: "calc(100% - 1.5px)" }}><path d="M1 0L20 17L33 0" fill="#fff" stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>
        </div>
        <Imagen src={PANDA.suyo} x={158} y={288} w={93} /><Pastilla x={262} y={348}>{conPareja("{pareja}", nombrePareja)}</Pastilla>
      </Lienzo>
    </>
  );
}
Juego.fondo = "#E3D7FA";
Juego.Barra = ({ p, respuestas, setResp }) => {
  const { idx, escena, elegida, acerto } = estadoEscenas(p, respuestas);
  // La frase más larga va sola en su renglón
  const larga = escena.opciones.reduce((a, b) => (b.label.length > a.label.length ? b : a));
  const correcta = escena.opciones.find(o => o.id === escena.correcta);
  return (
    <>
      <Cuenta>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length)}</Cuenta>
      <Pregunta id="mp-juego" nota={p.instruccion}>{p.bandeja}</Pregunta>
      <Rejilla key={escena.id} role="radiogroup" aria-labelledby="mp-juego">
        {escena.opciones.map((o, i) => <Opcion key={o.id} ancha={o === larga} on={elegida === o.id} color={COLORES[i]} onClick={() => setResp(responderPiedra(p, respuestas, escena.id, o.id))}>{o.label}</Opcion>)}
      </Rejilla>
      <div aria-live="polite" style={{ minHeight: 137 }}>
        {elegida && (
          <Recuadro color="#DFF0D6" orilla="#7FB069">
            <b style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17 }}>{acerto ? p.acierto : `${p.otra} ${correcta.label}`}</b>{escena.porque}
          </Recuadro>
        )}
      </div>
    </>
  );
};
