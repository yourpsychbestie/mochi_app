// Triángulo en acción (Semilla no.10, paso 1): una situación, se elige qué pensaría primero y aparece un triángulo
// cuyas tres esquinas (p.esquinas: pensamiento → emoción → lo que hago) se llenan una por una con `opcion.camino`.
// "Ver el otro camino" (p.otro) muestra el triángulo de la otra opción. El triángulo se dibuja con código.
// Guarda la opción en p.campo y si ya vio el otro camino en p.campoOtro. El botón para seguir lo pone LessonFlow.
import React from "react";
import { T, OptionRow, PandaArt, SecondaryButton } from "../ui";
import { Titulo, TarjetaCita } from "./base";

// Centro de cada esquina en un lienzo de 300 × 250 y flechas entre ellas (P → E → H → P)
const ESQUINAS = [{ x: 150, y: 48 }, { x: 62, y: 200 }, { x: 238, y: 200 }];
const FLECHAS = [
  [125, 91, 85, 160],
  [124, 200, 176, 200],
  [215, 160, 175, 91],
];
const PASO_MS = 350; // pausa entre una esquina y la siguiente (cada una aparece en T.anim)

export function TrianguloCamino({ titulo, esquinas, camino }) {
  return (
    <section aria-label={titulo || undefined} style={{ marginTop: 22 }}>
      {titulo && <Titulo size={20} style={{ marginBottom: 10 }}>{titulo}</Titulo>}
      <div style={{ position: "relative", width: "100%", maxWidth: 340, margin: "0 auto", aspectRatio: "300 / 250" }}>
        <svg viewBox="0 0 300 250" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <defs>
            <marker id="tri-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={T.purple} />
            </marker>
          </defs>
          {FLECHAS.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={T.purple} strokeWidth="3" strokeLinecap="round" markerEnd="url(#tri-flecha)"
              style={{ animation: `mlIn ${T.anim} ${(i + 1) * PASO_MS - PASO_MS / 2}ms both` }} />
          ))}
        </svg>
        {/* En orden en el DOM para que el lector de pantalla lea pensamiento, emoción y lo que hago */}
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {ESQUINAS.map((c, i) => (
            // La posición va en el <li> y la animación adentro: mlIn usa transform y pisaría el centrado
            <li key={i} style={{ position: "absolute", left: `${(c.x / 300) * 100}%`, top: `${(c.y / 250) * 100}%`, transform: "translate(-50%, -50%)", width: "42%" }}>
              <div style={{ boxSizing: "border-box", padding: "8px 8px", borderRadius: 16, background: T.pinkBg, border: `1.5px solid ${T.pink}`, textAlign: "center",
                animation: `mlIn ${T.anim} ${i * PASO_MS}ms both` }}>
                <div style={{ color: T.pinkTexto, fontSize: 12, fontWeight: 800, lineHeight: 1.2 }}>{esquinas[i]}</div>
                <div style={{ color: T.text, fontSize: 14.5, fontWeight: 800, lineHeight: 1.25, marginTop: 2 }}>{camino[i]}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Triangulo({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  const elegida = p.opciones.find(o => o.id === v);
  const otra = elegida ? p.opciones.find(o => o.id !== v) : null;
  const vioOtro = !!respuestas[p.campoOtro];
  return (
    <>
      <PandaArt img={p.imagen} maxH={120} />
      <div style={{ marginTop: p.imagen ? 14 : 0 }}><TarjetaCita>{p.situacion}</TarjetaCita></div>
      <Titulo size={24}>{p.titulo}</Titulo>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
        {p.opciones.map(o => (
          <OptionRow key={o.id} label={o.label} modo="radio" selected={v === o.id} onClick={() => setResp({ [p.campo]: o.id, [p.campoOtro]: false })} />
        ))}
      </div>
      <div aria-live="polite">
        {elegida && <TrianguloCamino key={elegida.id} esquinas={p.esquinas} camino={elegida.camino} />}
        {otra && !vioOtro && (
          <SecondaryButton onClick={() => setResp({ [p.campoOtro]: true })} style={{ marginTop: 18 }}>{p.otro.boton}</SecondaryButton>
        )}
        {otra && vioOtro && <TrianguloCamino key={otra.id} titulo={p.otro.titulo} esquinas={p.esquinas} camino={otra.camino} />}
        {elegida && (
          <p style={{ textAlign: "center", color: T.text, fontSize: 16, fontWeight: 700, lineHeight: 1.45, margin: "20px 0 0", animation: `mlIn ${T.anim}` }}>{p.texto}</p>
        )}
      </div>
    </>
  );
}
