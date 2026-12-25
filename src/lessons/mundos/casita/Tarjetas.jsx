// Cada tarea tiene atrás la parte que no se ve: pensarla y acordarse. Se voltean las que quiera.
import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { Palomita } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, mueble } from "./dibujos";

const FONDO = [C.amarillo, C.durazno, C.azul, C.lila];

export default function Tarjetas({ p, respuestas, setResp }) {
  const volteadas = respuestas.volteadas || [];
  const voltear = id => setResp({ volteadas: volteadas.includes(id) ? volteadas.filter(x => x !== id) : [...volteadas, id] });
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "20px 18px", display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "minmax(150px, 190px)", alignContent: "center", gap: 14 }}>
        {p.tarjetas.map((t, i) => {
          const on = volteadas.includes(t.id);
          return (
            <button key={t.id} type="button" aria-pressed={on} onClick={() => voltear(t.id)} className="ml-press"
              style={{ position: "relative", minWidth: 0, padding: 0, border: "none", background: "transparent", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, cursor: "pointer" }}>
              <span key={on ? "atras" : "frente"} className={on ? "mc-voltea" : undefined} aria-live="polite"
                style={{ position: "absolute", inset: 0, boxSizing: "border-box", padding: "10px 9px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 20, border: on ? `3.5px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, boxShadow: on ? `0 5px 0 ${C.fuerteSombra}` : "none", background: FONDO[i % FONDO.length] }}>
                {on ? (
                  <>
                    <span style={{ alignSelf: "stretch", padding: "3px 4px", borderRadius: 13, background: "#fff", fontSize: 14, lineHeight: 1.35 }}>{t.label}</span>
                    <span style={{ flex: 1, display: "grid", placeItems: "center", fontSize: "clamp(16px, 4.7vw, 18.5px)", lineHeight: 1.3 }}>{t.atras}</span>
                  </>
                ) : (
                  <>
                    <img src={mueble(t.mueble)} alt="" style={{ flex: 1, minHeight: 0, maxWidth: "76%", maxHeight: 96, objectFit: "contain" }} />
                    <span style={{ marginTop: 7, fontSize: 16.5, lineHeight: 1.2 }}>{t.label}</span>
                    <span style={{ marginTop: 3, color: C.tinta2, fontFamily: T.font, fontWeight: 700, fontSize: 13.5 }}>{p.voltear}</span>
                  </>
                )}
              </span>
              {on && <Palomita size={28} style={{ position: "absolute", top: -11, right: -8 }} />}
            </button>
          );
        })}
      </div>
    </>
  );
}
Tarjetas.fondo = "#E1F3DB";
Tarjetas.Barra = ({ p, respuestas, setResp, nombrePareja }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <p id="mc-cabeza" style={{ margin: "-4px 0 10px", textAlign: "center", color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.pregunta}</p>
    <Fila role="radiogroup" aria-labelledby="mc-cabeza">
      {p.opciones.map(o => { const on = respuestas.enLaCabeza === o.id; return <Ficha key={o.id} role="radio" aria-checked={on} orilla={on} color={on ? C.amarillo : "#fff"} onClick={() => setResp({ enLaCabeza: o.id })}>{conNombre(o.label, o.id === "pareja" && nombreO(nombrePareja) === "tu pareja" ? "Mi pareja" : nombreO(nombrePareja))}</Ficha>; })}
    </Fila>
    <Nota>{p.nota}</Nota>
  </>
);
