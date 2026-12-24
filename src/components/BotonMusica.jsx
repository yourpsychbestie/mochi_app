import React, { useEffect, useState } from "react";
import { crearMusica, guardarMusica, leerMusica } from "../logic/musica";

const musica = crearMusica();
const TOQUES = ["click", "touchend", "keydown"];

// Prende y apaga la música. Suena solo mientras este botón está en pantalla (Jardín y casita);
// `silencio`: hay una actividad encima que pide atención.
export default function BotonMusica({ silencio, onError }) {
  const [prendida, setPrendida] = useState(leerMusica);
  const suena = prendida && !silencio;

  useEffect(() => {
    if (!suena) return;
    musica.sonar().catch(() => { setPrendida(false); onError?.(); });
    // Al abrir la app el navegador no deja sonar nada hasta el primer toque
    TOQUES.forEach(n => document.addEventListener(n, musica.despertar, { passive: true }));
    const ver = () => musica.alOcultar(document.hidden);
    ver();
    document.addEventListener("visibilitychange", ver);
    return () => {
      TOQUES.forEach(n => document.removeEventListener(n, musica.despertar));
      document.removeEventListener("visibilitychange", ver);
      musica.callar();
    };
  }, [suena]); // eslint-disable-line react-hooks/exhaustive-deps

  const tocar = () => { guardarMusica(!prendida); setPrendida(!prendida); };

  return (
    <button type="button" onClick={tocar} aria-pressed={prendida} aria-label="Música"
      style={{ width: 44, height: 44, padding: 0, border: "none", borderRadius: 10, cursor: "pointer", display: "grid", placeItems: "center",
        background: prendida ? "#e4daf5" : "rgba(255,255,255,0.14)", color: prendida ? "#3e3c3e" : "#fffdf8", transition: "background .2s" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 17.5V6l10-2v11.5" />
        <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" />
        <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
        {!prendida && <path d="M3 3l18 18" />}
      </svg>
    </button>
  );
}
