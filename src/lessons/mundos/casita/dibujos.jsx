// Dibujos de la casita (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla4-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React, { useEffect, useRef, useState } from "react";
import { T } from "../../ui";
import { IMG } from "../../textos";
import { C as BASE, Palomita } from "../jacaranda/dibujos";

export const C = { ...BASE, rosa: "#F48FAE", rosaClaro: "#FFC2D3", amarillo: "#FFD97A", durazno: "#F7B7A3", noche: "#5B4B9E", nocheOscura: "#4A3D80", pasto: "#8FC08A", pared: "#FFF1D6", naranja: "#F0B46A", luz: "#FFE9A8" };
export const PANDA = { a: "/lessons/jacaranda/panda-a.webp", b: "/lessons/jacaranda/panda-b.webp", sentados: IMG.sentados.src, abrazo: IMG.abrazo.src };
export const mueble = n => `/casa/obj/${n}.webp`;
export const COLORES = [C.verde, C.durazno, C.lila, C.azul, C.amarillo, C.rosaClaro];

const linea = { stroke: C.linea, strokeWidth: 2.4, strokeLinejoin: "round" };
const CORAZON = "M9 16C2.5 11 0 8 0 5C0 2 2.3 0 4.8 0C6.7 0 8.1 1 9 2.5C9.9 1 11.3 0 13.2 0C15.7 0 18 2 18 5C18 8 15.5 11 9 16Z";
const ESTRELLA = "M7 0L9 5L14 7L9 9L7 14L5 9L0 7L5 5Z";
export const CorazonG = ({ x, y, w = 18, color = C.fuerte, ...g }) => <g {...g}><path d={CORAZON} fill={color} transform={`translate(${x} ${y}) scale(${w / 18})`} /></g>;
export const Estrella = ({ x, y, t = 12, color = C.luz, i = 0 }) => <path d={ESTRELLA} fill={color} className="mc-brilla" style={{ animationDelay: `${-i * 0.7}s` }} transform={`translate(${x} ${y}) scale(${t / 14})`} />;

// La escena se dibuja a 390 de ancho y `h` de alto, y se encoge para caber en el espacio que haya.
// `piso`: { y, color } para que el suelo llegue a las orillas en pantallas anchas
const W = 390;
export function Escena({ h, piso, min = "min(250px, 28vh)", children }) {
  const caja = useRef(null);
  const [s, setS] = useState(0.8);
  useEffect(() => {
    const medir = () => { const r = caja.current; if (r?.clientHeight) setS(Math.min(r.clientWidth / W, r.clientHeight / h, 1.15)); };
    medir();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current);
    return () => ro.disconnect();
  }, [h]);
  return (
    <div ref={caja} style={{ position: "relative", flex: 1, minHeight: min, overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: (h - piso.y) * s, boxSizing: "border-box", background: piso.color, borderTop: piso.linea ? `2.4px solid ${C.linea}` : undefined }} />
      <div style={{ position: "absolute", left: "50%", bottom: 0, width: W, height: h, marginLeft: -W / 2, transform: `scale(${s})`, transformOrigin: "50% 100%" }}>{children}</div>
    </div>
  );
}
export const Capa = ({ h, children }) => (
  <svg viewBox={`0 0 ${W} ${h}`} width={W} height={h} aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>{children}</svg>
);
export const Imagen = ({ src, x, y, w, style }) => <img src={src} alt="" style={{ position: "absolute", left: x, top: y, width: w, pointerEvents: "none", ...style }} />;

// ── La casita ── (390 × 440)
export const ALTO_CASA = 440;
const PISO_CASA = { y: 364, color: C.pasto, linea: true };
const TECHO = "M162 0C118 0 104 16 62 40C36 54 0 54 0 72C0 78 4 82 8 86A15 15 0 0 0 38 86A15.4 15.4 0 0 0 69 86A15.4 15.4 0 0 0 100 86A15.4 15.4 0 0 0 131 86A15.4 15.4 0 0 0 162 86A15.4 15.4 0 0 0 193 86A15.4 15.4 0 0 0 224 86A15.4 15.4 0 0 0 255 86A15.4 15.4 0 0 0 286 86A15 15 0 0 0 316 86C320 82 324 78 324 72C324 54 288 54 262 40C220 16 206 0 162 0Z";
const OLAS = [23, 54, 84, 115, 147, 177, 208, 239, 270, 301]; // al centro de cada ola del techo va un foquito
const ESTRELLAS = [[92, 18, 10], [328, 12, 15], [18, 54, 13], [362, 60, 11], [16, 134, 9], [364, 188, 13], [10, 266, 12], [366, 296, 10]];
const COLOR = { cocinar: C.amarillo, super: C.azul, pendiente: C.lila, cuidarme: C.durazno };
const SUELO = { cocinar: C.naranja, super: "#7FB6DA", pendiente: "#A98DDB", cuidarme: "#EE8F7C" };
const LUGAR = { cocinar: [49, 105], super: [201, 105], pendiente: [49, 233], cuidarme: [201, 233] };
// [mueble, x, y, ancho] dentro del cuarto (140 × 121)
const MUEBLES = {
  cocinar: [["ollas", 8, 38, 50], ["estufa", 70, 34, 58]],
  super: [["refri", 14, 35, 48], ["frutas", 68, 57, 64]],
  pendiente: [["comoda", 13, 43, 66], ["reloj", 90, 40, 38]],
  cuidarme: [["buro", 4, 51, 42], ["cama", 46, 34, 87]],
};

// Un cuarto. Con `onClick` es un botón que prende y apaga su luz
export function Cuarto({ id, prendido, children, marca, ...boton }) {
  const [x, y] = LUGAR[id];
  const Caja = boton.onClick ? "button" : "div";
  return (
    <Caja {...(boton.onClick ? { type: "button", "aria-pressed": !!prendido, ...boton } : {})} className={prendido ? "mc-luz" : undefined}
      style={{ position: "absolute", left: x, top: y, width: 140, height: 121, padding: 0, boxSizing: "border-box", borderRadius: 13, border: marca ? `3.5px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, background: prendido ? COLOR[id] : "#7867B0", cursor: boton.onClick ? "pointer" : undefined }}>
      <span aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 10 }}>
        <span style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 16, background: prendido ? SUELO[id] : "#5F4F98" }} />
        {prendido && <span style={{ position: "absolute", left: 13, top: 22, width: 112, height: 82, borderRadius: "50%", background: "#FFF3CF", opacity: 0.85 }} />}
        {MUEBLES[id].map(([m, mx, my, w]) => <Imagen key={m} src={mueble(m)} x={mx} y={my} w={w} style={{ opacity: prendido ? 1 : 0.42, transition: "opacity .3s" }} />)}
      </span>
      {children && <span style={{ position: "absolute", left: 11, right: 11, top: 4, padding: "3px 0", borderRadius: 14, background: prendido ? "#fff" : C.nocheOscura, color: prendido ? C.tinta : "#fff", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14, lineHeight: 1.3, textAlign: "center" }}>{children}</span>}
      {marca && <Palomita size={26} style={{ position: "absolute", top: -11, right: -11, zIndex: 1 }} />}
    </Caja>
  );
}

// `foquitos`: cuántas luces de más cuelgan del techo; `corazon`: la ventanita del techo prendida
export function Casa({ corazon, foquitos = 0, fiesta, pandas = PANDA.sentados, min = "min(300px, 41vh)", children }) {
  return (
    <Escena h={ALTO_CASA} piso={PISO_CASA} min={min}>
      <Capa h={ALTO_CASA}>
        <path d="M44 8A22 22 0 1 0 71 36A18 18 0 0 1 44 8Z" fill={C.luz} />
        {ESTRELLAS.map(([x, y, t], i) => <Estrella key={i} x={x} y={y} t={t} i={i} />)}
        {fiesta && [[352, 28, C.rosa], [8, 82, C.azul], [368, 122, C.verde], [14, 162, C.rosa, 17], [8, 222, C.durazno], [368, 242, C.azul]].map(([x, y, c, w = 13], i) => <CorazonG key={i} x={x} y={y} w={w} color={c} className="mc-brilla" style={{ animationDelay: `${-i * 0.5}s` }} />)}
        <path d="M-300 372C60 350 330 350 690 372V470H-300Z" fill={C.pasto} {...linea} />
        <rect x="273" y="10" width="31" height="60" rx="5" fill={C.pared} {...linea} />
        <rect x="41" y="70" width="307" height="291" rx="14" fill={C.pared} {...linea} />
      </Capa>
      {children}
      <Capa h={ALTO_CASA}>
        <path d={TECHO} transform="translate(33 6)" fill={C.rosa} {...linea} />
        <CorazonG x={180} y={28} w={30} color={corazon ? C.luz : "#C96A8C"} />
        {OLAS.slice(0, foquitos).map((x, i) => <g key={i} transform={`translate(${33 + x} 88)`}><circle r="10" fill="#fff" opacity=".55" className="mc-brilla" /><circle r="6.5" fill="#FFC93D" {...linea} strokeWidth="2" className="mc-luz" /></g>)}
      </Capa>
      <Imagen src={pandas} x={137} y={354} w={fiesta ? 112 : 118} />
    </Escena>
  );
}

// ── La mochila ── (dibujada en 206 × 214)
export const MochilaDibujo = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="96" cy="212" rx="88" ry="12" fill="#8FC0DF" />
    <path d="M60 36V22C60 -6 126 -6 126 22V36H112V24C112 10 74 10 74 24V36Z" fill={C.fuerteSombra} {...linea} />
    <rect x="1" y="95" width="30" height="84" rx="10" fill={C.rosa} {...linea} /><rect x="153" y="95" width="30" height="84" rx="10" fill={C.rosa} {...linea} />
    <path d="M19 62C19 40 32 30 52 30H132C152 30 165 40 165 62V186C165 204 154 212 138 212H46C30 212 19 204 19 186Z" fill={C.rosa} {...linea} />
    <path d="M19 62C19 40 32 30 52 30H132C152 30 165 40 165 62V84C165 102 130 110 92 110S19 102 19 84Z" fill={C.fuerte} {...linea} />
    <rect x="77" y="100" width="30" height="24" rx="7" fill={C.amarillo} {...linea} />
    <rect x="39" y="140" width="106" height="58" rx="14" fill={C.rosaClaro} {...linea} /><CorazonG x={79} y={156} w={27} />
  </g>
);
