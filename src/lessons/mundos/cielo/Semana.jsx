// Los dos ratos que no son de diario: su cita y su plática.
import React from "react";
import { Encabezado } from "../jacaranda/base";
import { C, EstrellaSola, Globos, Taco } from "./dibujos";
import { Pregunta, Respuestas, Texto, conPareja } from "./base";

export default function Semana({ p, respuestas, setResp, nombrePareja }) {
  const dadas = respuestas[p.campo] || {};
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "16px 16px 4px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
        {p.ratos.map(x => (
          <section key={x.id} style={{ boxSizing: "border-box", padding: "14px 14px 16px", borderRadius: 22, border: `2.2px solid ${C.linea}`, background: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}><EstrellaSola t={42} valor={dadas[x.id]} apagada="#E3DBF3" /><Pregunta id={`mz-${x.id}`}>{x.pregunta}</Pregunta></div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 84, marginTop: 4 }}><Texto style={{ flex: 1, margin: 0, textAlign: "left", textWrap: "wrap" }}>{x.texto}</Texto>{x.dibujo === "taco" ? <Taco /> : <Globos />}</div>
            <Respuestas etiqueta={`mz-${x.id}`} opciones={p.opciones} valor={dadas[x.id]} onElegir={v => setResp({ [p.campo]: { ...dadas, [x.id]: v } })} />
          </section>
        ))}
        <Texto>{conPareja(p.nota, nombrePareja)}</Texto>
      </div>
    </>
  );
}
Semana.fondo = "#E4F2DC";
