// Acuerdo opcional (pantalla 07 de la Semilla no.4). Reutilizable: cualquier semilla puede proponer
// una pregunta de acuerdo para Burbuja con una pantalla `tipo: "acuerdo"` en su config:
//   { imagen, titulo, agregar, ahoraNo }  +  config.acuerdo = { id, q, seccion }
import React from "react";
import { titleStyle, PrimaryButton, SecondaryButton, PandaArt } from "./ui";

export function AcuerdoContenido({ p }) {
  return (
    <>
      <div style={{ marginTop: 8 }}><PandaArt img={p.imagen} /></div>
      <h1 style={{ ...titleStyle, fontSize: 28, marginTop: 32 }}>{p.titulo}</h1>
    </>
  );
}

export function AcuerdoBotones({ p, onAgregar, onAhoraNo }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <PrimaryButton onClick={onAgregar}>{p.agregar}</PrimaryButton>
      <SecondaryButton onClick={onAhoraNo}>{p.ahoraNo}</SecondaryButton>
    </div>
  );
}
