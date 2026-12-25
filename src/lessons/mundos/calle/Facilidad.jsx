// ¿Qué tan fácil te es mostrar lo que sientes? De la ventana cerrada a la abierta; la de la casa se mueve con la respuesta.
import React from "react";
import { Palomita } from "../jacaranda/dibujos";
import { C, Lienzo, Mini, NOTA, Una } from "./dibujos";
import { Encabezado, letra, Privado, Recuadro } from "./base";

export const APERTURA = [0, 0.3, 0.55, 0.8, 1];
const FONDOS = [C.lila, "#DCD0F2", C.azul, "#FFF3C4", C.amarillo];

export default function Facilidad({ p, respuestas }) {
  const v = respuestas[p.campo];
  return <><Encabezado largo titulo={p.titulo}>{p.ayuda}</Encabezado><Lienzo y0={222} alto={290}><Una ventana={{ panda: "a", ab: v ? APERTURA[v - 1] : 0.5 }} /></Lienzo></>;
}
Facilidad.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo];
  return (
    <>
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, ...letra, fontSize: 16 }}>{p.extremos.map(x => <span key={x}>{x}</span>)}</div>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 9 }}>
        {p.niveles.map((n, k) => (
          <button key={n} type="button" role="radio" aria-checked={v === k + 1} className="ml-press" onClick={() => setResp({ [p.campo]: k + 1 })}
            aria-label={[n, `${k + 1} de 5`, k === 0 ? p.extremos[0] : k === 4 ? p.extremos[1] : null].filter(Boolean).join(". ")}
            style={{ position: "relative", width: "100%", minHeight: 66, padding: "2px 0", boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 16, border: v === k + 1 ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: FONDOS[k], cursor: "pointer" }}>
            <Mini ab={APERTURA[k]} color={C.rosa} size={54} />{v === k + 1 && <Palomita size={24} style={{ position: "absolute", top: -10, right: -6 }} />}
          </button>
        ))}
      </div>
      <Recuadro color={NOTA}>{p.explica.map(x => <span key={x} style={{ display: "block" }}>{x}</span>)}</Recuadro>
      <div style={{ marginTop: 12 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
