// Mapas del amor: dos campos cortos, la respuesta propia y lo que cree que contestó su pareja.
// Guarda { mia, adivinanza, atine } en respuestas[p.campo][p.clave]. El botón "Saltar" lo pone LessonFlow.
import React from "react";
import { T, PandaArt } from "../ui";
import { Titulo, conNombre } from "./base";

export default function DosCampos({ p, respuestas, setResp, nombrePareja }) {
  const todas = respuestas[p.campo] || {};
  const v = todas[p.clave] || {};
  const campo = (k, label) => (
    <label style={{ display: "block", marginTop: 16, color: T.text, fontSize: 15, fontWeight: 800 }}>
      {label}
      <input value={v[k] || ""} onChange={e => setResp({ [p.campo]: { ...todas, [p.clave]: { ...v, [k]: e.target.value } } })} maxLength={p.max} enterKeyHint="done"
        style={{ width: "100%", boxSizing: "border-box", marginTop: 8, minHeight: 52, padding: "0 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`, background: T.white,
          color: T.text, fontSize: 16, fontWeight: 600, fontFamily: T.font, outline: "none" }} />
    </label>
  );
  return (
    <>
      <PandaArt img={p.imagen} maxH={130} />
      <Titulo size={24} style={{ marginTop: 12 }}>{p.titulo}</Titulo>
      {campo("mia", p.tuRespuesta)}
      {campo("adivinanza", conNombre(p.adivinanza, nombrePareja))}
    </>
  );
}
