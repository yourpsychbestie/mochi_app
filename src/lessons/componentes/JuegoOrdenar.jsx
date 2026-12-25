// Tarjetas revueltas que se acomodan en orden (Semilla no.12 en adelante). Se toca la tarjeta que va después:
// si es la que sigue, entra a su lugar y se voltea para mostrar su texto; si no, tiembla, se queda y se explica
// con p.equivocada. Sin puntos ni marcador. Funciona solo con toques (no hace falta arrastrar).
// p = { titulo, imagen, campo, campoJuego, tarjetas: [{ id, letra, nombre, texto }] (en orden), revueltas: [ids],
//       equivocada, retro: { texto } }. Guarda { terminado: true } en p.campo al acomodar todas.
import React, { useState } from "react";
import { T, titleStyle, PandaArt } from "../ui";
import { Titulo, Ayuda } from "./base";
import TarjetaRetro from "./TarjetaRetro";
import { tocarEnOrden, ordenTerminado } from "../../logic/leccionFlow";

const quieto = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Letra grande en su círculo (también la usan la lectura y la semilla completada)
export const LetraGrande = ({ letra, size = 44 }) => (
  <span aria-hidden="true" style={{ ...titleStyle, width: size, height: size, flexShrink: 0, borderRadius: "50%", background: T.pinkBg, border: `1.5px solid ${T.pink}`,
    color: T.pinkTexto, fontSize: size * 0.55, lineHeight: `${size}px`, textAlign: "center" }}>{letra}</span>
);

export default function JuegoOrdenar({ p, respuestas, setResp }) {
  const terminado = respuestas[p.campo]?.terminado === true;
  // Al volver a un juego ya terminado, todas las tarjetas están en su lugar
  const estado = terminado ? { puestas: p.tarjetas.map(t => t.id) } : respuestas[p.campoJuego] || {};
  const puestas = estado.puestas || [];
  const ultima = estado.ultima;
  const [intento, setIntento] = useState(0);
  const [sinMovimiento] = useState(quieto);
  const pendientes = p.revueltas.map(id => p.tarjetas.find(t => t.id === id)).filter(t => t && !puestas.includes(t.id));

  const tocar = id => {
    const nuevo = tocarEnOrden(p, estado, id);
    setIntento(n => n + 1);
    setResp({ [p.campoJuego]: nuevo, ...(ordenTerminado(p, nuevo) ? { [p.campo]: { terminado: true } } : {}) });
  };

  return (
    <>
      <PandaArt img={p.imagen} maxH={110} />
      <Titulo style={{ marginTop: 10 }}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>

      {/* Los lugares, en orden: vacíos (punteados) o con su tarjeta volteada */}
      <ol aria-label={p.titulo} style={{ listStyle: "none", margin: "20px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        {p.tarjetas.map((t, i) => {
          const puesta = puestas.includes(t.id);
          return (
            <li key={t.id} aria-label={puesta ? `${i + 1}. ${t.letra} · ${t.nombre}: ${t.texto}` : `${i + 1}. Vacío`}
              style={{ minHeight: 56, padding: "10px 14px", borderRadius: T.radius, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 12,
                border: `1.5px ${puesta ? "solid" : "dashed"} ${puesta ? T.pink : T.placeholder}`, background: puesta ? T.white : "transparent" }}>
              {puesta ? (
                <div key="volteada" style={{ display: "flex", alignItems: "center", gap: 12, width: "100%",
                  animation: sinMovimiento ? "mlIn 150ms ease-out" : "mlVoltea 150ms ease-out" }}>
                  <LetraGrande letra={t.letra} size={40} />
                  <div style={{ color: T.text, fontSize: 14.5, fontWeight: 600, lineHeight: 1.4, textAlign: "left" }}>
                    <span style={{ fontWeight: 800 }}>{t.nombre}:</span> {t.texto}
                  </div>
                </div>
              ) : (
                <span aria-hidden="true" style={{ color: T.text2, fontSize: 15, fontWeight: 800 }}>{i + 1}</span>
              )}
            </li>
          );
        })}
      </ol>

      {/* Las tarjetas que faltan, revueltas */}
      {pendientes.length > 0 && (
        <div role="group" aria-label={p.titulo} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 18 }}>
          {pendientes.map(t => {
            const mal = ultima && !ultima.ok && ultima.id === t.id;
            return (
              <button key={`${t.id}_${mal ? intento : 0}`} type="button" className="ml-press" onClick={() => tocar(t.id)} aria-label={`${t.letra} · ${t.nombre}`}
                style={{ minWidth: 120, minHeight: 64, padding: "10px 14px", borderRadius: T.radius, border: `1.5px solid ${T.border}`, background: T.white,
                  display: "flex", alignItems: "center", gap: 10, color: T.text, fontSize: 15, fontWeight: 800, cursor: "pointer",
                  animation: mal && !sinMovimiento ? "mlTiembla 150ms ease-out" : undefined, transition: `background ${T.anim}, border-color ${T.anim}` }}>
                <LetraGrande letra={t.letra} size={40} />
                {t.nombre}
              </button>
            );
          })}
        </div>
      )}

      <style>{"@keyframes mlVoltea { from { transform: rotateY(90deg); opacity: 0.4; } to { transform: none; opacity: 1; } }"}</style>
      <TarjetaRetro id={intento} texto={terminado ? p.retro?.texto : ultima && !ultima.ok ? p.equivocada : null} />
    </>
  );
}
