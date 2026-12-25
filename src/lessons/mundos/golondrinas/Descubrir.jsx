// Lo que dice y lo que quizá necesita: cada tarjeta se abre al tocarla.
import React from "react";
import { descubrir } from "../../../logic/golondrinas";
import { Palomita } from "../jacaranda/dibujos";
import { Encabezado } from "../jacaranda/base";
import { C, FONDO, GolondrinaSola, Nube } from "./dibujos";
import { NotaChica, chico, titulo } from "./base";

export default function Descubrir({ p, respuestas, setResp }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 12, padding: "14px 18px" }}>
        <Nube style={{ left: -14, top: 0 }} /><Nube style={{ right: -10, top: "34%" }} /><Nube style={{ left: -20, top: "68%" }} />
        {p.tarjetas.map((t, i) => {
          const on = (respuestas.descubiertas || []).includes(t.id);
          return (
            <button key={t.id} type="button" onClick={() => setResp(descubrir(respuestas, t.id))} className="ml-press"
              style={{ position: "relative", flex: "1 1 0", minHeight: 122, maxHeight: 152, boxSizing: "border-box", padding: "8px 12px 8px 6px", display: "flex", alignItems: "center", gap: 6, borderRadius: 20, border: on ? `2.2px solid ${C.linea}` : `3.6px solid ${C.fuerte}`, background: [C.amarillo, C.verde, C.durazno][i], cursor: "pointer" }}>
              <span className={on ? undefined : "mg-flota"} style={{ animationDelay: `${-i * 0.6}s` }}><GolondrinaSola /></span>
              <span style={{ flex: 1, minWidth: 0, textAlign: "center" }}>
                <span style={{ ...chico, display: "block" }}>{p.dice}</span>
                <span style={{ ...titulo(18), display: "block", margin: "1px 0 7px" }}>{t.frase}</span>
                <span aria-live="polite" style={{ display: "block" }}>
                  <span key={on} className={on ? "mg-voltea" : undefined} style={{ minHeight: 54, boxSizing: "border-box", padding: "5px 8px", display: "grid", placeContent: "center", borderRadius: 14, border: `2px solid ${C.linea}`, background: on ? "#fff" : C.fuerte }}>
                    {on ? <><span style={chico}>{p.necesita}</span><span style={titulo(17)}>{t.necesidad}</span></> : <span style={{ ...titulo(18), color: "#fff" }}>{p.toca}</span>}
                  </span>
                </span>
              </span>
              {on && <Palomita size={26} style={{ position: "absolute", top: -9, right: -7 }} />}
            </button>
          );
        })}
      </div>
    </>
  );
}
Descubrir.fondo = FONDO.cielo;
Descubrir.Barra = ({ p }) => <NotaChica style={{ margin: "2px 0 4px" }}>{p.nota}</NotaChica>;
