// La portada en la cocina: lo mismo que PortadaGuia, en una hoja de papel.
import React from "react";
import { Pasos } from "../../componentes/PortadaGuia";
import { Encabezado } from "./Repisa";
import { C, DosTazas } from "./piezas";

export default function Portada({ p }) {
  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", padding: "24px 0 8px" }}><DosTazas ancho={64} /></div>
      <Encabezado ayuda={p.subtitulo}>{p.titulo}</Encabezado>
      <div style={{ marginTop: 14, padding: "14px 16px 16px", borderRadius: 24, border: `2.5px solid ${C.linea}`, background: C.papel }}>
        <Pasos p={p} tinta={C.tinta} fondo="#FBE9A6" orilla={C.linea} />
      </div>
      <p style={{ margin: "12px 0 0", textAlign: "center", color: C.tinta2, fontSize: 14, fontWeight: 800, lineHeight: 1.4 }}>{p.duracion}</p>
    </>
  );
}
Portada.altoMin = 740; // en pantallas bajitas se esconde la barra para que quepan los pasos
