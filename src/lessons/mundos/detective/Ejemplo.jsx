// Un caso ya resuelto, el del visto: así se ve lo que la persona va a hacer con el suyo. Solo se lee.
import React from "react";
import { TituloBandeja } from "../jacaranda/base";
import { Alfiler, C, Consejo, Encabezado, letra, Nubecita, Papel, Tablero } from "./base";

const Hilo = () => <span aria-hidden="true" style={{ display: "block", width: 4, height: 16, margin: "0 auto", background: C.hilo }} />;
const Nombre = ({ children }) => <span style={{ display: "block", marginBottom: 3, color: C.tinta2, fontSize: 14, fontWeight: 700 }}>{children}</span>;
const frase = { ...letra, fontSize: 16, lineHeight: 1.25 };

export default function Ejemplo({ p }) {
  const e = p.tarjetas[0];
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "14px 0", display: "grid", alignContent: "center" }}>
        <Tablero style={{ padding: "14px 10px 12px" }}>
          <Papel style={{ padding: "11px 12px 9px", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <Alfiler /><Nubecita ancho={40} /><span><Nombre>{e.idea.nombre}</Nombre><span style={frase}>{e.idea.texto}</span></span>
          </Papel>
          <Hilo />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
            {[[e.pista, C.verde], [e.suposicion, C.lila]].map(([x, color]) => (
              <Papel key={x.nombre} color={color} style={{ padding: "11px 8px 9px", textAlign: "center" }}><Alfiler /><Nombre>{x.nombre}</Nombre><span style={{ ...frase, fontSize: 15 }}>{x.texto}</span></Papel>
            ))}
          </div>
          <Hilo />
          <Papel color={C.amarillo} style={{ padding: "11px 12px 9px", textAlign: "center" }}><Alfiler /><Nombre>{e.otra.nombre}</Nombre><span style={frase}>{e.otra.texto}</span></Papel>
        </Tablero>
      </div>
    </>
  );
}
Ejemplo.fondo = C.menta;
Ejemplo.Barra = ({ p }) => {
  const e = p.tarjetas[0];
  return <><TituloBandeja>{p.bandeja}</TituloBandeja><p style={{ margin: 0, textAlign: "center", color: C.tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.4 }}>{e.texto}</p><Consejo>{p.nota}</Consejo></>;
};
