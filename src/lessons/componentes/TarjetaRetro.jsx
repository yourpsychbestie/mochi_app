// Retroalimentación que aparece después de responder. `cita`: frase en bold debajo del texto.
// `titulo` e `imagen` (opcionales): nombre y dibujo arriba del texto (Semilla no.9).
// El contenedor siempre está en la pantalla para que el lector anuncie el texto cuando aparece.
import React, { useEffect, useRef } from "react";
import { T, PandaArt } from "../ui";
import { textoListo } from "../../logic/leccionFlow";

export default function TarjetaRetro({ texto, cita, id, titulo, imagen }) {
  const ref = useRef(null);
  const primera = useRef(true);
  // Al aparecer (no al regresar a una pantalla ya contestada), se asegura de que se vea completa
  useEffect(() => {
    if (primera.current) { primera.current = false; return; }
    if (!textoListo(texto)) return;
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollIntoView({ block: "nearest", behavior: quieto ? "auto" : "smooth" });
  }, [texto, id]);
  return (
    <div ref={ref} aria-live="polite" style={{ marginTop: 18 }}>
      {textoListo(texto) && (
        <div key={id ?? texto} className="ml-retro" style={{ background: T.pinkBg, border: `1.5px solid ${T.pink}`, borderRadius: 20, padding: "14px 18px", textAlign: "center",
          color: T.text, fontSize: 15.5, fontWeight: 700, lineHeight: 1.45, animation: `mlIn ${T.anim}` }}>
          {imagen && <div className="ml-dibujo" style={{ width: 64, margin: "0 auto 8px" }}><PandaArt img={imagen} /></div>}
          {textoListo(titulo) && <div style={{ marginBottom: 4, fontSize: 17, fontWeight: 800 }}>{titulo}</div>}
          {texto}
          {textoListo(cita) && <div style={{ marginTop: 8, fontWeight: 800, whiteSpace: "pre-line" }}>{cita}</div>}
        </div>
      )}
    </div>
  );
}
