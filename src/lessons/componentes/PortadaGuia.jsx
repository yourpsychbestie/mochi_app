// Portada de las semillas sin mundo propio (no.11, no.12 y no.14): qué se aprende, los pasos de hoy, cuánto dura y qué verá la pareja.
// p = { etiqueta, titulo, subtitulo, imagen, bandeja, pasos: [texto], duracion }. La cocina (no.13) tiene la suya: mundos/cocina/Portada.jsx
import React from "react";
import { T, PandaArt } from "../ui";
import { Titulo } from "./base";

export const Pasos = ({ p, tinta = T.text, fondo = T.pinkBg, orilla = T.pink }) => (
  <>
    {p.bandeja && <h2 style={{ margin: "0 0 10px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.25, color: tinta }}>{p.bandeja}</h2>}
    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 9 }}>
      {p.pasos.map((x, i) => (
        <li key={x} style={{ display: "flex", alignItems: "center", gap: 11, color: tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>
          <span aria-hidden="true" style={{ width: 28, height: 28, boxSizing: "border-box", flexShrink: 0, display: "grid", placeItems: "center", borderRadius: "50%", border: `1.5px solid ${orilla}`, background: fondo, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15 }}>{i + 1}</span>{x}
        </li>
      ))}
    </ol>
  </>
);

export default function PortadaGuia({ p }) {
  return (
    <>
      <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 4 }}>{p.etiqueta}</div>
      <Titulo size={29} style={{ marginTop: 4 }}>{p.titulo}</Titulo>
      <p style={{ textAlign: "center", color: T.text, fontSize: 16.5, fontWeight: 600, lineHeight: 1.45, margin: "10px 0 16px" }}>{p.subtitulo}</p>
      <PandaArt img={p.imagen} maxH="min(150px, 17vh)" />
      <div style={{ marginTop: 18, padding: "16px 16px 18px", borderRadius: 20, border: `1.5px solid ${T.border}`, background: T.white }}><Pasos p={p} /></div>
      <p style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 700, lineHeight: 1.4, margin: "14px 0 0" }}>{p.duracion}</p>
    </>
  );
}
