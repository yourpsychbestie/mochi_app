// Un gesto y un momento; abajo se ve cómo quedará en su rutina.
import React from "react";
import { T } from "../../ui";
import { TEST_APEGO } from "../../semilla6.config";
import { gestoPuente, resultadoDe, textoGesto } from "../../../logic/puente";
import { C, Flor, PANDA } from "./dibujos";
import { Encabezado, Opcion, TarjetaRutina } from "./base";

const COLORES = ["rosa", "amarillo", "azul"]; // la Semilla no.15 trae los suyos (coloresGestos)
const LOMA = "#9CC78A";
const Paso = ({ id, children }) => <h2 id={id} style={{ margin: "13px 0 8px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.25 }}>{children}</h2>;

export default function Gesto({ p, respuestas, setResp }) {
  const { gesto, momento } = gestoPuente(p, respuestas);
  const sugerido = p.sugerido?.[resultadoDe(TEST_APEGO, respuestas)];
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ padding: "0 16px" }}>
        <Paso id="mp-gesto">{p.gestosTitulo}</Paso>
        <div role="radiogroup" aria-labelledby="mp-gesto" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {p.gestos.map((g, i) => (
            <Opcion key={g.id} izquierda alto={54} on={respuestas.gesto === g.id} color={C[(p.coloresGestos || COLORES)[i]]} onClick={() => setResp({ gesto: g.id })}>
              <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "2px 8px", paddingRight: 8 }}>
                {g.label}{g.id === sugerido && <span style={{ padding: "2px 10px", borderRadius: 12, background: "#fff", color: C.fuerteTexto, fontSize: 13, lineHeight: 1.4 }}>{p.etiquetaSugerido}</span>}
              </span>
              <span style={{ display: "block", marginTop: 2, fontFamily: T.font, fontSize: 14.5, fontWeight: 700 }}>{g.ejemplo}</span>
            </Opcion>
          ))}
        </div>
        <Paso id="mp-momento">{p.momentosTitulo}</Paso>
        <div role="radiogroup" aria-labelledby="mp-momento" style={{ display: "flex", gap: 7 }}>
          {p.momentos.map(m => { const on = respuestas.momentoGesto === m.id; return <Opcion key={m.id} on={on} color={on ? C.lila : C.papel} onClick={() => setResp({ momentoGesto: m.id })}><span style={{ fontSize: 14.5 }}>{gesto?.momentos?.[m.id]?.label || m.label}</span></Opcion>; })}
        </div>
        <Paso>{p.vistaTitulo}</Paso>
        <TarjetaRutina texto={gesto && momento ? textoGesto(gesto, momento) : p.vacio} apagada={!gesto || !momento} privado={p.privado} />
      </div>
      <div aria-hidden="true" style={{ position: "relative", flex: 1, minHeight: 40, marginTop: 10, overflow: "hidden" }}>
        <div className="mp-adorno" style={{ height: 132 }} />
        <svg viewBox="0 0 390 135" style={{ position: "absolute", left: "50%", bottom: 0, width: 390, marginLeft: -195, display: "block", overflow: "visible" }}>
          <path d="M-400 130C-200 130 -60 102 0 84C60 66 130 62 195 62S330 66 390 84C450 102 590 130 790 130V160H-400Z" fill={LOMA} stroke={C.linea} strokeWidth="2.2" />
          <Flor x={39} y={108} color={C.fuerte} /><Flor x={347} y={102} />
          <image className="mp-adorno" href={PANDA.platicando} x="113" y="6" width="164" height="119" />
        </svg>
      </div>
    </>
  );
}
// La loma sigue detrás del botón
Gesto.fondo = `linear-gradient(#D6EBCB calc(100% - 92px - env(safe-area-inset-bottom, 0px)), ${LOMA} 0)`;
