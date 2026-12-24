// Dibujos del fuerte de cobijas (diseño aprobado el 23 dic 2026: prototipos/semillas/semilla2-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React, { useEffect, useRef, useState } from "react";
import { T } from "../../ui";
import { IMG } from "../../textos";
import { C } from "../jacaranda/dibujos";

export { C };
export const PANDA = { a: "/lessons/jacaranda/panda-a.webp", b: "/lessons/jacaranda/panda-b.webp", sentados: IMG.sentados.src, corazon: IMG.corazon.src };
// Color de cada cojín, por su lugar en la lista de opciones
export const COLORES = [C.amarillo, C.durazno, C.lila, C.verde, C.durazno, C.lila, C.azul, C.rosa];

const TECHO = "M187 0C150 40 70 78 0 96V118C0 140 47 140 47 118C47 140 94 140 94 118C94 140 140 140 140 118C140 140 187 140 187 118C187 140 234 140 234 118C234 140 280 140 280 118C280 140 327 140 327 118C327 140 374 140 374 118V96C304 78 224 40 187 0Z";
const CORTINA = ["M4 0H66C64 70 48 118 26 150C38 190 46 236 50 280H0C6 230 8 190 6 150C2 100 2 50 4 0Z", "M62 0H0C2 70 18 118 40 150C28 190 20 236 16 280H66C60 230 58 190 60 150C64 100 64 50 62 0Z"];
const CORAZON = "M9 16C2.5 11 0 8 0 5C0 2 2.3 0 4.8 0C6.7 0 8.1 1 9 2.5C9.9 1 11.3 0 13.2 0C15.7 0 18 2 18 5C18 8 15.5 11 9 16Z";
const ESTRELLA = "M7 0L9 5L14 7L9 9L7 14L5 9L0 7L5 5Z";
const CANASTA = "M0 0H200L182 118C181 126 176 130 168 130H32C24 130 19 126 18 118Z";
const cojin = (w, h) => `M8 6C${w * 0.3} 1 ${w * 0.7} 1 ${w - 8} 6C${w - 2} 4 ${w} 8 ${w - 3} 13C${w - 1} ${h * 0.4} ${w - 1} ${h * 0.6} ${w - 3} ${h - 13}C${w} ${h - 8} ${w - 2} ${h - 4} ${w - 8} ${h - 6}C${w * 0.7} ${h - 1} ${w * 0.3} ${h - 1} 8 ${h - 6}C2 ${h - 4} 0 ${h - 8} 3 ${h - 13}C1 ${h * 0.6} 1 ${h * 0.4} 3 13C0 8 2 4 8 6Z`;

const linea = { stroke: C.linea, strokeWidth: 2.3, strokeLinejoin: "round" };
export const Estrella = ({ x, y, t = 14, color = "#fff", i = 0 }) => <path d={ESTRELLA} fill={color} className="mf-brilla" style={{ animationDelay: `${-i * 0.7}s` }} transform={`translate(${x} ${y}) scale(${t / 14})`} />;
export const CorazonG = ({ x, y, w = 18, color = C.fuerte }) => <path d={CORAZON} fill={color} transform={`translate(${x} ${y}) scale(${w / 18})`} />;

// Las escenas se dibujan en las medidas del diseño (390 de ancho, de y=156 a y=608) y se encogen para caber.
// `piso`: { y, color, borde } para que el suelo llegue a las orillas en pantallas anchas. `y0` y `alto`: otro recorte de la escena
const W = 390, Y0 = 156, H = 452;
export function Lienzo({ piso, min = "min(250px, 28vh)", y0 = Y0, alto = H, children }) {
  const caja = useRef(null);
  const [s, setS] = useState(0.8);
  useEffect(() => {
    const medir = () => { const r = caja.current; if (r?.clientHeight) setS(Math.min(r.clientWidth / W, r.clientHeight / alto, 1.15)); };
    medir();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={caja} style={{ position: "relative", flex: 1, minHeight: min, overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: (y0 + alto - piso.y) * s, boxSizing: "border-box", background: piso.color, borderTop: piso.borde || `2.3px solid ${C.linea}` }} />
      <div style={{ position: "absolute", left: "50%", bottom: 0, width: W, height: alto, marginLeft: -W / 2, transform: `scale(${s})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 0, top: -y0, width: W, height: y0 + alto }}>{children}</div>
      </div>
    </div>
  );
}
export const Capa = ({ children }) => (
  <svg viewBox={`0 0 ${W} ${Y0 + H}`} width={W} height={Y0 + H} aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>{children}</svg>
);
export const Imagen = ({ src, x, y, w }) => <img src={src} alt="" style={{ position: "absolute", left: x, top: y, width: w, pointerEvents: "none" }} />;

export const PISO = { y: 506, color: "#ECC08F" };
const Tablas = () => <g fill="#D9A873">{[538, 574].map(y => <rect key={y} x="-400" y={y} width="1190" height="8" />)}</g>;
const Ventana = () => (
  <g>
    <path d="M0 27C0 -9 54 -9 54 27V62H0Z" transform="translate(318 160)" fill="#5B4A96" {...linea} />
    <circle cx="345" cy="183" r="11" fill="#FFF0B3" /><circle cx="351" cy="178" r="10" fill="#5B4A96" />
  </g>
);
const Tapete = () => (
  <g>
    <path d="M0 42C0 18 81 0 181 0S362 18 362 42S281 84 181 84S0 66 0 42Z" transform="translate(14 516)" fill="#9FDCC8" {...linea} />
    <ellipse cx="195" cy="558" rx="165" ry="33" fill="#C4EDDF" />
  </g>
);
const FOCOS = [[103, 325], [146, 341], [195, 347], [244, 341], [287, 325]];
const Foquitos = ({ prendidos }) => (
  <g>
    <path d="M84 304C124 348 266 348 306 304" fill="none" stroke={C.linea} strokeWidth="2.6" />
    {FOCOS.map(([x, y], i) => {
      const on = i < prendidos;
      return (
        <g key={x} transform={`translate(${x} ${y})`}>
          {on && <circle r="20" fill="#fff" opacity=".75" className="mf-luz" />}
          <circle r="11" fill={on ? "#FFC93D" : "#EFE6D2"} {...linea} style={{ transition: "fill .3s" }} />
        </g>
      );
    })}
  </g>
);

// El fuerte. `armado`: false = silueta clara (portada). `luz`: 0–1, qué tan prendido está por dentro
export function Fuerte({ armado = true, prendidos = 0, fiesta = false }) {
  return (
    <Capa>
      <Tablas />
      {!fiesta && [[24, 170], [58, 196], [96, 166], [290, 166]].map(([x, y], i) => <Estrella key={x} x={x} y={y} i={i} />)}
      {fiesta && [[20, 164, C.amarillo], [92, 166, "#fff"], [24, 214, "#fff"], [262, 172, C.fuerte], [290, 160, C.amarillo]].map(([x, y, c], i) => <Estrella key={x} x={x} y={y} t={16} color={c} i={i} />)}
      {fiesta && [[57, 195, C.fuerte], [131, 181, C.verde], [83, 217, C.azul]].map(([x, y, c]) => <circle key={x} cx={x} cy={y} r="5" fill={c} />)}
      <Ventana />
      {armado && (
        <>
          <path d="M0 40L153 0L306 40V300H0Z" transform="translate(42 236)" fill={fiesta ? "#FFD968" : "#FFE48F"} {...linea} />
          {fiesta && <circle cx="195" cy="410" r="120" fill="#FFE99F" />}
          <circle cx="195" cy={fiesta ? 410 : 400} r={fiesta ? 90 : 100} fill={fiesta ? "#FFF6D2" : "#FFF1BD"} opacity={fiesta ? 1 : 0.35 + prendidos * 0.13} style={{ transition: "opacity .4s" }} />
        </>
      )}
      <Tapete />
      {armado ? (
        <>
          {CORTINA.map((d, i) => <path key={i} d={d} transform={`translate(${i ? 304 : 20} 262)`} fill={C.azul} {...linea} />)}
          {[20, 336].map(x => <rect key={x} x={x} y="404" width="34" height="16" rx="8" fill={C.fuerte} {...linea} />)}
          <path d={TECHO} transform="translate(8 160)" fill={C.rosa} {...linea} />
          {[[186, 190], [140, 216], [232, 216], [92, 238], [186, 232], [280, 238], [48, 256], [326, 256]].map(([x, y]) => <CorazonG key={`${x}${y}`} x={x} y={y} color="#FDE3EA" />)}
          <circle cx="195" cy="159" r="7" fill={C.amarillo} {...linea} />
        </>
      ) : (
        <g fill="#fff" opacity=".4">
          <path d={TECHO} transform="translate(8 160)" />
          {CORTINA.map((d, i) => <path key={i} d={d} transform={`translate(${i ? 304 : 20} 296) scale(1 .88)`} />)}
        </g>
      )}
      <Foquitos prendidos={prendidos} />
    </Capa>
  );
}

// Cojines apilados y canasta con cobijas de la portada
export const Materiales = () => (
  <Capa>
    {[[16, 508, C.azul], [20, 474, C.rosa], [16, 440, C.amarillo]].map(([x, y, c]) => <path key={y} d={cojin(84, 44)} transform={`translate(${x} ${y})`} fill={c} {...linea} />)}
    <rect x="304" y="456" width="64" height="30" rx="14" fill={C.rosa} {...linea} /><rect x="300" y="476" width="72" height="26" rx="12" fill={C.azul} {...linea} />
    <path d="M296 494H376L369 550C368 554 366 556 363 556H309C306 556 304 554 303 550Z" fill="#E0AD6E" {...linea} />
    <path d="M300 514H372L371 522H301ZM303 533H369L368 541H304Z" fill="#C9924F" />
  </Capa>
);

// Un cojín con su texto. Con `onClick` es un botón
export function Cojin({ x, y, color, children, ...boton }) {
  const Caja = boton.onClick ? "button" : "span";
  const n = String(children).length;
  return (
    <Caja {...(boton.onClick ? { type: "button", ...boton } : {})} className={boton.onClick ? "mf-cojin mf-toca" : "mf-cojin"}
      style={{ position: "absolute", left: x, top: y, width: 100, height: 54, padding: 0, border: "none", background: "transparent", cursor: boton.onClick ? "pointer" : undefined }}>
      <svg viewBox="0 0 100 54" width="100" height="54" aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d={cojin(100, 54)} fill={color} {...linea} /></svg>
      <span style={{ position: "absolute", inset: "7px 9px", display: "grid", placeItems: "center", overflow: "hidden", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: n > 18 ? 11 : n > 11 ? 12.5 : 15, lineHeight: 1.05, textAlign: "center", overflowWrap: "anywhere" }}>{children}</span>
    </Caja>
  );
}

// ── La noche de los celulares ──
export const PISO_NOCHE = { y: 536, color: "#8F7BCB" };
export const NocheAtras = () => (
  <Capa>
    <circle cx="64" cy="204" r="28" fill="#FFF0B3" /><circle cx="79" cy="191" r="25" fill="#5B4A96" />
    {[[120, 190, 18, "#FFF0B3"], [330, 176, 18, "#FFF0B3"], [30, 300, 14, "#FFF0B3"], [346, 300, 16, "#FFF0B3"], [200, 170, 12], [300, 240, 12], [70, 350, 12]].map(([x, y, t, c], i) => <Estrella key={x} x={x} y={y} t={t} color={c} i={i} />)}
    <ellipse cx="195" cy="573" rx="145" ry="25" fill={C.lila} {...linea} />
  </Capa>
);
export const NocheCanasta = () => (
  <Capa>
    <path d="M4 40C0 16 20 6 40 14C54 0 78 2 88 14C104 2 130 2 142 14C162 4 190 14 190 40V60H4Z" transform="translate(98 396)" fill={C.verde} {...linea} />
    <path d={CANASTA} transform="translate(95 432)" fill="#E0AD6E" {...linea} />
    <path d="M106 474H284L283 482H107ZM112 513H278L277 521H113Z" fill="#C9924F" />
    <CorazonG x={181} y={488} w={28} />
  </Capa>
);
export const CaraCel = ({ dormido }) => (
  <svg viewBox="0 0 40 20" width="40" height="20" aria-hidden="true">
    <path fill={C.tinta} d={dormido ? "M2 6C5 12 13 12 16 6L14 5C12 9 6 9 4 5ZM24 6C27 12 35 12 38 6L36 5C34 9 28 9 26 5ZM16 14C17 18 23 18 24 14L22.6 13.4C21.6 16 18.4 16 17.4 13.4Z" : "M5 7A4 4 0 1 1 13 7A4 4 0 1 1 5 7ZM27 7A4 4 0 1 1 35 7A4 4 0 1 1 27 7ZM15 13C16 19 24 19 25 13Z"} />
  </svg>
);
export const Zzz = ({ x, y, x2, y2 }) => (
  <Capa><g fill={C.amarillo} fontFamily="'Baloo 2'" fontWeight="800" textAnchor="middle"><text x={x} y={y} fontSize="18" className="mf-z">z</text><text x={x2} y={y2} fontSize="26" className="mf-z" style={{ animationDelay: ".6s" }}>Z</text></g></Capa>
);
export const Flecha = ({ x }) => <Capa><g className="mf-flecha"><path d="M9 0H17V18H26L13 34L0 18H9Z" transform={`translate(${x} 342)`} fill={C.amarillo} {...linea} /></g></Capa>;

// ── Escenas del juego ── (354 × 132)
const PandaSvg = ({ quien, x, y = 2, h = 130 }) => <image href={PANDA[quien]} x={x} y={y} width={h * 0.6266} height={h} />;
const Cel = ({ x, y, w = 46, h = 66, color }) => (
  <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx="9" fill={color} {...linea} /><circle cx={w * 0.26} cy={h * 0.18} r={w * 0.12} fill="#5B4A96" stroke={C.linea} strokeWidth="1.8" /></g>
);
const Tele = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M34 66H66L74 82H26Z" fill="#C9924F" {...linea} /><rect width="100" height="68" rx="9" fill={C.tinta} {...linea} /><rect x="8" y="8" width="84" height="52" rx="4" fill={C.azul} />
    <path d="M42 22L64 34L42 46Z" fill="#fff" />
  </g>
);
const Llamada = ({ x, quien, fondo, cel }) => (
  <g>
    <svg x={x} y="4" width="96" height="124" viewBox="0 0 96 124">
      <rect width="96" height="124" rx="14" fill={fondo} /><PandaSvg quien={quien} x={-3} y={20} h={162} />
      {cel && <Cel x={27} y={82} w={42} h={60} color={cel} />}
    </svg>
    <rect x={x} y="4" width="96" height="124" rx="14" fill="none" stroke={C.linea} strokeWidth="4" />
  </g>
);
const ESCENAS = {
  cel: <><PandaSvg quien="a" x={58} /><PandaSvg quien="b" x={215} /><Cel x={76} y={57} color={C.rosa} /><Cel x={233} y={57} color={C.verde} /></>,
  platica: <><circle cx="177" cy="66" r="66" fill="#FFF1BD" /><image href={PANDA.sentados} x="94" y="12" width="166" height="117" /><CorazonG x={167} y={2} w={20} /></>,
  tele_cel: <><Tele x={127} y={28} /><PandaSvg quien="a" x={26} y={10} h={120} /><PandaSvg quien="b" x={253} y={10} h={120} /><Cel x={43} y={62} w={42} h={60} color={C.rosa} /><Cel x={270} y={62} w={42} h={60} color={C.verde} /></>,
  tele_platica: <><circle cx="232" cy="66" r="66" fill="#FFF1BD" /><Tele x={36} y={28} /><image href={PANDA.sentados} x="150" y="12" width="166" height="117" /><CorazonG x={223} y={2} w={20} /></>,
  llamada_cel: <><Llamada x={66} quien="a" fondo="#DCEBF5" cel={C.rosa} /><Llamada x={192} quien="b" fondo="#DCEBF5" cel={C.verde} /></>,
  llamada: <><Llamada x={56} quien="a" fondo="#FFF1BD" /><Llamada x={202} quien="b" fondo="#FFF1BD" /><CorazonG x={164} y={54} w={26} /></>,
};
export const EscenaJuego = ({ dibujo }) => <svg viewBox="0 0 354 132" aria-hidden="true" style={{ display: "block", width: "100%", flex: 1, minHeight: 0 }}>{ESCENAS[dibujo]}</svg>;

// ── Lo que los frena ──
export const ICONO = {
  cansancio: <><rect x="2" y="9" width="36" height="24" rx="6" fill="#fff" {...linea} /><rect x="39" y="16" width="7" height="10" rx="2" fill={C.linea} /><rect x="6" y="13" width="9" height="16" rx="3" fill={C.fuerte} /></>,
  horarios: <><circle cx="24" cy="21" r="19" fill="#fff" {...linea} /><path d="M24 11V23H33" fill="none" stroke={C.tinta} strokeWidth="4" /></>,
  dinero: <><circle cx="24" cy="21" r="19" fill="#FFC93D" {...linea} /><text x="24" y="29" textAnchor="middle" fontFamily="'Baloo 2'" fontWeight="800" fontSize="23" fill={C.tinta}>$</text></>,
  familia: <><path d="M24 2L46 21H40V41H8V21H2Z" fill="#fff" {...linea} /><CorazonG x={16} y={20} w={16} /></>,
  celular: <><rect x="12" y="1" width="24" height="40" rx="5" fill="#7B6AA8" {...linea} /><rect x="15" y="5" width="18" height="32" rx="2" fill={C.papel} /></>,
  ideas: <><circle cx="24" cy="21" r="19" fill="#fff" {...linea} /><text x="24" y="30" textAnchor="middle" fontFamily="'Baloo 2'" fontWeight="800" fontSize="25" fill={C.tinta}>?</text></>,
};
export const Icono = ({ id }) => <svg viewBox="0 0 48 42" width="48" height="42" aria-hidden="true">{ICONO[id]}</svg>;
