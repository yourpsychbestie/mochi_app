// Dos columnas: lo que vio o le dijeron, y lo que imaginó. Tocar una tarjeta la cambia de lado.
import React from "react";
import { T } from "../../ui";
import { textoListo } from "../../../logic/leccionFlow";
import { agregarCarta, cartas, moverCarta, quitarCarta, tableroLleno } from "../../../logic/detective";
import { TituloBandeja } from "../jacaranda/base";
import { C, Campo, Consejo, Encabezado, letra, Opcion, Papel, Pares, SoloTu, Tablero } from "./base";

const ID = "md-borrador";
const COLOR = { pista: C.verde, suposicion: C.lila };
const LADOS = ["pista", "suposicion"];
const enfocar = () => document.querySelector(`#${ID} textarea`)?.focus();

export default function Pistas({ p, respuestas, setResp }) {
  const todas = cartas(respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "14px 0", display: "grid", alignContent: "center" }}>
        <Tablero style={{ padding: "18px 8px 9px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
            {LADOS.map(lado => (
              <Papel key={lado} color={COLOR[lado]} style={{ minHeight: 176, padding: "20px 8px 4px", display: "flex", flexDirection: "column" }}>
                <h2 style={{ position: "absolute", left: "7%", right: "7%", top: -13, margin: 0, padding: "1px 0", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: "#fff", textAlign: "center", ...letra, fontSize: 15 }}>{p.columnas[lado]}</h2>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
                  {todas.filter(c => c.va === lado).map(c => (
                    <li key={c.id} className="md-clava" style={{ display: "flex", borderRadius: 11, border: `2.2px solid ${C.linea}`, background: "#fff", overflow: "hidden" }}>
                      <button type="button" onClick={() => setResp(moverCarta(respuestas, c.id))} aria-label={`${c.texto}. Pasar a ${p.columnas[lado === "pista" ? "suposicion" : "pista"].toLowerCase()}`}
                        style={{ flex: 1, minWidth: 0, minHeight: 44, padding: "6px 5px", border: "none", background: "transparent", color: C.tinta, fontFamily: T.font, fontSize: 14, fontWeight: 700, lineHeight: 1.25, overflowWrap: "anywhere", cursor: "pointer" }}>{c.texto}</button>
                      {c.propia && <button type="button" onClick={() => setResp(quitarCarta(respuestas, c.id))} aria-label={`Quitar: ${c.texto}`} style={{ width: 34, flexShrink: 0, padding: 0, border: "none", background: "transparent", color: C.tinta2, ...letra, fontSize: 19, cursor: "pointer" }}>×</button>}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={enfocar} style={{ minHeight: 44, marginTop: "auto", border: "none", background: "transparent", ...letra, fontSize: 14.5, cursor: "pointer" }}>{p.agregar}</button>
              </Papel>
            ))}
          </div>
          <p style={{ margin: "9px 0 0", textAlign: "center", color: C.tinta, fontSize: 13.5, fontWeight: 700, lineHeight: 1.25 }}>{p.mover}</p>
        </Tablero>
      </div>
    </>
  );
}
Pistas.fondo = "#FFD9C9";
Pistas.Barra = ({ p, respuestas, setResp }) => {
  const escrito = textoListo(respuestas.borrador), lleno = tableroLleno(respuestas);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      {lleno ? <Consejo>{p.lleno}</Consejo> : (
        <>
          <div id={ID}><Campo valor={respuestas.borrador} onCambio={t => setResp({ borrador: t })} etiqueta={p.bandeja} placeholder={p.placeholder} max={p.max} /></div>
          <div id="md-donde" style={{ ...letra, fontSize: 16, textAlign: "center", margin: "10px 0 8px" }}>{p.donde}</div>
          <Pares role="group" aria-labelledby="md-donde">
            {LADOS.map(l => <Opcion key={l} role={undefined} aria-checked={undefined} orilla={escrito} disabled={!escrito} color={COLOR[l]} onClick={() => setResp(agregarCarta(respuestas, l))}>{p.botones[l]}</Opcion>)}
          </Pares>
        </>
      )}
      <Consejo>{p.nota}</Consejo>
      <SoloTu>{p.privado}</SoloTu>
    </>
  );
};
