// Las tres pantallas privadas junto al fuego: cómo se siente, el consejo y el cierre de "Es complicado".
import React from "react";
import { T } from "../../ui";
import { Nota, TituloBandeja } from "../jacaranda/base";
import { C, Chimenea as Dibujo, Lienzo, PISO_NOCHE } from "./dibujos";
import { EncabezadoNoche, Privado } from "./base";

const NOCHE = "#5B4A8A";

export function Chimenea({ p, respuestas }) {
  return (
    <>
      <EncabezadoNoche titulo={p.titulo}>{p.subtitulo}</EncabezadoNoche>
      <Privado>{p.privado}</Privado>
      <Lienzo piso={PISO_NOCHE} y0={172} alto={436}><Dibujo prendida={!!respuestas[p.campo]} /></Lienzo>
    </>
  );
}
Chimenea.fondo = NOCHE;
Chimenea.Barra = ({ p, respuestas, setResp }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <div role="radiogroup" aria-label={p.subtitulo} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
      {p.opciones.map(o => {
        const on = respuestas[p.campo] === o.id;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ [p.campo]: o.id })} className="ml-press"
            style={{ boxSizing: "border-box", minHeight: 45, padding: "4px 10px 4px 9px", display: "flex", alignItems: "center", gap: 6, borderRadius: 22, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: on ? C.amarillo : "#E6BF95", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.1, cursor: "pointer" }}>
            <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="11" fill="#FFF0D6" stroke={C.linea} strokeWidth="2" /><circle cx="12" cy="12" r="5" fill="#E0AD6E" /></svg>
            <span style={{ flex: 1 }}>{o.label}</span>
          </button>
        );
      })}
    </div>
  </>
);

const consejoDe = (p, r) => p.textos[r.comoSeSiente] || p.textos.quisiera_mas;
export function Consejo({ p, respuestas }) {
  const x = consejoDe(p, respuestas);
  return (
    <>
      <EncabezadoNoche titulo={x.titulo}>{x.subtitulo}</EncabezadoNoche>
      <Privado>{p.privado}</Privado>
      <Lienzo piso={PISO_NOCHE} y0={172} alto={436}><Dibujo prendida /></Lienzo>
    </>
  );
}
Consejo.fondo = NOCHE;
Consejo.Barra = ({ p, respuestas }) => {
  const x = consejoDe(p, respuestas);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <div style={{ padding: "13px 16px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: C.amarillo, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.3, textAlign: "center" }}>“{x.frase}”</div>
      <Nota>{x.porque}</Nota>
      {x.nota && <Nota>{x.nota}</Nota>}
    </>
  );
};

export function Cierre({ p }) {
  return (
    <>
      <EncabezadoNoche titulo={p.titulo} />
      <Privado>{p.privado}</Privado>
      <Lienzo piso={PISO_NOCHE} y0={172} alto={436} minimo="min(200px, 18vh)"><Dibujo prendida /></Lienzo>
    </>
  );
}
Cierre.fondo = NOCHE;
Cierre.Barra = ({ p }) => p.parrafos.map((t, i) => <p key={i} style={{ margin: i ? "10px 0 0" : 0, textAlign: "center", fontSize: 15.5, fontWeight: 700, lineHeight: 1.4 }}>{t}</p>);
