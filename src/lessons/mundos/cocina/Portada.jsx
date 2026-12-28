// La portada en la cocina: lo mismo que PortadaGuia, en una hoja de papel.
import React from "react";
import { Pasos } from "../../componentes/PortadaGuia";
import { Objetivo } from "../../componentes/Objetivo";
import { Encabezado } from "./Repisa";
import { C, DosTazas } from "./piezas";

export default function Portada({ p }) {
  const hoja = { marginTop: 14, borderRadius: 24, border: `2.5px solid ${C.linea}`, background: C.papel };
  if (p.objetivo) return (
    <>
      <Encabezado>{p.titulo}</Encabezado>
      <div style={{ flex: 1, display: "grid", placeItems: "center", padding: "16px 0" }}><DosTazas ancho={118} /></div>
      <div style={{ ...hoja, padding: "8px 12px" }}><Objetivo texto={p.objetivo} /></div>
    </>
  );
  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", padding: "24px 0 8px" }}><DosTazas ancho={64} /></div>
      <Encabezado ayuda={p.subtitulo}>{p.titulo}</Encabezado>
      <div style={{ ...hoja, padding: "14px 16px 16px" }}>
        <Pasos p={p} tinta={C.tinta} fondo="#FBE9A6" orilla={C.linea} />
      </div>
      <p style={{ margin: "12px 0 0", textAlign: "center", color: C.tinta2, fontSize: 14, fontWeight: 800, lineHeight: 1.4 }}>{p.duracion}</p>
    </>
  );
}
Portada.altoMin = 740; // en pantallas bajitas se esconde la barra para que quepan los pasos
