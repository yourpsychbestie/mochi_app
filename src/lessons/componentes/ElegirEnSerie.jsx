// Escenas en serie, una por pantalla: en cada una se elige entre las mismas opciones (ilustración y nombre).
// Al contestar se ve cuál era, sin puntos ni marcador; el botón para seguir lo pone LessonFlow.
// Opcionales (Semilla no.10): `p.imagen` arriba del título; opciones sin `imagen` se ven solo con su nombre.
import React from "react";
import { T, PandaArt } from "../ui";
import { Titulo, NotaPrivada } from "./base";
import TarjetaRetro from "./TarjetaRetro";
import { estadoEscenas, responderEscena } from "../../logic/leccionFlow";

export default function ElegirEnSerie({ p, respuestas, setResp }) {
  const { escena, elegida, acerto } = estadoEscenas(p, respuestas);
  const correcta = p.opciones.find(o => o.id === escena.correcta);
  return (
    <>
      <PandaArt img={p.imagen} maxH={110} />
      <Titulo size={26} style={{ marginTop: p.imagen ? 12 : 0 }}>{p.titulo}</Titulo>
      {p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
      <div id="escena" style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "18px 18px", marginTop: 18, textAlign: "center",
        color: T.text, fontSize: 18, fontWeight: 800, lineHeight: 1.4 }}>{escena.texto}</div>
      <div role="radiogroup" aria-labelledby="escena" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, marginTop: 16 }}>
        {p.opciones.map(o => {
          const bien = elegida && o.id === escena.correcta;
          const mia = elegida === o.id;
          return (
            <button key={o.id} type="button" role="radio" aria-checked={mia} aria-disabled={!!elegida || undefined} className="ml-press"
              onClick={elegida ? undefined : () => setResp(responderEscena(p, respuestas, o.id))}
              style={{ minHeight: o.imagen ? 104 : 60, padding: "10px 8px", borderRadius: T.radius, border: `1.5px solid ${bien ? T.ok : mia ? T.pink : T.border}`,
                background: bien ? T.okBg : mia ? T.pinkBg : T.white, color: T.text, fontSize: 14, fontWeight: 800, lineHeight: 1.25,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, cursor: elegida ? "default" : "pointer",
                transition: `background ${T.anim}, border-color ${T.anim}, transform ${T.anim}` }}>
              {o.imagen && <span className="ml-dibujo" style={{ width: 48 }}><PandaArt img={o.imagen} /></span>}
              {o.label}
            </button>
          );
        })}
      </div>
      <TarjetaRetro id={escena.id} titulo={elegida ? (acerto ? p.acierto : correcta.label) : null} imagen={acerto ? null : correcta.imagen}
        texto={elegida ? correcta.retro.texto : null} />
    </>
  );
}
