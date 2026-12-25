// Respiración pausada: el círculo crece y se encoge con el panda dentro, y cada respiración despeja una nube.
import React from "react";
import { T, PrimaryButton } from "../../ui";
import { useRespiracion } from "../../componentes/PracticaEnVivo";
import { C, Capa, Charco, CIELO, cieloMitad, Flores, GRIS, IconoClima, Lienzo, NOTA, Nube, Prado, rutaPanda, Sol, Tormenta, Veleta } from "./dibujos";
import { Encabezado, Recuadro } from "./base";

const titulo = { margin: 0, textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 27, lineHeight: 1.25 };

export default function Respirar({ p, respuestas, setResp }) {
  const { hecho, corriendo, m, empezar, escala, dur, textoFase, sinMovimiento } = useRespiracion(p, respuestas, setResp);
  const t = p.textos, listas = hecho ? p.rondas : corriendo ? m.ronda - 1 : 0;
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={186} alto={350} minimo={250}>
        <Capa>
          <Sol x={308} y={200} /><Nube x={326} y={236} w={56} /><Prado y={386} />
          {/* La tormenta se va yendo con cada respiración */}
          <g style={{ transform: `translateX(${-listas * 34}px)`, opacity: hecho ? 0 : 1, transition: "transform 2s ease-out, opacity 1s" }}><Nube x={-26} y={182} w={86} color={GRIS} /><Tormenta x={6} y={194} w={148} /></g>
          <Veleta x={347} y={308} /><Charco x={16} y={470} w={94} /><Flores en={[[312, 470, C.rosa], [276, 496, C.lila], [346, 492, "#fff"]]} />
        </Capa>
        <div aria-hidden="true" style={{ position: "absolute", left: 69, top: 212, width: 252, height: 252, borderRadius: "50%", background: "rgba(255,255,255,.42)", display: "grid", placeItems: "center" }}>
          <div style={{ width: 238, height: 238, boxSizing: "border-box", borderRadius: "50%", border: `4px solid ${C.fuerte}`, background: C.papel, display: "grid", placeItems: "center", transform: `scale(${escala})`, transition: sinMovimiento ? "none" : `transform ${dur}s ease-in-out` }}>
            <img src={rutaPanda("medita")} alt="" style={{ width: 172, display: "block" }} />
          </div>
        </div>
      </Lienzo>
      <div style={{ flexShrink: 0, background: C.papel, borderTop: `2.4px solid ${C.linea}` }}>
        <div style={{ maxWidth: 480, margin: "0 auto", boxSizing: "border-box", padding: "14px 16px 0" }}>
          {corriendo ? (
            <>
              <div aria-hidden="true" style={titulo}>{textoFase} <span style={{ color: C.fuerteTexto }}>{m.cuenta}</span></div>
              {/* Para lectores de pantalla: solo se anuncia el cambio de fase, no cada segundo */}
              <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{textoFase}</span>
              <p style={{ margin: "2px 0 0", textAlign: "center", color: C.tinta2, fontSize: 15.5, fontWeight: 700 }}>{t.contador.replace("{n}", m.ronda).replace("{total}", p.rondas)}</p>
            </>
          ) : hecho ? <p aria-live="polite" style={{ ...titulo, fontSize: 22 }}>{t.listo}</p> : <PrimaryButton onClick={empezar}>{t.empezar}</PrimaryButton>}
          <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14 }}>
            {Array.from({ length: p.rondas }, (_, i) => { const nivel = i < listas ? 5 : corriendo && i === listas ? 4 : 2; return <span key={`${i}_${nivel}`} className="mk-sale"><IconoClima nivel={nivel} size={48} /></span>; })}
          </div>
          {p.explica && <Recuadro color={NOTA}>{p.explica}</Recuadro>}
        </div>
      </div>
    </>
  );
}
Respirar.ancho = true;
// Debajo de la bandeja sigue el papel, también detrás del botón
Respirar.fondo = ({ p, respuestas }) => { const abajo = `linear-gradient(${CIELO} 60%, ${C.papel} 0)`; return respuestas[p.campo] === "hecho" ? abajo : cieloMitad("60%", abajo); };
