import React from "react";
import { Encabezado } from "../jacaranda/base";
import { C, EscenaNidoLleno, FONDO } from "./dibujos";
import { Bandeja, NotaChica, chico, titulo } from "./base";

export default function Final({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <EscenaNidoLleno />
    </>
  );
}
Final.fondo = FONDO.durazno;
Final.Barra = ({ p, respuestas, config }) => {
  const { habito } = config.resultado(respuestas);
  const caja = { borderRadius: 15, border: `2px solid ${C.linea}`, textAlign: "center" };
  return (
    <>
      <Bandeja>{p.bandeja}</Bandeja>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {p.ideas.map((x, i) => <div key={x} style={{ ...caja, padding: "8px 10px", background: [C.amarillo, C.azul][i], ...titulo(16) }}>{x}</div>)}
        {habito && (
          <div style={{ ...caja, padding: "9px 10px 10px", background: C.verde }}>
            <div style={chico}>{p.yaEsta}</div><div style={titulo(18)}>{habito.texto}</div><div style={chico}>{habito.detalle} · {p.dias}</div>
          </div>
        )}
      </div>
      <NotaChica>{p.nota}</NotaChica>
    </>
  );
};
