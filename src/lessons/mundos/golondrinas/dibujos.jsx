// Dibujos de las golondrinas (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla7-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React from "react";
import { C } from "../jacaranda/dibujos";
import { Capa, Imagen, Lienzo, PANDA } from "../cobija/dibujos";

export { C, Capa, Imagen, PANDA };
export const FONDO = { cielo: "#CBE6F8", lila: "#E3D9F8", amarillo: "#FFEEBD", verde: "#D5EBCD", durazno: "#FFD9CF" };
export const PAPEL = "#FFFAF0", TURQUESA = "#7FCFC0", PARED = "#F9B7C4", LILA = "#D6C6F5";
const linea = { stroke: C.linea, strokeWidth: 2.2, strokeLinejoin: "round" };
// Colores de cada pajarito: [cuerpo, cola, ala]
export const AVES = [
  ["#4A5AA8", "#36458C", "#6C7ED0"], ["#8A5BB0", "#6B4390", "#A980CC"], ["#D9772F", "#B05A1C", "#EB9A5C"],
  ["#3F8F86", "#2C6E66", "#65B0A6"], ["#C04A78", "#97345A", "#D97A9F"], ["#6C7ED0", "#4A5AA8", "#93A2E4"],
];
export const ave = i => AVES[i % AVES.length];

// Golondrina volando (130 × 100). Mira a la izquierda; con `derecha`, al otro lado
export function Golondrina({ x = 0, y = 0, s = 1, derecha, color = AVES[0] }) {
  const [cuerpo, cola, ala] = color;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${derecha ? " translate(130 0) scale(-1 1)" : ""}`}>
      <path d="M92 52L128 38L112 59L130 78L88 70Z" fill={cola} {...linea} />
      <path className="mg-ala" d="M50 38C46 18 58 4 80 0C82 16 78 32 70 44Z" fill={cola} {...linea} />
      <path d="M20 52C20 34 36 26 54 28C76 30 92 46 106 61C90 74 70 80 52 78C32 76 20 68 20 52Z" fill={cuerpo} {...linea} />
      <path d="M22 58C36 66 62 67 98 65C86 73 68 77.5 52 76.5C36 75 25 68 22 58Z" fill={PAPEL} />
      <path d="M21.5 47C28 46 35 50 35 56C35 62 29 64 23.5 61C21 57 20.5 51 21.5 47Z" fill="#F58A5E" />
      <path d="M20 45L7 52L20 56Z" fill="#FBC04A" {...linea} strokeWidth="1.8" />
      <circle cx="37" cy="44" r="4.6" fill="#2B2440" /><circle cx="35.2" cy="42.2" r="1.7" fill="#fff" /><ellipse cx="45" cy="53" rx="4.3" ry="3.2" fill="#F5A3B8" />
      <path className="mg-ala" d="M54 52C60 30 82 15 110 14C105 36 90 57 68 63C58 64 53 60 54 52Z" fill={ala} {...linea} />
    </g>
  );
}
export const GolondrinaSola = ({ ancho = 104, color, derecha = true }) => (
  <svg viewBox="4 -2 128 84" width={ancho} aria-hidden="true" style={{ flexShrink: 0, display: "block", overflow: "visible" }}><Golondrina derecha={derecha} color={color} /></svg>
);

// Pajarito asomado: (x, y) es el centro de su cabeza
export const Cara = ({ x = 0, y = 0, k = 1, color = AVES[0][0], pop, espera = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}><g className={pop ? "mg-pop" : undefined} style={pop ? { animationDelay: `${espera}ms` } : undefined}>
    <circle r="14" fill={color} {...linea} />
    <ellipse cx="-3" cy="7" rx="7" ry="5" fill="#F58A5E" />
    <path d="M-11 -1L-20 3L-11 7Z" fill="#FBC04A" {...linea} strokeWidth="1.6" />
    <circle cx="-5" cy="-2" r="2.8" fill="#2B2440" /><circle cx="-5.8" cy="-2.9" r="1" fill="#fff" /><ellipse cx="3" cy="3" rx="2.7" ry="2.1" fill="#F5A3B8" />
  </g></g>
);
export const Pajarito = ({ t = 36, color }) => (
  <svg viewBox="-22 -16 38 32" width={t} aria-hidden="true" style={{ flexShrink: 0, display: "block", overflow: "visible" }}><Cara color={color} /></svg>
);
export const Lapiz = ({ t = 32 }) => (
  <svg viewBox="-16 -16 32 32" width={t} aria-hidden="true" style={{ flexShrink: 0, display: "block" }}>
    <circle r="14" fill={LILA} {...linea} strokeWidth="2" /><path d="M-7 7L-5.5 1.5L3 -7L7 -3L-1.5 5.5Z" fill={C.tinta} />
  </svg>
);

// ── La fachada ── coordenadas del diseño (390 de ancho); se alarga a los lados para pantallas anchas
const LADOS = Array.from({ length: 53 }, (_, i) => i - 20);
export const Pared = ({ color = PARED, tejas = true }) => (
  <Capa>
    <rect x="-640" y={tejas ? 204 : 184} width="1670" height="300" fill={color} />
    {!tejas && <path d="M-640 184H1030" {...linea} />}
    <rect x="-640" y="452" width="1670" height="60" fill={TURQUESA} {...linea} />
    {LADOS.map(i => <path key={i} d={`M${18 + i * 40} 461l10 10l-10 10l-10 -10Z`} fill={i % 2 ? C.amarillo : PAPEL} />)}
    {tejas && LADOS.map(i => <path key={i} transform={`translate(${i * 30} 184)`} d="M0 0H30V18C30 28 24 34 15 34C6 34 0 28 0 18Z" fill={i % 2 ? "#F3A071" : "#E67F55"} {...linea} />)}
  </Capa>
);
// `corto`: en pantallas bajitas se acerca a los globos para que se lean
export const Escena = ({ pared, corto, children, minimo = "min(230px, 22vh)" }) => (
  <Lienzo y0={182} alto={309} corto={corto} minimo={minimo}><Pared {...pared} /><div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 491 }}>{children}</div></Lienzo>
);
// Ventana con los pandas platicando
export const Ventana = ({ x, y, w, h, pandas }) => (
  <>
    <Capa><rect x={x} y={y} width={w} height={h} rx="12" fill="#5A9FD4" {...linea} /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 10} rx="6" fill="#FFF0C2" {...linea} /></Capa>
    <Imagen src={PANDA.platicando} {...pandas} />
    <Capa><rect x={x - 10} y={y + h - 12} width={w + 20} height="18" rx="8" fill={C.amarillo} {...linea} /></Capa>
  </>
);
const PUNTOS = [[14, 11], [28, 19], [44, 12], [60, 20], [76, 11], [42, 26]];
export const NidoChico = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M2 4C2 0 94 0 94 4C94 24 74 33 48 33C22 33 2 24 2 4Z" fill="#B98258" {...linea} />{PUNTOS.map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx="2.8" ry="1.9" fill="#8F5F3D" />)}</g>
);
const PUNTOS_G = [[30, 17], [60, 32], [92, 18], [124, 38], [154, 20], [186, 32], [212, 16], [96, 46], [152, 47]];
export const NidoGrande = ({ pajaros = 5 }) => (
  <g>
    {AVES.slice(0, pajaros).map(([c], i) => <Cara key={c} x={195 + (i - (pajaros - 1) / 2) * 42} y={246} k={1.3} color={c} pop espera={200 + i * 130} />)}
    <g transform="translate(76 258)"><path d="M4 6C4 0 234 0 234 6C234 42 184 58 119 58C54 58 4 42 4 6Z" fill="#B98258" {...linea} />{PUNTOS_G.map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx="4" ry="2.6" fill="#8F5F3D" />)}</g>
  </g>
);
export const Maceta = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    {[[2, 424], [18, 414], [36, 418], [52, 425], [27, 428]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="13" fill="#7DBB72" {...linea} strokeWidth="2" />)}
    {[[0, 418], [15, 408], [34, 411], [53, 419], [24, 423], [42, 428]].map(([a, b]) => <g key={a}><circle cx={a} cy={b} r="6.5" fill={C.fuerte} {...linea} strokeWidth="1.6" /><circle cx={a} cy={b} r="2.1" fill={C.amarillo} /></g>)}
    <path d="M0 434H56V446H51L45 484H11L5 446H0Z" fill="#5A9FD4" {...linea} /><circle cx="28" cy="464" r="6" fill={PAPEL} />
  </g>
);
export const Nube = ({ w = 92, style }) => (
  <svg viewBox="0 0 90 40" width={w} aria-hidden="true" style={{ position: "absolute", ...style }}><path d="M20 38C4 38 0 22 14 18C14 4 36 0 42 11C52 2 70 8 68 20C86 18 90 38 72 38Z" fill="#fff" /></svg>
);
const CONFETI = [[24, 240, C.amarillo], [48, 268, "#fff"], [20, 300, TURQUESA], [56, 322, C.fuerte], [28, 350, "#fff"], [74, 356, C.amarillo], [366, 240, TURQUESA], [342, 268, C.amarillo], [370, 300, "#fff"], [334, 320, C.fuerte], [362, 350, C.amarillo], [316, 356, "#fff"]];
export const Confeti = () => CONFETI.map(([x, y, c], i) => <circle key={i} className="mg-cae" style={{ animationDelay: `${-i * 0.7}s` }} cx={x} cy={y} r="4.6" fill={c} />);

// El nido lleno, con los pandas y las macetas (final y semilla terminada)
export const EscenaNidoLleno = ({ pajaros = 5, minimo }) => (
  <Escena minimo={minimo}>
    <Capa><Confeti /><NidoGrande pajaros={pajaros} /></Capa>
    <Imagen src={PANDA.corazon} x={104} y={326} w={182} />
    <Capa><Maceta x={22} /><Maceta x={312} /></Capa>
  </Escena>
);
