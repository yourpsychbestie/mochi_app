// Lo que elige flota arriba de la mochila; tocarlo ahí lo quita. Con "No sé, le pregunto", el panda pregunta.
import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { agregarPropia, alternar, elegidas, estaLlena } from "../../../logic/casita";
import { Palomita } from "../jacaranda/dibujos";
import { EscribirPropio, Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, Capa, Escena, Imagen, MochilaDibujo, PANDA } from "./dibujos";

const ALTO = 262;
const ORDEN = [C.amarillo, C.lila, C.verde, C.verde, C.azul, C.durazno, C.amarillo, C.rosaClaro];
const colorDe = (p, r, id) => {
  const i = p.opciones.findIndex(o => o.id === id);
  return ORDEN[(i >= 0 ? i : p.opciones.length + (r[p.propias] || []).findIndex(x => x.id === id)) % ORDEN.length];
};

export default function Mochila({ p, respuestas, setResp, nombrePareja }) {
  const trae = elegidas(p, respuestas);
  const pregunta = trae.some(x => x.sola);
  return (
    <>
      <Encabezado titulo={conNombre(p.titulo, nombreO(nombrePareja))}>{p.subtitulo}</Encabezado>
      <div style={{ minHeight: 112, padding: "16px 22px 0", display: "flex", flexWrap: "wrap", alignContent: "flex-end", justifyContent: "center", gap: "14px 16px" }}>
        {trae.map((x, i) => (
          <button key={x.id} type="button" onClick={() => setResp(alternar(p, respuestas, x.id))} aria-label={`Quitar: ${x.label}`} className="mc-cae"
            style={{ position: "relative", minHeight: 44, padding: "6px 18px", borderRadius: 14, border: `3.5px solid ${C.fuerte}`, background: colorDe(p, respuestas, x.id), color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.15, cursor: "pointer", marginTop: i % 2 ? 0 : 6 }}>
            {x.label}<Palomita size={25} style={{ position: "absolute", top: -13, right: -11 }} />
          </button>
        ))}
      </div>
      <Escena h={ALTO} piso={{ y: 214, color: C.azul }} min="min(210px, 25vh)">
        <Capa h={ALTO}><MochilaDibujo x={184} y={6} /></Capa>
        <Imagen src={PANDA.a} x={28} y={48} w={107} />
        {pregunta && (
          <span className="mc-cae" style={{ position: "absolute", left: 116, top: 14, maxWidth: 128, padding: "7px 12px", borderRadius: 16, border: `2.4px solid ${C.linea}`, background: "#fff", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.15, textAlign: "center" }}>
            {p.pregunta}
            <svg viewBox="0 0 22 18" width="22" height="18" aria-hidden="true" style={{ position: "absolute", left: 12, bottom: -16 }}><path d="M2 0L0 16L20 0" fill="#fff" stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" /></svg>
          </span>
        )}
      </Escena>
    </>
  );
}
Mochila.fondo = C.cielo;
Mochila.Barra = ({ p, respuestas, setResp }) => {
  const trae = respuestas[p.campo] || [];
  const llena = estaLlena(p, respuestas);
  return (
    <>
      <TituloBandeja>{trae.length ? p.bandeja : p.bandejaVacia}</TituloBandeja>
      <Fila>
        {p.opciones.filter(o => !trae.includes(o.id)).map(o => <Ficha key={o.id} color={colorDe(p, respuestas, o.id)} disabled={llena && !o.sola} onClick={() => setResp(alternar(p, respuestas, o.id))}>{o.label}</Ficha>)}
        <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={28} disabled={llena} onAgregar={t => setResp(agregarPropia(p, respuestas, t))} />
      </Fila>
      <Nota>{p.nota}</Nota>
    </>
  );
};
