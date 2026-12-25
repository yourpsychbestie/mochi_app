// Práctica en vivo: un ejercicio que se hace con el cuerpo, en la pantalla (Semilla no.11 en adelante).
// Animaciones: p.animacion = "pelota" (la pelota bajo el agua de ACT) o "respiracion" (Semilla no.12).
// Guarda "hecho" en p.campo al terminar. El botón "Saltar" lo pone LessonFlow (guarda p.valorSaltar).
//
// La pelota: mantener presionado la hunde (tiembla, el borde de la pantalla se oscurece y, si el teléfono puede,
// vibra suave). A los p.segundos se escapa y salta fuera del agua aunque siga presionando. Al soltar, flota tranquila
// y aparece la tarjeta p.retro. Si suelta antes de tiempo, la pelota vuelve a flotar y puede intentar otra vez.
// Con "Reducir movimiento": dos ilustraciones fijas (hundida / flotando) que cambian solo con opacidad.
import React, { useEffect, useRef, useState } from "react";
import { T, titleStyle, PandaArt, PrimaryButton } from "../ui";
import { momentoRespiracion } from "../../logic/leccionFlow";
import { Titulo, Ayuda } from "./base";
import TarjetaRetro from "./TarjetaRetro";

const CSS = `
@keyframes mlFlota { 0%, 100% { transform: translate(-50%, 0); } 50% { transform: translate(-50%, -6px); } }
@keyframes mlVibra { 0%, 100% { transform: translate(-50%, 0); } 25% { transform: translate(calc(-50% - 2px), 1px); } 75% { transform: translate(calc(-50% + 2px), -1px); } }
`;

const quieto = () => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
// Vibración háptica suave (solo donde el navegador la permite: Android; en iPhone no hace nada)
const vibrar = patron => { try { navigator.vibrate?.(patron); } catch { /* sin vibración */ } };

function Agua({ img }) {
  const [falla, setFalla] = useState(false);
  // Mientras falta 02_agua.png: un degradado azul (sin dibujo) para poder probar el ejercicio
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "50%",
      background: falla ? "linear-gradient(180deg, #BFE3F5 0%, #8CC8EA 100%)" : "transparent" }}>
      {!falla && <img src={img.src} alt="" onError={() => setFalla(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
    </div>
  );
}

// Mientras falten 02_pelota.png y sus dos escenas quietas: sin pelota no hay ejercicio
const PelotaDibujada = ({ tam = "100%" }) => (
  <svg viewBox="0 0 96 96" width={tam} aria-hidden="true" style={{ display: "block" }}>
    <circle cx="48" cy="48" r="44" fill="#FBB0C8" />
    <path d="M48 4C28 20 28 76 48 92C68 76 68 20 48 4Z" fill="#FFFAF0" stroke="#3E3C3E" strokeWidth="2.5" />
    <circle cx="48" cy="48" r="44" fill="none" stroke="#3E3C3E" strokeWidth="3" />
  </svg>
);
const EscenaPelota = ({ hundida }) => (
  <div style={{ position: "relative", width: "100%", height: "100%" }}>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "50%", borderRadius: 16, background: "#9FD0F0" }} />
    <div style={{ position: "absolute", left: "50%", top: hundida ? "62%" : "calc(50% - 60px)", marginLeft: -48 }}><PelotaDibujada tam={96} /></div>
  </div>
);

// La mecánica de la pelota, sin dibujo. La usan también los mundos (src/lessons/mundos).
export function usePelota(p, respuestas, setResp) {
  const hecho = respuestas[p.campo] === "hecho";
  const [fase, setFase] = useState(hecho ? "flota" : "inicio"); // inicio · hundiendo · escapo · flota
  const timer = useRef(null);
  const [sinMovimiento] = useState(quieto);
  const segundos = p.segundos || 5;

  useEffect(() => () => { clearTimeout(timer.current); vibrar(0); }, []);

  const presionar = () => {
    if (fase !== "inicio" && fase !== "flota") return;
    setFase("hundiendo");
    // Pulsos cortos durante el tiempo que se hunde
    vibrar(Array.from({ length: segundos * 5 }, (_, i) => (i % 2 ? 180 : 20)));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { vibrar(0); setFase("escapo"); }, segundos * 1000);
  };
  const soltar = () => {
    clearTimeout(timer.current);
    vibrar(0);
    if (fase === "hundiendo") setFase(hecho ? "flota" : "inicio");
    if (fase === "escapo") { setFase("flota"); setResp({ [p.campo]: "hecho" }); }
  };

  const teclaAbajo = e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); presionar(); } };
  const teclaArriba = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); soltar(); } };
  const texto = fase === "escapo" ? p.textos.suelta : fase === "flota" && hecho ? null : p.textos.presiona;
  const boton = {
    onPointerDown: e => { e.currentTarget.setPointerCapture?.(e.pointerId); presionar(); },
    onPointerUp: soltar, onPointerCancel: soltar, onLostPointerCapture: soltar, onKeyDown: teclaAbajo, onKeyUp: teclaArriba,
    onContextMenu: e => e.preventDefault(),
  };
  return { fase, hecho, texto, segundos, sinMovimiento, boton };
}

function Pelota({ p, respuestas, setResp }) {
  const { fase, hecho, texto, segundos, sinMovimiento, boton } = usePelota(p, respuestas, setResp);
  const tenso = fase === "hundiendo";
  const tam = 96;
  // Posición de la pelota (porcentaje desde arriba): en la línea del agua, hundida o fuera del agua
  const top = { inicio: `calc(50% - ${tam * 0.62}px)`, flota: `calc(50% - ${tam * 0.62}px)`, hundiendo: "68%", escapo: "6%" }[fase];
  const transicion = fase === "hundiendo" ? `top ${segundos}s cubic-bezier(.2,.6,.3,1)` : fase === "escapo" ? "top 380ms cubic-bezier(.2,1.6,.4,1)" : "top 700ms ease-out";
  const animacion = sinMovimiento ? undefined : tenso ? "mlVibra 110ms linear infinite" : fase === "escapo" ? undefined : "mlFlota 2.6s ease-in-out infinite";

  return (
    <>
      <style>{CSS}</style>
      {/* Borde de la pantalla un poco tenso mientras se hunde (solo opacidad) */}
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, opacity: tenso ? 1 : 0,
        boxShadow: "inset 0 0 70px 18px rgba(68,54,95,0.32)", transition: `opacity ${tenso ? "1.2s" : "300ms"} ease-out` }} />
      <Titulo size={24}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      <p aria-live="polite" style={{ minHeight: 48, textAlign: "center", color: T.text, fontSize: 17, fontWeight: 800, lineHeight: 1.4, margin: "10px 0 0" }}>{texto}</p>
      <button type="button" aria-label={texto || p.textos.presiona} {...boton}
        style={{ position: "relative", display: "block", width: "100%", height: "min(50vh, 400px)", minHeight: 280, marginTop: 14, padding: 0,
          overflow: "hidden", border: `1.5px solid ${T.border}`, borderRadius: 24, background: T.white, cursor: "pointer",
          touchAction: "none", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none" }}>
        {sinMovimiento ? (
          <>
            {[["hundida", fase === "hundiendo" || fase === "escapo"], ["flotando", !(fase === "hundiendo" || fase === "escapo")]].map(([k, on]) => (
              <div key={k} aria-hidden="true" style={{ position: "absolute", inset: 12, display: "flex", alignItems: "center", justifyContent: "center",
                opacity: on ? 1 : 0, transition: "opacity 300ms ease-out" }}>
                <PandaArt img={p.imagenes[k]} maxH={360} respaldo={<EscenaPelota hundida={k === "hundida"} />} />
              </div>
            ))}
          </>
        ) : (
          <>
            <Agua img={p.imagenes.agua} />
            <div aria-hidden="true" style={{ position: "absolute", left: "50%", top, width: tam, transform: "translate(-50%, 0)", transition: transicion, animation: animacion }}>
              <PandaArt img={p.imagenes.pelota} respaldo={<PelotaDibujada />} />
            </div>
          </>
        )}
      </button>
      <TarjetaRetro titulo={hecho && fase === "flota" ? p.retro.titulo : null} texto={hecho && fase === "flota" ? p.retro.texto : null} />
    </>
  );
}

// ── Respiración pausada (Semilla no.12) ──
// "Empezar" → la ilustración fija del panda dentro de un círculo que crece p.inhala s ("Inhala") y se encoge
// p.exhala s ("Exhala"), p.rondas veces, con la cuenta y "Respiración n de total" abajo. Al terminar guarda "hecho".
// Con "Reducir movimiento": el círculo no se mueve; solo cambian el texto y los números.
// La mecánica, sin dibujo: la usan también los mundos (src/lessons/mundos).
export function useRespiracion(p, respuestas, setResp) {
  const t = p.textos;
  const hecho = respuestas[p.campo] === "hecho";
  const [inicio, setInicio] = useState(null);
  const [ahora, setAhora] = useState(() => Date.now());
  const [sinMovimiento] = useState(quieto);
  const m = inicio ? momentoRespiracion((ahora - inicio) / 1000, { inhala: p.inhala, exhala: p.exhala, rondas: p.rondas }) : null;
  const corriendo = !!m && !m.terminado;
  const fase = m?.fase;

  useEffect(() => {
    if (!corriendo) return undefined;
    const id = setInterval(() => setAhora(Date.now()), 200);
    return () => clearInterval(id);
  }, [corriendo]);
  useEffect(() => { if (m?.terminado && !hecho) setResp({ [p.campo]: "hecho" }); }, [m?.terminado]);
  // Vibración suave al cambiar de fase (si el teléfono la soporta)
  useEffect(() => { if (corriendo) vibrar(25); }, [fase]);

  const empezar = () => { const x = Date.now(); setInicio(x); setAhora(x); };
  const grande = corriendo && fase === "inhala";
  const escala = sinMovimiento ? 0.86 : grande ? 1 : 0.72;
  const dur = corriendo ? (fase === "inhala" ? p.inhala : p.exhala) : 0.6;
  const textoFase = fase === "inhala" ? t.inhala : t.exhala;
  return { hecho, corriendo, m, empezar, escala, dur, textoFase, sinMovimiento };
}

function Respiracion({ p, respuestas, setResp }) {
  const t = p.textos;
  const { hecho, corriendo, m, empezar, escala, dur, textoFase, sinMovimiento } = useRespiracion(p, respuestas, setResp);

  return (
    <>
      <Titulo size={26}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      <div aria-hidden="true" style={{ position: "relative", width: 260, height: 260, maxWidth: "100%", margin: "22px auto 0", borderRadius: "50%", background: T.track,
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 216, height: 216, borderRadius: "50%", border: `2px solid ${T.purple}`, background: T.bg, transform: `scale(${escala})`,
          transition: sinMovimiento ? "none" : `transform ${dur}s ease-in-out`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 150 }}><PandaArt img={p.imagen} maxH={150} /></div>
        </div>
      </div>
      {corriendo ? (
        <>
          <div aria-hidden="true" style={{ ...titleStyle, fontSize: sinMovimiento ? 34 : 28, marginTop: 18 }}>
            {textoFase} <span style={{ color: T.pinkTexto }}>{m.cuenta}</span>
          </div>
          {/* Para lectores de pantalla: solo se anuncia el cambio de fase, no cada segundo */}
          <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{textoFase}</span>
          <div style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800, marginTop: 8 }}>
            {t.contador.replace("{n}", m.ronda).replace("{total}", p.rondas)}
          </div>
        </>
      ) : hecho ? (
        <p aria-live="polite" style={{ ...titleStyle, fontSize: 20, marginTop: 18 }}>{t.listo}</p>
      ) : (
        <div style={{ marginTop: 22 }}><PrimaryButton onClick={empezar}>{t.empezar}</PrimaryButton></div>
      )}
    </>
  );
}

export default function PracticaEnVivo(props) {
  if (props.p.animacion === "pelota") return <Pelota {...props} />;
  if (props.p.animacion === "respiracion") return <Respiracion {...props} />;
  return null;
}
