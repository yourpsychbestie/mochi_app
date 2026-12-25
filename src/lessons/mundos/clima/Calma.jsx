// ¿Cuánta calma sientes? Cinco climas, de tormenta a cielo despejado. Antes y después de respirar.
import React from "react";
import { T } from "../../ui";
import { valor } from "../../../logic/leccionFlow";
import { Palomita } from "../jacaranda/dibujos";
import { C, Capa, Charco, CIELO, Flores, FONDO_CLIMA, GRIS, IconoClima, Lienzo, NOTA, Nube, Panda, Pasto, Prado, Sol, Tormenta, TORMENTA, Veleta } from "./dibujos";
import { Encabezado, Privado, Recuadro } from "./base";

export default function Calma({ p }) {
  return (
    <>
      <Encabezado largo={!p.campoAntes} titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={180} alto={332}>
        {p.campoAntes
          ? <Capa><Sol x={44} y={194} d={58} r={16} /><Nube x={290} y={196} /><Prado /><Veleta x={344} y={300} /><Flores en={[[30, 380, C.rosa], [56, 440, "#fff"], [316, 460, C.lila]]} /></Capa>
          : <Capa><Nube x={-24} y={186} w={100} color={GRIS} /><Prado /><Tormenta x={226} y={184} w={150} /><Charco x={10} y={430} /><Charco x={310} y={460} w={66} /><Pasto en={[[50, 350]]} /></Capa>}
        <Panda className="mk-respira" id="medita" x={105} piso={496} w={180} />
      </Lienzo>
    </>
  );
}
Calma.fondo = ({ p }) => (p.campoAntes ? CIELO : TORMENTA);
Calma.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo], antes = p.campoAntes ? respuestas[p.campoAntes] : null;
  const nota = p.explica || valor(p.retro, respuestas)?.texto;
  return (
    <>
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16.5 }}>{p.extremos.map(x => <span key={x}>{x}</span>)}</div>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 9 }}>
        {p.niveles.map((n, k) => {
          const on = v === k + 1;
          return (
            <div key={n} style={{ textAlign: "center" }}>
              <button type="button" role="radio" aria-checked={on} className="ml-press" onClick={() => setResp({ [p.campo]: k + 1 })}
                aria-label={[n, `${k + 1} de 5`, k === 0 ? p.extremos[0] : k === 4 ? p.extremos[1] : null, antes === k + 1 ? p.marcaAntes : null].filter(Boolean).join(". ")}
                style={{ position: "relative", width: "100%", minHeight: 68, padding: "4px 2px", boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 16, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: FONDO_CLIMA[k], cursor: "pointer" }}>
                <IconoClima nivel={k + 1} size="88%" />{on && <Palomita size={24} style={{ position: "absolute", top: -10, right: -6 }} />}
              </button>
              {antes === k + 1 && <span aria-hidden="true" style={{ display: "block", marginTop: 3, color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.marcaAntes}</span>}
            </div>
          );
        })}
      </div>
      <div aria-live="polite">{nota && <Recuadro color={NOTA}>{nota}</Recuadro>}</div>
      <div style={{ marginTop: 10 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
