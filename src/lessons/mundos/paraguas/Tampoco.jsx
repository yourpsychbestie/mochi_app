// Cuando los dos vienen mal: una frase para pedir un momento y decir cuándo sí van a hablar.
import React from "react";
import { T } from "../../ui";
import { fraseTampoco } from "../../../logic/paraguas";
import { conPareja, Opcion, Pregunta, Recuadro } from "../puente/base";
import { C, Campo, Capa, Imagen, Lluvia, NubeG, PANDA, Pastilla, Piso, Titulo } from "./dibujos";

const COLORES = { necesito: [C.amarillo, C.azul, C.verde], cuando: [C.rosa, C.lila, C.durazno] };
const GOTAS = [[42, 318], [172, 330], [342, 344], [28, 380], [186, 376], [370, 366], [360, 410], [204, 412]];

export default function Tampoco({ p, respuestas, nombrePareja }) {
  return (
    <>
      <Titulo p={p} nombre={nombrePareja} />
      <Campo>
        <Capa><NubeG x={72} y={298} /><NubeG x={286} y={294} /><Lluvia gotas={GOTAS} /><Piso /></Capa>
        <div aria-live="polite" style={{ position: "absolute", left: 40, top: 184, width: 310, height: 96, boxSizing: "border-box", padding: "8px 14px", display: "grid", placeItems: "center", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17, lineHeight: 1.3, textAlign: "center" }}>
          <span style={{ textWrap: "balance" }}>{fraseTampoco(p, respuestas)}</span>
          <svg viewBox="0 0 24 18" width="24" height="18" aria-hidden="true" style={{ position: "absolute", left: 210, top: "calc(100% - 1.5px)" }}><path d="M1 0L17 15L22 0" fill="#fff" stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>
        </div>
        <Imagen src={PANDA.suyo} x={70} y={344} w={84} /><Imagen src={PANDA.tu} x={218} y={344} w={84} />
        <Pastilla x={20} y={444}>{conPareja("{pareja}", nombrePareja)}</Pastilla><Pastilla x={318} y={444}>Tú</Pastilla>
      </Campo>
    </>
  );
}
Tampoco.fondo = "#C9D2EA";
Tampoco.Barra = ({ p, respuestas, setResp }) => (
  <>
    <Pregunta nota={p.instruccion}>{p.bandeja}</Pregunta>
    {["necesito", "cuando"].map(k => (
      <div key={k} role="radiogroup" aria-labelledby={`mg-${k}`} style={{ marginBottom: 10 }}>
        <h3 id={`mg-${k}`} style={{ margin: "0 0 6px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.25, color: C.tinta }}>{p[k].label}</h3>
        <div style={{ display: "flex", gap: 8 }}>
          {p[k].opciones.map((o, i) => <Opcion key={o.id} alto={42} on={respuestas[p[k].campo] === o.id} color={COLORES[k][i]} onClick={() => setResp({ [p[k].campo]: o.id })}><span style={{ fontSize: 14.5, whiteSpace: "nowrap", margin: "0 -6px" }}>{o.label}</span></Opcion>)}
        </div>
      </div>
    ))}
    <Recuadro color="#DFF0D8">{p.nota}</Recuadro>
  </>
);
