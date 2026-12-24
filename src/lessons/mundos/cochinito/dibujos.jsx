// Dibujos del cochinito (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla8-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React from "react";
import { T } from "../../ui";
import { C } from "../jacaranda/dibujos";
import { Capa, Imagen, Lienzo } from "../cobija/dibujos";

export { C, Capa, Imagen, Lienzo };
// Recortes de los pandas oficiales de Canva, sin fondo
export const PANDA = { a: "/lessons/jacaranda/panda-a.webp", b: "/lessons/jacaranda/panda-b.webp" };
export const ORO = "#FBD65C", VACIA = "#F3EAD9", ORILLA_VACIA = "#B9A98F", MENTA = "#BFE8E0", LILA = "#D9C9F3";
const MADERA = "#C0926A", COCHI = "#F79BB8", COCHI2 = "#E87BA2", VINO = "#6D3A52";
const LISTAS = ["#E8608C", "#FBE08A", "#7CC7B8", "#B9A0E6", "#F58A5C"];

const HEART = "M19 35.29C5.43 24.43 0 17.64 0 10.86C0 4.07 4.89 0 10.04 0C14.11 0 17.1 2.17 19 5.43C20.9 2.17 23.89 0 27.96 0C33.11 0 38 4.07 38 10.86C38 17.64 32.57 24.43 19 35.29Z";
const CHISPA = "M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z";
const FLECHA = { saca: "M5 18H11V9H16L8 0L0 9H5Z", mete: "M5 0H11V9H16L8 18L0 9H5Z" };
const COLA = "M22.3 15.8L30 22L25 29L15.8 22.3A11 11 0 1 1 22.3 15.8ZM16.5 12A4.5 4.5 0 1 0 7.5 12A4.5 4.5 0 1 0 16.5 12Z";
const linea = (w = 2.2) => ({ stroke: C.linea, strokeWidth: w, strokeLinejoin: "round" });
const en = (x, y, s = 1) => `translate(${x} ${y}) scale(${s})`;

// Todas se dibujan alrededor de su centro
export const CorazonC = ({ x = 0, y = 0, w, color = C.fuerte }) => <path d={HEART} fill={color} transform={en(x - w / 2, y - w * 0.4643, w / 38)} />;
export const MonedaG = ({ x = 0, y = 0, d, sw = 1.8 }) => <g transform={en(x, y)}><circle r={d / 2} fill={ORO} {...linea(sw)} /><CorazonC y={d * 0.03} w={d * 0.48} /></g>;
export const Chispa = ({ x, y, t = 12, color = "#fff", i = 0 }) => <g transform={en(x - t / 2, y - t / 2, t / 20)}><path d={CHISPA} fill={color} className="mk-brilla" style={{ animationDelay: `${-i * 0.6}s` }} /></g>;
export const FlechaG = ({ x = 0, y = 0, a, color = C.tinta }) => <path d={FLECHA[a]} fill={color} transform={en(x - 8, y - 9)} />;
const Flor = ({ x = 0, y = 0, color = "#fff", s = 1 }) => (
  <g transform={en(x, y, s)}>
    {[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return <circle key={i} cx={(Math.cos(a) * 5).toFixed(2)} cy={(Math.sin(a) * 5).toFixed(2)} r="3.9" fill={color} />; })}
    <circle r="3" fill={C.amarillo} />
  </g>
);

// Moneda suelta para la interfaz: con corazón, o el hueco de una que falta
export const MonedaUI = ({ size = 34, vacia, style, className }) => (
  <svg viewBox="-18 -18 36 36" width={size} height={size} aria-hidden="true" className={className} style={{ flexShrink: 0, display: "block", ...style }}>
    {vacia ? <circle r="16.5" fill={VACIA} stroke={ORILLA_VACIA} strokeWidth="2.2" /> : <MonedaG d={33} sw={2.2} />}
  </svg>
);
export const FlechaUI = ({ a }) => <svg viewBox="0 0 16 18" width="16" height="18" aria-hidden="true" style={{ flexShrink: 0 }}><path d={FLECHA[a]} fill={C.tinta} /></svg>;

// ── El cochinito ── sus monedas se acomodan de abajo hacia arriba
export const LUGARES = [[-9, 28], [9, 28], [-8, 13], [9, 13], [-25, 14], [25, 14], [-18, -1], [18, -1], [0, -3], [-9, -17], [9, -17]];
export function Cochinito({ x = 179.7, y = 454, s = 1, monedas = 0, className }) {
  const g = Math.max(1.6 / s, 2.4), k = linea(g), hx = 259.8, hy = 347.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-179.7 -454)`}>
      <g className={className}>
        <path d={COLA} fillRule="evenodd" fill={COCHI2} transform={en(92, 308)} {...linea(1.8)} />
        {[142.8, 225.6].map(a => <rect key={a} x={a} y="419.7" width="26" height="32" rx="8" fill={COCHI2} {...k} />)}
        <ellipse cx="179.7" cy="371.25" rx="81" ry="67" fill={COCHI} {...k} />
        {[119.4, 202.2].map(a => <g key={a}><rect x={a} y="417.8" width="30" height="36" rx="9" fill={COCHI} {...k} /><rect x={a + 1.6} y="408.3" width="26.8" height="16" fill={COCHI} /></g>)}
        <rect x="160.4" y="309.5" width="44" height="10" rx="4" fill={VINO} {...linea(1.6)} />
        <path d="M2 34C-2 18 2 6 8 0C20 4 28 12 30 24Z" fill={COCHI2} transform={en(222, 286.7)} {...k} />
        <path d="M28 34C32 18 28 6 22 0C10 4 2 12 0 24Z" fill={COCHI2} transform={en(270.6, 286.7)} {...k} />
        <ellipse cx={hx} cy={hy} rx="46" ry="44" fill={COCHI} {...k} />
        {[-22, 22].map(d => <g key={d}><ellipse cx={hx + d} cy={hy - 10} rx="4.5" ry="6" fill={C.linea} /><ellipse cx={hx + d + 1.5} cy={hy - 12} rx="1.7" ry="2.4" fill="#fff" /><ellipse cx={hx + d * 1.5} cy={hy + 7} rx="7" ry="4.5" fill="#F0648F" opacity=".7" /></g>)}
        <ellipse cx={hx} cy={hy + 9} rx="18" ry="12.5" fill="#FBC4D4" {...k} />
        {[-7, 7].map(d => <ellipse key={d} cx={hx + d} cy={hy + 9} rx="2.5" ry="4" fill={VINO} />)}
        <path d="M0 1.5L2 0C5 5 13 5 16 0L18 1.5C14 8 4 8 0 1.5Z" fill={C.linea} transform={en(hx - 9, hy + 25)} />
        <circle cx="168" cy="377.9" r="42" fill={C.papel} {...k} />
        {/* Las de arriba van atrás. La llave es su lugar: solo cae la que acaba de entrar */}
        {LUGARES.slice(0, Math.max(0, monedas)).map(([a, b], i) => <g key={i} className="mk-cae" style={{ animationDelay: `${(i % 3) * 0.06}s` }}><MonedaG x={168 + a} y={377.9 + b} d={18} sw={1.4} /></g>).reverse()}
        <Flor x={121.2} y={355} /><Flor x={139.2} y={326.6} color="#B9A0E6" /><Flor x={216.6} y={400.7} /><Flor x={115.8} y={385.5} color="#B9A0E6" /><Flor x={hx} y={hy - 30} />
      </g>
    </g>
  );
}

// ── El cuarto ── la mesa con sarape llega a las orillas en pantallas anchas
const ANCHO = { x: -800, width: 2000 };
export const Mesa = ({ y = 440 }) => (
  <g>
    <rect {...ANCHO} y={y} height="20" fill="#E3B98C" {...linea()} />
    {LISTAS.map((c, i) => <rect key={c} {...ANCHO} y={y + 20 + i * 4.8} height="5.4" fill={c} />)}
    <rect {...ANCHO} y={y + 19} height="2.2" fill={C.linea} />
  </g>
);
export const Cuarto = () => (
  <g>
    <rect x="16" y="296" width="70" height="12" rx="3" fill={MADERA} {...linea()} />
    <path d="M11 34V8C11 3 13 0 17 0C21 0 23 3 23 8V20H26V14C26 9 34 9 34 14V22C34 26 31 28 28 28H23V34ZM11 24H7C3 24 0 22 0 18V12C0 7 8 7 8 12V16H11Z" fill="#7DBB7A" transform={en(34, 246)} {...linea()} />
    <path d="M0 0H30L26 20H4Z" fill="#F58A5C" transform={en(36, 276)} {...linea()} /><ellipse cx="51" cy="246" rx="5" ry="5.5" fill="#F6A9BD" {...linea(1.6)} />
    <rect x="312" y="238" width="56" height="60" rx="8" fill={MADERA} {...linea()} /><rect x="319" y="245" width="42" height="46" rx="4" fill="#FFE3D3" {...linea(1.8)} /><CorazonC x={340} y={268} w={24} />
  </g>
);
// El cuarto completo con los dos pandas. `children` va encima (monedas y brillos)
export const EscenaCuarto = ({ monedas, cuarto = true, alReves, brinca, minimo, children }) => (
  <Lienzo y0={222} alto={262} minimo={minimo || "min(230px, 25vh)"}>
    <Capa>{cuarto && <Cuarto />}<Mesa /></Capa>
    <Imagen src={alReves ? PANDA.b : PANDA.a} x={3} y={318} w={86} /><Imagen src={alReves ? PANDA.a : PANDA.b} x={303} y={318} w={86} />
    <Capa><g key={brinca} className={brinca ? "mk-brinca" : undefined}><Cochinito monedas={monedas} /></g>{children}</Capa>
  </Lienzo>
);

const PAPELES = ["#E8608C", "#FBE08A", "#B9A0E6", "#F58A5C", "#FFFFFF", "#7CC7B8", "#E8608C", "#FBE08A"];
export const PapelPicado = () => (
  <div aria-hidden="true" style={{ position: "relative", flexShrink: 0, height: 35, marginTop: 10, overflow: "hidden", borderTop: `2.2px solid ${C.linea}` }}>
    <svg viewBox="0 0 2688 35" width="2688" height="35" style={{ position: "absolute", left: "50%", marginLeft: -1344, top: -1 }}>
      {Array.from({ length: 56 }, (_, i) => { const c = PAPELES[i % 8]; return <g key={i} transform={en(2 + i * 48, 0)}><path d="M0 0H44V25L36.7 32L29.3 25L22 32L14.7 25L7.3 32L0 25Z" fill={c} {...linea(1.8)} /><CorazonC x={22} y={13} w={13} color={c === "#FFFFFF" ? C.fuerte : C.papel} /></g>; })}
    </svg>
  </div>
);

// ── Íconos de las monedas favoritas ── centrados en 0, en una moneda de 68
export const DIBUJOS = {
  mensaje: <><path d="M4 0H26C28 0 30 2 30 4V15C30 17 28 19 26 19H14L7 26V19H4C2 19 0 17 0 15V4C0 2 2 0 4 0Z" fill={C.tinta} transform={en(-15, -14, 1)} /><CorazonC y={-4} w={11} color="#fff" /></>,
  pregunta: <text textAnchor="middle" y="13" fontFamily={T.fontTitle} fontWeight="800" fontSize="38" fill={C.tinta}>?</text>,
  cafe: <path fillRule="evenodd" d="M3 8H22V11H25C31 11 31 21 25 21H22C21 25 19 27 16 27H9C5 27 3 23 3 19ZM22 14V18H25C27 18 27 14 25 14ZM8 0H10V5H8ZM14 0H16V5H14Z" fill={C.tinta} transform={en(-15, -14)} />,
  risa: <>{[-10, 10].map(x => <ellipse key={x} cx={x} cy="-6" rx="3.4" ry="4.6" fill={C.tinta} />)}<path d="M0 0H28C27 9 21 14 14 14C7 14 1 9 0 0Z" fill={C.tinta} transform={en(-14, 3)} /></>,
  flor: <Flor color={C.fuerte} s={2.4} />,
  celular: <><path fillRule="evenodd" d="M3 0H19C21 0 22 1 22 3V29C22 31 21 32 19 32H3C1 32 0 31 0 29V3C0 1 1 0 3 0ZM4 4V25H18V4Z" fill={C.tinta} transform={en(-11, -16)} /><path d="M-18 17L18 -17" stroke={C.fuerte} strokeWidth="4" /></>,
  casa: <path d="M15 0L30 13H26V29H18V19H12V29H4V13H0Z" fill={C.tinta} transform={en(-16, -16, 1.07)} />,
  arbol: <><rect x="-4" y="2" width="8" height="15" fill="#8A5A3C" />{[[-8, -1, 8.5], [8, -1, 8.5], [0, -9, 9.5]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#5FA35C" />)}</>,
  tele: <><path fillRule="evenodd" d="M3 0H27C29 0 30 1 30 3V18C30 20 29 21 27 21H3C1 21 0 20 0 18V3C0 1 1 0 3 0ZM4 4V17H26V4ZM8 22H22V25H8Z" fill={C.tinta} transform={en(-16, -13, 1.07)} /><CorazonC y={-2} w={11} /></>,
  corazon: <CorazonC y={1} w={34} />, // las que solo tenía la versión anterior
};
export const MonedaIcono = ({ icono, elegida, size = 68 }) => (
  <svg viewBox="-41 -41 82 82" width={(size * 82) / 68} height={(size * 82) / 68} aria-hidden="true" style={{ flexShrink: 0, display: "block" }}>
    {elegida && <circle r="41" fill={C.fuerte} className="mj-pop" />}
    <circle r="34" fill={elegida ? ORO : "#FDEEBB"} {...linea(2.4)} />{DIBUJOS[icono]}
  </svg>
);
