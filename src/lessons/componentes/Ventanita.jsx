// Una ventanita (Semilla no.14): elegir qué tan profundo ir y escribir a partir del inicio de frase que aparece
// ya escrito en el campo. Los botones ("Enviar a mi pareja", "Guardar solo para mí", "Saltar") los pone LessonFlow.
// Guarda en las respuestas: p.profundidad.campo, p.campo (el texto) y, al guardarla o enviarla, p.campoId y `ventanitaEnviada`.
// Ya enviada, se ve el texto sin poder cambiarlo (no se puede editar ni borrar).
import React from "react";
import { T, Chip, PandaArt } from "../ui";
import { Titulo, Ayuda, NotaPrivada } from "./base";
import { textoAlCambiar } from "../../logic/ventanitas";

export default function Ventanita({ p, respuestas, setResp }) {
  const prof = p.profundidad;
  const elegida = prof.opciones.find(o => o.id === respuestas[prof.campo]);
  const inicios = prof.opciones.map(o => o.inicio);
  const texto = respuestas[p.campo] || "";
  const enviada = !!respuestas.ventanitaEnviada;
  const guardada = !enviada && !!respuestas[p.campoId];
  const elegir = o => {
    if (enviada) return;
    setResp({ [prof.campo]: o.id, [p.campo]: textoAlCambiar(texto, o.inicio, inicios) });
  };
  const estado = enviada ? p.enviada : guardada ? p.guardada : null;
  return (
    <>
      <PandaArt img={p.imagen} maxH={130} />
      {/* Primero qué es una ventanita y qué pasa con ella; después la pregunta */}
      <Titulo size={26} style={{ marginTop: 12 }}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      <Titulo size={20} style={{ marginTop: 20 }}>{prof.titulo}</Titulo>
      <div role="radiogroup" aria-label={prof.titulo} style={{ display: "flex", gap: 8, marginTop: 16 }}>
        {prof.opciones.map(o => (
          <Chip key={o.id} label={o.label} role="radio" estirar selected={elegida?.id === o.id} disabled={enviada && elegida?.id !== o.id} onClick={() => elegir(o)} />
        ))}
      </div>
      {elegida && (enviada ? (
        <div style={{ marginTop: 16, padding: "14px 16px", borderRadius: T.radius, border: `1.5px solid ${T.border}`, background: T.white,
          color: T.text, fontSize: 16, fontWeight: 700, lineHeight: 1.45, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{texto.trim()}</div>
      ) : (
        <textarea value={texto} onChange={e => setResp({ [p.campo]: e.target.value })} aria-label={`${p.titulo}: ${elegida.label}`} rows={4} maxLength={p.maxTexto}
          style={{ width: "100%", boxSizing: "border-box", marginTop: 16, padding: "14px 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`,
            background: T.white, color: T.text, fontSize: 16, fontWeight: 600, fontFamily: T.font, outline: "none", resize: "none", lineHeight: 1.4, animation: `mlIn ${T.anim}` }} />
      ))}
      <div aria-live="polite">
        {estado && <p style={{ textAlign: "center", color: T.okTexto, fontSize: 14.5, fontWeight: 800, margin: "12px 0 0" }}>{estado}</p>}
      </div>
      {!enviada && <NotaPrivada>{p.privado}</NotaPrivada>}
    </>
  );
}
