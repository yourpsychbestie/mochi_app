// Dibujos de la cómoda (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla3-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React from "react";
import { T } from "../../ui";
import { C as BASE } from "../jacaranda/dibujos";
import { Lienzo, Capa, Imagen, PANDA, CorazonG, Estrella } from "../fuerte/dibujos";

export { Lienzo, Capa, Imagen, PANDA, CorazonG };
export const C = { ...BASE, pared: "#FFF0C2", frente: "#F28AA8", naranja: "#F9B27C", turquesa: "#7FCFC0", turquesaOscuro: "#4FAE9F", adentro: "#5C3F60", tarjeta: "#FDE0E8" };
const linea = { stroke: C.linea, strokeWidth: 2.4, strokeLinejoin: "round", strokeLinecap: "round" };

// ── Cosas que se guardan y se regalan ── (64 × 64, apoyadas abajo)
const COSAS = {
  concha: <><path d="M3 56C3 26 16 8 32 8S61 26 61 56C61 60 59 62 55 62H9C5 62 3 60 3 56Z" fill={C.rosa} {...linea} /><path d="M27 11C17 22 13 40 13 57C17 42 21 24 27 11ZM32 10C29 26 29 44 32 59C35 44 35 26 32 10ZM37 11C43 24 47 42 51 57C51 40 47 22 37 11Z" fill="#fff" /></>,
  taza: <><path d="M46 28H52C62 28 62 48 50 48H44" fill="none" stroke={C.linea} strokeWidth="8" /><path d="M46 28H52C60 28 60 48 50 48H44" fill="none" stroke="#C9764C" strokeWidth="3.6" /><path d="M6 20L10 58C10 61 12 62 15 62H39C42 62 44 61 44 58L48 20Z" fill="#D98A5F" {...linea} /><ellipse cx="27" cy="20" rx="21" ry="6" fill="#6B3F2A" {...linea} /><CorazonG x={20} y={36} w={14} color={C.papel} /><path d="M20 10C17 7 22 5 19 1M33 10C30 7 35 5 32 1" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></>,
  libro: <g transform="rotate(7 32 36)"><rect x="12" y="6" width="42" height="56" rx="4" fill="#6FB4DE" {...linea} /><path d="M15 8H20V60H15Z" fill="#3F86B4" /><CorazonG x={27} y={25} w={19} color={C.papel} /></g>,
  taco: <><path d="M8 44C12 14 52 14 58 44Z" fill="#8FC27B" {...linea} /><circle cx="22" cy="28" r="5" fill={C.fuerte} /><circle cx="36" cy="24" r="5" fill="#C9764C" /><circle cx="47" cy="32" r="5" fill={C.fuerte} /><path d="M3 58C3 32 18 26 32 32C46 26 61 34 61 58C61 61 59 62 56 62H8C5 62 3 61 3 58Z" fill="#FFD27A" {...linea} /></>,
  vaso: <><path d="M12 24C10 8 54 8 52 24Z" fill="#FFF4CF" {...linea} />{[[21, 18], [31, 14], [41, 18]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#FFC93D" />)}<path d="M10 24H54L48 59C48 61 46 62 44 62H20C18 62 16 61 16 59Z" fill="#fff" {...linea} /><path d="M21 27L24 59M32 27V59M43 27L40 59" stroke={C.fuerte} strokeWidth="4" /></>,
  helado: <><path d="M18 34L32 63L46 34Z" fill="#E0AD6E" {...linea} /><circle cx="32" cy="20" r="17" fill={C.rosa} {...linea} /><path d="M14 27C18 36 24 28 28 33C33 38 38 29 41 32C46 35 49 32 50 26" fill={C.rosa} {...linea} /><circle cx="37" cy="13" r="3.4" fill="#fff" /></>,
  bolsa: <><path d="M12 8H52L49 14V54L53 62H11L15 54V14Z" fill={C.fuerte} {...linea} /><circle cx="32" cy="34" r="12" fill={C.amarillo} {...linea} /><CorazonG x={26} y={29} w={12} /></>,
  frasco: <><rect x="24" y="3" width="16" height="12" rx="3" fill={C.lila} {...linea} /><rect x="13" y="15" width="38" height="47" rx="9" fill="#9FDCC8" {...linea} /><rect x="19" y="29" width="26" height="20" rx="4" fill="#fff" /><CorazonG x={25} y={33} w={14} /></>,
  perfume: <><rect x="22" y="2" width="20" height="13" rx="3" fill={C.lila} {...linea} /><rect x="27" y="15" width="10" height="8" fill={C.amarillo} {...linea} /><rect x="7" y="23" width="50" height="39" rx="8" fill={C.lila} {...linea} /><rect x="16" y="33" width="32" height="19" rx="4" fill="#fff" /><CorazonG x={25} y={36} w={14} /></>,
  flor: <><path d="M32 30V63M32 50C24 50 20 45 20 40C28 40 32 44 32 50Z" fill="#7FB866" stroke="#7FB866" strokeWidth="4" strokeLinejoin="round" /><g fill={C.rosa} {...linea}>{[0, 72, 144, 216, 288].map(a => <circle key={a} cx="32" cy="10" r="8.6" transform={`rotate(${a} 32 21)`} />)}</g><circle cx="32" cy="21" r="7.5" fill={C.amarillo} {...linea} /></>,
  disco: <><circle cx="32" cy="35" r="27" fill="#5C3F60" {...linea} /><circle cx="32" cy="35" r="19" fill="none" stroke="#8A6C90" strokeWidth="2" /><circle cx="32" cy="35" r="10" fill={C.fuerte} {...linea} /><circle cx="32" cy="35" r="2.6" fill="#fff" /></>,
  foto: <g transform="rotate(-6 32 34)"><rect x="8" y="6" width="48" height="55" rx="4" fill="#fff" {...linea} /><rect x="14" y="12" width="36" height="32" rx="2" fill={C.azul} /><path d="M14 44L26 28L34 37L41 31L50 44Z" fill="#8FC27B" /><circle cx="42" cy="20" r="5" fill="#FFC93D" /></g>,
  nota: <><rect x="6" y="14" width="52" height="48" rx="5" fill="#fff" {...linea} /><path d="M7 17L32 42L57 17" fill={C.tarjeta} {...linea} /><CorazonG x={23} y={32} w={18} /></>,
  tarjeta: <><path d="M10 8H50C53 8 54 10 54 12V58C54 61 52 62 50 62H10Z" fill={C.azul} {...linea} /><path d="M18 22H46M18 32H46M18 42H36" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>,
  corazon: <path d="M32 61C10 44 3 34 3 22C3 12 11 5 19 5C25 5 29 8 32 14C35 8 39 5 45 5C53 5 61 12 61 22C61 34 54 44 32 61Z" fill={C.durazno} {...linea} />,
};
export const HAY_DIBUJO = Object.keys(COSAS);
// Lo que escribió no tiene dibujo propio: es una notita
export const Cosa = ({ id, t = 64, ...x }) => <svg viewBox="0 -2 64 66" width={t} height={t * 66 / 64} aria-hidden="true" style={{ display: "block", flexShrink: 0, overflow: "visible" }} {...x}>{COSAS[id] || COSAS.nota}</svg>;

export const Mono = ({ x, y, w = 40, color = C.fuerte }) => <path d="M20 18C6 20 0 14 2 7C4 -2 16 2 20 14C24 2 36 -2 38 7C40 14 34 20 20 18Z" fill={color} {...linea} transform={`translate(${x} ${y}) scale(${w / 40})`} />;
export const Regalito = ({ x, y, w = 50, caja = "#F7A07D", tapa = C.fuerte }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 50})`}>
    <Mono x={9} y={0} w={32} color={tapa} /><path d="M4 24H46V48C46 51 44 53 41 53H9C6 53 4 51 4 48Z" fill={caja} {...linea} /><path d="M21 25H29V52H21Z" fill={C.papel} /><rect x="0" y="14" width="50" height="11" rx="3" fill={tapa} {...linea} />
  </g>
);

// ── La cómoda ── cinco cajones en tres filas; la fila del cajón abierto crece
export const LUGARES = [{ fila: 0, x: 57, w: 134, color: C.amarillo }, { fila: 0, x: 201, w: 133, color: C.lila }, { fila: 1, x: 57, w: 277, color: C.frente, ancho: true }, { fila: 2, x: 57, w: 134, color: C.naranja }, { fila: 2, x: 201, w: 133, color: C.azul }];
const ARRIBA = 285, JUNTO = 14;
export const PISO = { y: 540, color: "#F9C3A8", borde: "8px solid #fff" };
const Perilla = () => <span style={{ width: 14, height: 14, boxSizing: "border-box", borderRadius: "50%", border: `2px solid ${C.linea}`, background: C.fuerte, boxShadow: "inset 0 0 0 1.4px #fff" }} />;

function Cajon({ lugar, y, h, abierto, label, cosas = [], ...boton }) {
  const Caja = boton.onClick ? "button" : "span";
  const frente = !abierto ? h : lugar.ancho ? 60 : label ? 50 : 36;
  const sale = abierto && lugar.ancho ? 13 : 0; // el cajón ancho abierto sobresale hasta la orilla del mueble
  // Se asoman por arriba del frente: el resto queda detrás
  const t = lugar.ancho ? 64 : h > 100 ? 50 : 38, asoma = Math.min(t - 6, h - frente + 2);
  return (
    <Caja {...(boton.onClick ? { type: "button", ...boton } : {})} className="mc-cajon" style={{ position: "absolute", left: lugar.x, top: y, width: lugar.w, height: h, padding: 0, border: "none", background: "transparent", cursor: boton.onClick ? "pointer" : undefined }}>
      {abierto && (
        <span style={{ position: "absolute", inset: `0 2px ${frente - 6}px`, boxSizing: "border-box", border: `2.4px solid ${C.linea}`, borderBottom: "none", borderRadius: "8px 8px 0 0", background: C.adentro, overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "space-evenly" }}>
          {cosas.map((x, i) => <span key={x.id ?? i} className="mc-guarda" style={{ marginBottom: asoma - t }}><Cosa id={x.dibujo} t={t} /></span>)}
        </span>
      )}
      {sale > 0 && <span style={{ position: "absolute", left: 4 - sale, right: 4 - sale, bottom: -8, height: 30, boxSizing: "border-box", borderRadius: 12, border: `2.4px solid ${C.linea}`, background: C.fuerteSombra }} />}
      <span className="mc-frente" style={{ position: "absolute", left: -sale, right: -sale, bottom: 0, height: frente, boxSizing: "border-box", borderRadius: 10, border: `2.4px solid ${C.linea}`, background: lugar.color, color: C.tinta, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
        {label && <span style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: lugar.ancho ? 17.5 : 15, lineHeight: 1 }}>{label}</span>}
        {lugar.ancho
          ? <span style={{ width: "44%", display: "flex", alignItems: "center", justifyContent: "space-between" }}><Perilla /><svg viewBox="0 0 18 16" width={label ? 15 : 26} aria-hidden="true"><CorazonG x={0} y={0} color="#fff" /></svg><Perilla /></span>
          : <Perilla />}
      </span>
    </Caja>
  );
}

const Mueble = () => (
  <g {...linea}>
    <path d="M62 550H86V579C86 582 84 583 82 583H66C64 583 62 582 62 579ZM304 550H328V579C328 582 326 583 324 583H308C306 583 304 582 304 579Z" fill={C.turquesaOscuro} />
    <rect x="43" y="262" width="304" height="297" rx="10" fill={C.turquesa} /><rect x="29" y="257" width="332" height="14" rx="7" fill={C.turquesaOscuro} />
  </g>
);
const Flores = () => (
  <g>
    <path d="M59 210V230M75 214V230" stroke="#7FB866" strokeWidth="3" />
    {[[59, 204, C.rosa], [75, 211, C.lila]].map(([x, y, c]) => <g key={x} fill={c}>{[0, 72, 144, 216, 288].map(a => <circle key={a} cx={x} cy={y - 7} r="5" transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="4" fill={C.amarillo} /></g>)}
    <path d="M59 227H77C77 236 85 238 85 246C85 253 81 256 75 256H61C55 256 51 253 51 246C51 238 59 236 59 227Z" fill="#fff" {...linea} /><CorazonG x={61} y={239} w={14} color="#6FB4DE" />
  </g>
);
const LUNARES = [[25, 194], [63, 180], [333, 176], [369, 200], [17, 304], [375, 314], [21, 414], [373, 424], [17, 504], [375, 514]];
const BRILLOS = [[24, 344, 18, C.fuerte], [20, 376, 12, "#F7A07D"], [352, 352, 18, C.lila], [356, 382, 12, C.fuerte]];

// `alturas`: alto de cada fila (suman 228); `abiertos`: ids; `bajar`: deja lugar arriba para los banderines
export function Comoda({ cajones, alturas = [76, 76, 76], abiertos = [], bajar = 0, conTexto, cosasDe, alTocar, etiqueta, children }) {
  const y = alturas.map((_, i) => ARRIBA + alturas.slice(0, i).reduce((s, h) => s + h + JUNTO, 0));
  return (
    <Lienzo piso={PISO}>
      <Capa><g fill="#FFDF8F">{LUNARES.map(([x, yy]) => <circle key={`${x}${yy}`} cx={x} cy={yy} r="4" />)}</g>{BRILLOS.map(([x, yy, t, c], i) => <Estrella key={yy} x={x} y={yy} t={t} color={c} i={i} />)}</Capa>
      {children}
      <div style={{ position: "absolute", inset: 0, transform: bajar ? `translateY(${bajar}px)` : undefined }}>
        <Capa><Mueble /><Flores /><Regalito x={297} y={203} caja={bajar ? C.amarillo : "#F7A07D"} /></Capa>
        <Imagen src="/raices/pandas-asomados.webp" x={103} y={167} w={178} />
        {cajones.map((c, i) => {
          const l = LUGARES[i], abierto = abiertos.includes(c.id);
          return <Cajon key={c.id} lugar={l} y={y[l.fila]} h={alturas[l.fila]} abierto={abierto} label={conTexto ? c.label : ""} cosas={cosasDe?.(c.id)}
            {...(alTocar ? { onClick: () => alTocar(c.id), "aria-expanded": abierto, "aria-label": etiqueta?.(c) || c.label } : {})} />;
        })}
      </div>
    </Lienzo>
  );
}

// ── Papel de regalo ── dentro de un <svg>, en una caja de w × h
export function Patron({ patron, w, h, color = "#fff", t = 14 }) {
  const n = Math.ceil(w / (t * 2.6)), m = Math.ceil(h / (t * 2.1));
  if (patron === "rayas") return <g fill={color}>{Array.from({ length: Math.ceil(w / (t * 1.6)) }, (_, i) => <rect key={i} x={t * 0.6 + i * t * 1.6} width={t * 0.62} height={h} />)}</g>;
  return <g>{Array.from({ length: n * m }, (_, i) => {
    const f = Math.floor(i / n), x = (i % n) * t * 2.6 + (f % 2 ? t * 1.7 : t * 0.5), y = f * t * 2.1 + t * 0.6;
    return patron === "corazones" ? <CorazonG key={i} x={x} y={y} w={t} color={color} /> : <circle key={i} cx={x + t / 2} cy={y + t / 2} r={t * 0.36} fill={color} />;
  })}</g>;
}

// Muestrita del papel (44 × 44)
export const Muestra = ({ patron }) => (patron === "rayas"
  ? <g fill="#fff">{[8, 20, 32].map(x => <rect key={x} x={x} width="5" height="44" />)}</g>
  : patron === "corazones" ? <><CorazonG x={7} y={9} w={15} color="#fff" /><CorazonG x={22} y={24} w={15} color="#fff" /></>
    : <g fill="#fff">{[[12, 12], [32, 12], [22, 22], [12, 32], [32, 32]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4.2" />)}</g>);

const COLORES_BANDERIN = [C.rosa, C.amarillo, C.azul, C.lila, C.verde];
export const Banderines = () => (
  <Capa>
    {Array.from({ length: 22 }, (_, i) => (
      <g key={i} transform={`translate(${-232 + i * 39} 160)`}><path d="M0 0H34V18C34 24 24 24 22.6 17C22 24 12 24 11.4 17C10 24 0 24 0 18Z" fill={COLORES_BANDERIN[i % 5]} {...linea} /><CorazonG x={12} y={4} w={10} color="#fff" /></g>
    ))}
    <path d="M-400 160H790" stroke={C.linea} strokeWidth="4" />
  </Capa>
);

export const ICONO = {
  dinero: <><circle cx="24" cy="21" r="17" fill={C.naranja} {...linea} /><text x="24" y="28" textAnchor="middle" fontFamily="'Baloo 2'" fontWeight="800" fontSize="20" fill={C.tinta}>$</text></>,
  olvido: <><rect x="8" y="6" width="32" height="31" rx="3" fill={C.azul} {...linea} /><path d="M8 9C8 7 9 6 11 6H37C39 6 40 7 40 9V17H8Z" fill={C.fuerte} {...linea} /><CorazonG x={17} y={20} w={14} color="#fff" /></>,
  gusto: <g transform="translate(7 5) scale(1.9)"><path d="M9 16C2.5 11 0 8 0 5C0 2 2.3 0 4.8 0C6.7 0 8.1 1 9 2.5C9.9 1 11.3 0 13.2 0C15.7 0 18 2 18 5C18 8 15.5 11 9 16Z" fill={C.rosa} stroke={C.linea} strokeWidth="1.3" /></g>,
  ideas: <Regalito x={5} y={1} w={38} caja={C.lila} tapa={C.lila} />,
  otra: <><circle cx="24" cy="21" r="16" fill={C.verde} {...linea} /><path d="M24 15V27M18 21H30" stroke={C.tinta} strokeWidth="3.6" strokeLinecap="round" /></>,
};
