// Lo que se ve al entrar al Jardín: la tarjeta "Hoy", la invitación si falta la pareja, y Decorar, Juegos y Tests (la feria).
// Muestra aprobada el 25 dic 2026: prototipos/hoy/hoy-todas.png
import React, { useState } from "react";
import { HOY, HOY_SOLO } from "../content/hoy";
import { elegirHoy, elegirHoySolo, hechosHoySolo, textoHoy } from "../logic/hoy";
import { marcadosRaices } from "../logic/raices";
import { RAICES_ICON } from "../content/raices";
import { semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SemillaSVG } from "./SemillaSVG";
import { MochiSVG } from "./MochiSVG";

const L = "#3e3c3e", TINTA = "#3f2f5a";
const BORDE = `2.4px solid ${L}`;

const CSS = `
.hoy-zona{position:relative;margin-top:-62px;padding:0 16px 22px;z-index:3;display:flex;flex-direction:column;gap:14px;font-family:'Baloo 2',sans-serif;font-weight:800;color:${TINTA}}
.hoy-zona button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hoy-zona button:focus-visible{outline:3px solid ${TINTA};outline-offset:3px}
.hoy-tarjeta{position:relative;background:#fffaf0;border:${BORDE};border-radius:26px;padding:22px 18px 20px}
.hoy-etiqueta{position:absolute;top:-19px;left:20px;margin:0;background:#fbdf86;border:${BORDE};border-radius:20px;padding:0 18px;font-size:1.2rem;font-weight:800;line-height:31px}
.hoy-fila{display:flex;align-items:center;gap:12px;min-height:112px}
.hoy-titulo{font-size:1.55rem;line-height:1.12;margin:0;font-weight:800;text-wrap:balance;overflow-wrap:anywhere}
.hoy-sub{font:800 .95rem/1.35 'Nunito',sans-serif;color:#5d4c7a;margin:7px 0 0}
.hoy-dibujo{width:108px;flex-shrink:0;display:grid;place-items:center}
.hoy-zona .hoy-boton{width:100%;margin-top:14px;min-height:54px;border:0;border-radius:19px;background:#d9628a;box-shadow:0 5px 0 #a9486a;color:#fff;font-size:1.35rem}
.hoy-zona .hoy-boton:active{transform:translateY(3px);box-shadow:0 2px 0 #a9486a}
.hoy-zona .hoy-mas{width:100%;margin-top:10px;min-height:46px;border:0;background:none;color:#6b4fb0;font-size:1.1rem}
.hoy-invitar{display:flex;align-items:center;gap:10px;background:#fff;border:${BORDE};border-radius:22px;padding:10px 12px;font-size:1.15rem;line-height:1.15}
.hoy-zona .hoy-invitar button{min-height:46px;border:0;border-radius:15px;padding:0 18px;background:${TINTA};color:#fff;font-size:1.1rem}
.hoy-dos{display:flex;gap:10px}
.hoy-zona .hoy-dos button{flex:1;min-width:0;min-height:98px;padding:8px 4px 6px;flex-direction:column;background:#fff;border:${BORDE};border-radius:22px;display:flex;align-items:center;justify-content:flex-end;gap:3px;font-size:1.15rem;line-height:1.1}
.hoy-entra{animation:hoyEntra .35s ease-out}
@keyframes hoyEntra{from{transform:translateY(8px)}}
@media(prefers-reduced-motion:reduce){.hoy-entra{animation:none}}
`;

const Flor = ({ x, y }) => <g transform={`translate(${x} ${y})`} fill="#8f73d6">{[0, 72, 144, 216, 288].map(a => <circle key={a} cy="-4" r="3" transform={`rotate(${a})`} />)}</g>;
const Liston = ({ x, y, c }) => (
  <g stroke={L} strokeLinejoin="round"><path d={`M${x} ${y - 9}V${y}`} strokeWidth="2" /><path d={`M${x - 7} ${y}H${x + 7}V${y + 27}L${x} ${y + 20}L${x - 7} ${y + 27}Z`} fill={c} strokeWidth="2.4" /></g>
);
const Jacaranda = () => (
  <svg viewBox="0 0 112 118" width="108" aria-hidden="true">
    <path d="M46 112Q52 92 49 70L34 58H78L62 70Q59 92 66 112Z" fill="#b98f6c" stroke={L} strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M18 66A15 15 0 0 1 9 41A16 16 0 0 1 24 18A19 19 0 0 1 56 9A19 19 0 0 1 88 18A16 16 0 0 1 103 41A15 15 0 0 1 94 66A17 17 0 0 1 69 69A18 18 0 0 1 43 69A17 17 0 0 1 18 66Z" fill="#d5c8f1" stroke={L} strokeWidth="2.4" strokeLinejoin="round" />
    {[[24, 34], [56, 19], [88, 34], [92, 55], [20, 55]].map(([x, y]) => <Flor key={x} x={x} y={y} />)}
    <Liston x={38} y={37} c="#f2a9bd" /><Liston x={56} y={43} c="#fbdf86" /><Liston x={74} y={37} c="#a9cdea" />
  </svg>
);

const PuestoMini = () => (
  <svg viewBox="0 0 60 50" height="48" aria-hidden="true" stroke={L} strokeWidth="2.4" strokeLinejoin="round">
    <path d="M9 16H51V40H9Z" fill="#ffd166" /><path d="M5 39H55V47H5Z" fill="#e0a062" />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${4 + i * 13} 3h13v13a6.5 6.5 0 0 1-13 0z`} fill={i % 2 ? "#fffaf0" : "#f26d9b"} />)}
    <path d="M30 37C19 30 25 24 30 29C35 24 41 30 30 37Z" fill="#e8608c" strokeWidth="1.8" />
  </svg>
);

function Dibujo({ eleccion }) {
  if (!eleccion) return <img src="/menu/raices.webp" alt="" style={{ height: 100 }} />;
  if (eleccion.tipo === "habito") return <img src={RAICES_ICON(eleccion.habito.icon)} alt="" style={{ width: 112 }} />;
  if (eleccion.tipo === "diario") return <MochiSVG color="lavanda" size={104} />;
  const { nodo } = eleccion;
  if (nodo.kind === "leccion") return nodo.lesson.semillaId === "palabras_afirmacion" ? <Jacaranda /> : <SemillaSVG size={104} estado="completada" />;
  return <MochiSVG left right={!!nodo.suParte || nodo.status === "negotiate"} color={nodo.kind === "acuerdo" ? "verde" : "rosa"} size={104} />;
}

export default function Hoy({ nodos, raices, estado, fecha, pareja, falta, solo, onDiario, onPaso, onHabito, onInvitar, onDecorar, onJuegos, onFeria }) {
  const marcados = marcadosRaices(raices, fecha).length;
  // `solo` = la otra persona salió del jardín: { raicesYo, diarioHecho }
  const hechos = solo ? hechosHoySolo({ ...solo, fecha }) : marcados + (estado?.fecha === fecha ? estado.pasos : 0);
  // "Quiero hacer algo más" dura hasta que haga otra cosa
  const [masDesde, setMasDesde] = useState(null);
  const mas = hechos > 0 && masDesde === hechos;
  const eleccion = hechos && !mas ? null : solo ? elegirHoySolo({ ...solo, fecha }) : elegirHoy({ nodos, raices, semillas: estado?.semillas, fecha, mas });
  const t = eleccion
    ? textoHoy(eleccion, pareja, eleccion.nodo?.lesson && semillaDeLeccion(eleccion.nodo.lesson.id))
    : { titulo: HOY.listo.titulo, sub: solo ? HOY_SOLO.listo.sub : marcados ? HOY.listo.subHabito : HOY.listo.sub };
  return (
    <div className="hoy-zona">
      <style>{CSS}</style>
      <section className="hoy-tarjeta" aria-label={HOY.etiqueta}>
        <h2 className="hoy-etiqueta">{HOY.etiqueta}</h2>
        <div key={t.titulo} className="hoy-entra" aria-live="polite">
          <div className="hoy-fila">
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 className="hoy-titulo">{t.titulo}</h3>
              <p className="hoy-sub">{t.sub}</p>
            </div>
            <div className="hoy-dibujo" aria-hidden="true"><Dibujo eleccion={eleccion} /></div>
          </div>
        </div>
        {eleccion
          ? <button type="button" className="hoy-boton" onClick={() => (eleccion.tipo === "diario" ? onDiario() : eleccion.tipo === "habito" ? onHabito(eleccion.habito) : onPaso(eleccion.nodo))}>{t.boton}</button>
          : !mas && <button type="button" className="hoy-mas" onClick={() => setMasDesde(hechos)}>{HOY.listo.mas}</button>}
      </section>
      {falta && (
        <div className="hoy-invitar">
          <img src={RAICES_ICON("sobre-corazon")} alt="" width="50" height="50" />
          <span style={{ flex: 1, minWidth: 0 }}>{HOY.invitar.falta.replace("{pareja}", pareja)}</span>
          <button type="button" onClick={onInvitar}>{HOY.invitar.boton}</button>
        </div>
      )}
      <div className="hoy-dos">
        <button type="button" onClick={onDecorar}><img src="/jardin/mini/cherry.webp" alt="" height="46" />{HOY.decorar}</button>
        <button type="button" onClick={onJuegos}><img src={RAICES_ICON("control")} alt="" height="60" style={{ margin: "-7px 0" }} />{HOY.juegos}</button>
        <button type="button" onClick={onFeria}><PuestoMini />{HOY.tests}</button>
      </div>
    </div>
  );
}
