// Dibujos del estanque (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla11-01.png a -17.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
// Se dibujan en las medidas del diseño (390 de ancho); lo que toca las orillas sigue de largo para pantallas anchas.
import React from "react";
import { T } from "../../ui";
import { C } from "../jacaranda/dibujos";
import { Capa, Imagen, Lienzo } from "../cobija/dibujos";

export { C, Capa, Imagen, Lienzo };
// Dibujos oficiales de Canva, sin fondo
export const DIBUJO = { panda: "/lessons/estanque/panda-medita.webp", sauce: "/lessons/estanque/sauce.webp", koi: "/lessons/estanque/koi.webp", loto: "/lessons/estanque/loto.webp", abrazo: "/lessons/cobija/pandas-corazon.webp" };
export const CIELO = "#CFE4F4", TARDE = "#D9D5E6", SOL = "#FFEFB5", PASTO = "#B5D6A4", AGUA = "#9FD0F0", HONDO = "#86C3EA", VERDE = "#7CB274";
export const linea = { stroke: C.linea, strokeWidth: 2.2, strokeLinejoin: "round" };
const NUBE = "M16 34C6 34 0 28 0 21C0 14 7 9 14 11C18 3 30 -2 40 4C50 -1 62 4 64 13C74 11 84 16 84 24C84 30 78 34 70 34Z";
const HOJA = "M97 22C90 9 71 2 50 2C22 2 2 14 2 31C2 48 22 60 50 60C76 60 95 50 98 36C98 33 95 32 92 32L68 29C65 28 65 26 68 25L95 25C97 25 98 24 97 22Z";
const CHARCO = "M60 8C110 -6 190 0 232 22C270 42 268 84 228 104C180 128 90 126 44 110C4 96 -8 60 12 36C24 20 40 12 60 8Z";
const CORAZON = "M10 18C2 12 0 8 0 5C0 -1 8 -2 10 4C12 -2 20 -1 20 5C20 8 18 12 10 18Z";
const fija = { vectorEffect: "non-scaling-stroke" }; // la orilla mide lo mismo aunque el dibujo se estire

// ── Paisaje (dentro de <Capa>) ──
export const Prado = ({ y = 250 }) => <path d="M-400 62C-200 62 -60 44 0 26C90 0 280 0 390 22C450 40 590 62 790 62V600H-400Z" transform={`translate(0 ${y})`} fill={PASTO} {...linea} />;
export const Nube = ({ x, y, w = 84 }) => <path d={NUBE} transform={`translate(${x} ${y}) scale(${w / 84})`} fill="#fff" {...linea} {...fija} />;
export const Sol = ({ x = 51, y = 215 }) => <circle cx={x} cy={y} r="25" fill="#FF9F7C" {...linea} />;
export const Charco = ({ x, y, w, h }) => <path d={CHARCO} transform={`translate(${x} ${y}) scale(${w / 262} ${h / 124})`} fill={AGUA} {...linea} {...fija} />;
export const Hoja = ({ cx, cy, w }) => <path d={HOJA} transform={`translate(${cx - w / 2} ${cy - w * 0.31}) scale(${w / 100})`} fill={VERDE} {...linea} {...fija} />;
export const Ondas = ({ en = [] }) => <g className="me-agua" stroke="#D3EBFA" strokeWidth="3" strokeLinecap="round">{en.map(([x, y]) => <path key={`${x}_${y}`} d={`M${x} ${y}h14`} />)}</g>;
export const Pasto = ({ en = [] }) => <g stroke="#6F9C4C" strokeWidth="2.6" strokeLinecap="round">{en.map(([x, y]) => <path key={`${x}_${y}`} d={`M${x - 3} ${y}l-3 -7M${x} ${y}v-10M${x + 3} ${y}l3 -7`} />)}</g>;
export const Picado = ({ y = 188 }) => (
  <g><path d={`M-400 ${y}H790`} stroke={C.linea} strokeWidth="2.4" />
    {Array.from({ length: 24 }, (_, k) => k - 8).map(i => (
      <g key={i} transform={`translate(${9 + i * 47} ${y})`}><path d="M0 0H40V34L33.3 28L26.6 34L20 28L13.3 34L6.6 28L0 34Z" fill={[C.rosa, C.azul, C.amarillo, C.durazno, C.lila, C.verde][(i + 24) % 6]} {...linea} /><path d={CORAZON} transform="translate(13 8) scale(.7)" fill={C.papel} stroke={C.linea} strokeWidth="2" /></g>
    ))}</g>
);
// `giro`: hacia dónde apunta la aguja
export const Brujula = ({ cx, cy, r, giro = 0 }) => (
  <g transform={`translate(${cx} ${cy}) scale(${r / 74})`}>
    <circle r="74" fill={C.amarillo} {...linea} {...fija} /><circle r="58" fill={C.papel} {...linea} {...fija} />
    <g style={{ transform: `rotate(${giro}deg)`, transition: "transform .7s cubic-bezier(.3,1.6,.5,1)" }}>
      <path d="M0 -46L11 0H-11Z" fill={C.rosa} {...linea} {...fija} /><path d="M0 46L11 0H-11Z" fill={C.azul} {...linea} {...fija} /><circle r="5.5" fill={C.tinta} />
    </g>
    <path d={CORAZON} transform="translate(-11 -85)" fill={C.fuerte} {...linea} {...fija} />
  </g>
);

// ── Con texto (HTML, en las medidas del Lienzo) ──
const letra = { fontFamily: T.fontTitle, fontWeight: 800, color: C.tinta };
const recorte = n => ({ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: n, overflow: "hidden", overflowWrap: "anywhere" });
// Nube de pensamiento; sin texto, tres puntitos
export const NubeTexto = ({ x, y, w, h = w * 34 / 84, children, size = 17, lineas = 3, style, ...a }) => (
  <div {...a} style={{ position: "absolute", left: x, top: y, width: w, height: h, transition: "left .5s ease, top .5s ease, width .5s, height .5s", ...style }}>
    <svg viewBox="0 0 84 34" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}><path d={NUBE} fill="#fff" {...linea} {...fija} /></svg>
    <div style={{ position: "absolute", left: "13%", right: "13%", top: "24%", bottom: "6%", display: "grid", placeItems: "center", textAlign: "center" }}>
      {children ? <span style={{ ...letra, fontSize: size, lineHeight: 1.2, textWrap: "balance", ...recorte(lineas) }}>{children}</span>
        : <span aria-hidden="true" style={{ display: "flex", gap: w * 0.1 }}>{[0, 1, 2].map(i => <i key={i} style={{ width: 6, height: 7, borderRadius: "50%", background: C.tinta }} />)}</span>}
    </div>
  </div>
);
export const Burbujitas = ({ x, y }) => <><circle cx={x} cy={y} r="7" fill="#fff" {...linea} /><circle cx={x + 19} cy={y + 15} r="4.5" fill="#fff" {...linea} /></>;
export const Letrero = ({ x, y, w, children }) => <span style={{ ...letra, position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", padding: "2px 6px", borderRadius: 13, border: `2.2px solid ${C.linea}`, background: "#fff", fontSize: 14, lineHeight: 1.4, textAlign: "center", pointerEvents: "none" }}>{children}</span>;
// Una hoja que se toca. El área para el dedo es un poco más grande que el dibujo
export function BotonHoja({ cx, cy, w, on, children, ...x }) {
  const h = w * 0.62, W = Math.max(w, 72), H = Math.max(h, 50);
  return (
    <button type="button" className="ml-press" {...x} style={{ position: "absolute", left: cx - W / 2, top: cy - H / 2, width: W, height: H, padding: 0, border: "none", background: "transparent", cursor: "pointer", ...letra }}>
      <svg viewBox="0 0 100 62" width={w} height={h} aria-hidden="true" style={{ position: "absolute", left: (W - w) / 2, top: (H - h) / 2, overflow: "visible" }}><path d={HOJA} fill={VERDE} {...linea} {...fija} stroke={on ? C.fuerte : C.linea} strokeWidth={on ? 4 : 2.2} /></svg>
      {children}
    </button>
  );
}
export const Pelotita = ({ d }) => (
  <svg viewBox="0 0 100 100" width={d} height={d} aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
    <circle cx="50" cy="50" r="48.5" fill="#FBB0C8" {...linea} strokeWidth="2.6" /><path d="M50 4C29 22 29 78 50 96C71 78 71 22 50 4Z" fill={C.papel} {...linea} />
  </svg>
);
