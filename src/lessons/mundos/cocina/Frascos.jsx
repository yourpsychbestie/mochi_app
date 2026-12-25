// Las necesidades son frascos de la alacena: las 3 rondas del paso 3 (con `p.frase`) y "Lo que necesito".
import React from "react";
import TarjetaRetro from "../../componentes/TarjetaRetro";
import Repisas, { Encabezado } from "./Repisa";
import { C, colorDe, Frasco, Servida, Taza } from "./piezas";

export default function Frascos({ p, respuestas, setResp }) {
  const elegida = p.opciones.some(o => o.id === respuestas[p.campo]);
  return (
    <>
      <Encabezado privado={p.privado} ayuda={p.ayuda} size={p.frase ? 25 : 28}>{p.titulo}</Encabezado>
      {p.frase && (
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 14, marginTop: 14 }}>
          <Taza color="coral" llena ancho={56} />
          <div style={{ position: "relative", marginBottom: 10, padding: "9px 16px", background: C.papel, border: `2.5px solid ${C.linea}`, borderRadius: 18, fontSize: 18, fontWeight: 800, lineHeight: 1.3 }}>
            <span aria-hidden="true" style={{ position: "absolute", left: -8, bottom: 11, width: 11, height: 11, background: C.papel, borderLeft: `2.5px solid ${C.linea}`, borderBottom: `2.5px solid ${C.linea}`, transform: "rotate(45deg)" }} />
            {p.frase}
          </div>
        </div>
      )}
      <Repisas p={p} respuestas={respuestas} setResp={setResp} porFila={p.opciones.every(o => o.label.length < 13) && p.frase ? 3 : 2} alto={74} etiqueta={p.frase ? `${p.titulo} ${p.frase}` : p.titulo}
        dibujo={o => <Frasco color={colorDe(p, o.id)} ancho={52} />} />
      {p.retro && <TarjetaRetro texto={elegida ? p.retro.texto : null} cita={p.retro.cita} />}
    </>
  );
}
Frascos.altoMin = 720;
Frascos.Barra = ({ p, respuestas }) => {
  const color = colorDe(p, respuestas[p.campo]);
  return color && <Servida id={respuestas[p.campo]}><Frasco color={color} ancho={50} /></Servida>;
};
