// Hasta 3 formas en que busca a su pareja; cada una se para en el alambre.
import React, { useState } from "react";
import { T } from "../../ui";
import { textoListo } from "../../../logic/leccionFlow";
import { alternarLlamadito, escribirLlamadito, llamaditosDe } from "../../../logic/golondrinas";
import { Encabezado } from "../jacaranda/base";
import { C, FONDO, Lapiz, Pajarito, ave } from "./dibujos";
import { Alambre, Bandeja, NotaChica, Opcion, conPareja } from "./base";

const COLORES = [C.amarillo, C.azul, C.verde, C.durazno, "#F9B7C4", C.amarillo, C.azul];

function Escribir({ p, respuestas, setResp, onCerrar }) {
  const [texto, setTexto] = useState("");
  const listo = textoListo(texto);
  const guardar = () => { if (!listo) return; setResp(escribirLlamadito(p, respuestas, texto)); onCerrar(); };
  return (
    <div style={{ gridColumn: "1 / -1", display: "flex", gap: 8 }}>
      <input autoFocus value={texto} maxLength={p.maxOtra} placeholder={p.placeholder} aria-label={p.otra} enterKeyHint="done" onChange={e => setTexto(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); guardar(); } }}
        style={{ flex: 1, minWidth: 0, boxSizing: "border-box", minHeight: 52, padding: "0 14px", borderRadius: 15, border: `2.2px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.font, fontSize: 16, fontWeight: 700, outline: "none" }} />
      <Opcion rol="button" color={C.rosa} disabled={!listo} onClick={guardar} style={{ minWidth: 92 }}>{p.agregar}</Opcion>
    </div>
  );
}

export default function Llamaditos({ p, respuestas, setResp }) {
  const [escribiendo, setEscribiendo] = useState(false);
  const elegidas = respuestas[p.campo] || [], lleno = elegidas.length >= p.max, otra = elegidas.includes("otra");
  const casilla = { justifyContent: "flex-start", textAlign: "left", fontSize: "clamp(13.5px, 3.85vw, 16px)", gap: 6, paddingLeft: 7, paddingRight: 4 };
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div role="group" aria-label={p.titulo} style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "minmax(54px, auto)", alignContent: "space-evenly", gap: 11, padding: "14px 18px" }}>
        {p.opciones.map((o, i) => {
          const on = elegidas.includes(o.id);
          return <Opcion key={o.id} rol="checkbox" on={on} color={COLORES[i]} disabled={lleno && !on} onClick={() => setResp(alternarLlamadito(p, respuestas, o.id))} style={casilla}><Pajarito t={34} color={ave(i)[0]} />{o.label}</Opcion>;
        })}
        {!escribiendo && <Opcion rol={otra ? "checkbox" : "button"} on={otra || undefined} color="#fff" disabled={lleno && !otra} onClick={() => (otra ? setResp(alternarLlamadito(p, respuestas, "otra")) : setEscribiendo(true))} style={{ ...casilla, overflowWrap: "anywhere" }}><Lapiz />{otra ? respuestas.otraOferta : p.otra}</Opcion>}
        {escribiendo && <Escribir p={p} respuestas={respuestas} setResp={setResp} onCerrar={() => setEscribiendo(false)} />}
      </div>
    </>
  );
}
Llamaditos.fondo = FONDO.lila;
Llamaditos.Barra = ({ p, respuestas, nombrePareja }) => {
  const lista = llamaditosDe(p, respuestas);
  return (
    <>
      <div aria-live="polite"><Bandeja ayuda={conPareja(lista.length ? p.bandejaSub : p.vacio, nombrePareja)}>{p.bandejas[lista.length]}</Bandeja></div>
      <Alambre lista={lista} />
      <NotaChica>{conPareja(p.nota, nombrePareja)}</NotaChica>
    </>
  );
};
