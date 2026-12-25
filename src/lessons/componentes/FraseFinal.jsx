// La frase completa que se armó en pantallas anteriores, editable a mano (Semilla no.13: "Arma tu mensaje").
// p = { titulo, imagen, campo, armar(respuestas), ejemplo: { titulo, texto }, privado }.
// Guarda { texto, base } en p.campo solo si la edita (ver fraseActual). El botón para guardar lo pone LessonFlow.
import React from "react";
import { T, PandaArt } from "../ui";
import { Titulo, Ayuda, NotaPrivada } from "./base";
import TarjetaRetro from "./TarjetaRetro";
import { fraseActual } from "../../logic/leccionFlow";

export default function FraseFinal({ p, respuestas, setResp }) {
  const base = p.armar(respuestas);
  const texto = fraseActual(p, respuestas);
  return (
    <>
      <PandaArt img={p.imagen} maxH={120} />
      <Titulo size={25} style={{ marginTop: 10 }}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      <textarea value={texto} onChange={e => setResp({ [p.campo]: { texto: e.target.value, base } })} aria-label={p.titulo} rows={6}
        style={{ width: "100%", boxSizing: "border-box", marginTop: 16, padding: "16px 18px", borderRadius: 20, border: `1.5px solid ${T.purple}`,
          background: T.white, color: T.text, fontSize: 17, fontWeight: 800, fontFamily: T.font, outline: "none", resize: "none", lineHeight: 1.45 }} />
      {p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
      {p.ejemplo && <TarjetaRetro titulo={p.ejemplo.titulo} texto={p.ejemplo.texto} />}
    </>
  );
}
