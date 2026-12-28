// Dibujos del paraguas (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla15-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React from "react";
import { T } from "../../ui";
import { conPareja, Encabezado } from "../puente/base";
import { AGUA, C, Capa, Imagen, Lienzo, Loma, Nube, PANDA, Pastilla } from "../puente/dibujos";

export { AGUA, C, Capa, Imagen, Lienzo, Loma, Nube, PANDA, Pastilla };
export const GRIS = "#D9D5E6";
const GOTA = "#5B97C7", MADERA = "#C4915F";
const linea = { stroke: C.linea, strokeWidth: 2.4, strokeLinejoin: "round" };
const NUBE = "M16 34C6 34 0 28 0 21C0 14 7 9 14 11C18 3 30 -2 40 4C50 -1 62 4 64 13C74 11 84 16 84 24C84 30 78 34 70 34Z";

export const NubeG = ({ x, y, w = 84, color = GRIS }) => <path d={NUBE} transform={`translate(${x} ${y}) scale(${w / 84})`} fill={color} {...linea} vectorEffect="non-scaling-stroke" />;
export const Charco = ({ x, y, rx = 34 }) => <ellipse cx={x} cy={y} rx={rx} ry="8" fill={AGUA} {...linea} />;

// Gotas [x, y]: cada una cae a su ritmo
export const Lluvia = ({ gotas }) => (
  <g stroke={GOTA} strokeWidth="3" strokeLinecap="round">
    {gotas.map(([x, y], i) => <path key={`${x}_${y}`} className="mg-gota" style={{ animationDelay: `${-((i * 0.37) % 1.3)}s` }} d={`M${x} ${y}l-5 16`} />)}
  </g>
);

// Paraguas abierto: `x` es el centro, `y` la punta, `w` lo ancho y `palo` hasta dónde llega el mango (en sus medidas de 260 de ancho)
export const Paraguas = ({ x = 0, y = 0, w = 260, palo = 200 }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 260})`}>
    <rect x="-3.5" y="0" width="7" height={palo} rx="2" fill={MADERA} {...linea} />
    <g transform="translate(-130 12)" {...linea}>
      <path d="M0 96C4 40 60 2 130 2C200 2 256 40 260 96C246 80 222 80 208 96C194 80 170 80 156 96C146 82 114 82 104 96C90 80 66 80 52 96C38 80 14 80 0 96Z" fill={C.rosa} />
      <path d="M78 0C40 14 8 50 0 94C14 78 38 78 52 94C62 80 94 80 104 94C118 78 142 78 156 94C148 50 116 14 78 0Z" transform="translate(52 2)" fill={C.amarillo} />
      <path d="M26 0C12 26 2 60 0 94C10 80 42 80 52 94C50 60 40 26 26 0Z" transform="translate(104 2)" fill={C.rosa} />
    </g>
  </g>
);

// El campo donde llueve. Se ve completo hasta la bandeja
// `corto`: en pantallas bajitas, el pedazo que se dibuja
export const Campo = ({ children, minimo = "min(236px, 28vh)", corto }) => <Lienzo y0={176} alto={332} minimo={minimo} corto={corto}>{children}</Lienzo>;
export const Piso = () => <Loma y={436} />;

// Título y explicación, con los renglones parejos
export const Titulo = ({ p, nombre, children = p.subtitulo }) => <Encabezado titulo={p.titulo}>{children && <span style={{ display: "block", textWrap: "balance" }}>{conPareja(children, nombre)}</span>}</Encabezado>;

export const Letrero = ({ children, color, style }) => (
  <div style={{ boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 11, border: `2.2px solid ${C.linea}`, background: color, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15, lineHeight: 1, ...style }}>{children}</div>
);
