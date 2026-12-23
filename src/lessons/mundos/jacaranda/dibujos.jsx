// Dibujos de la jacaranda (diseño aprobado el 23 dic 2026: prototipos/semillas/semilla1-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React, { useEffect, useRef, useState } from "react";
import { T } from "../../ui";

export const C = {
  linea: "#3E3C3E", tinta: "#3F2F5A", tinta2: "#5D4C7A", papel: "#FFFAF0", blanco: "#FFFFFF",
  fuerte: "#E8608C", fuerteSombra: "#B84570", fuerteTexto: "#B8406A",
  rosa: "#F6A9BD", amarillo: "#FBE08A", azul: "#A9D3EE", verde: "#B5D6A4", durazno: "#F7B9A4", lila: "#C9B3EC",
  cielo: "#D9EEFB",
};
export const COLORES = ["rosa", "amarillo", "azul", "verde", "durazno", "lila"].map(k => C[k]);

const COPA = "M328.0 139.2C358.4 153.7 324.7 190.5 289.3 181.3C304.1 203.5 245.4 224.8 222.1 205.8C217.2 229.6 149.4 229.6 144.4 205.8C121.2 224.9 62.5 203.8 77.1 181.6C41.8 190.9 7.8 154.1 38.2 139.5C0.2 136.4 0.1 94.0 38.0 90.8C7.6 76.3 41.3 39.5 76.7 48.7C61.9 26.5 120.6 5.2 143.9 24.2C148.8 0.4 216.6 0.4 221.6 24.2C244.8 5.1 303.5 26.2 288.9 48.4C324.2 39.1 358.2 75.9 327.8 90.5C365.8 93.6 365.9 136.0 328.0 139.2Z";
const TRONCO = "M70 230C82 180 80 140 66 104C50 84 24 70 6 40L22 32C40 58 62 68 78 78C82 50 82 26 80 0H104C102 28 104 54 108 80C126 68 146 54 162 30L178 40C160 70 136 86 120 106C110 140 110 184 126 230Z";
const FLOR = "M5.88 5.09A2.9 2.9 0 1 1 10.12 5.09A2.9 2.9 0 1 1 11.42 9.11A2.9 2.9 0 1 1 8 11.6A2.9 2.9 0 1 1 4.58 9.11A2.9 2.9 0 1 1 5.88 5.09Z";
const CORAZON = "M7 13C2 9 0 6.5 0 4C0 1.5 1.8 0 3.7 0C5.2 0 6.3 0.8 7 2C7.7 0.8 8.8 0 10.3 0C12.2 0 14 1.5 14 4C14 6.5 12 9 7 13Z";

export const Corazon = ({ ancho = 14, color = C.fuerte, style }) => (
  <svg viewBox="0 0 14 13" width={ancho} aria-hidden="true" style={{ display: "block", flexShrink: 0, ...style }}><path d={CORAZON} fill={color} /></svg>
);
export const Palomita = ({ size = 32, style }) => (
  <span aria-hidden="true" className="mj-pop" style={{ width: size, height: size, flexShrink: 0, borderRadius: "50%", background: C.fuerte, display: "grid", placeItems: "center", ...style }}>
    <svg viewBox="0 0 18 14" width={size * 0.55}><path d="M0 7L3 4L7 8L15 0L18 3L7 14Z" fill="#fff" /></svg>
  </span>
);
export const Nube = ({ style }) => (
  <svg viewBox="0 0 72 36" width="66" aria-hidden="true" style={{ position: "absolute", ...style }}><path d="M14 34C2 34 0 20 11 18C11 6 28 2 34 11C42 2 60 6 58 18C72 18 72 34 60 34Z" fill="#fff" /></svg>
);
export const Pasto = ({ alto = 73 }) => (
  <svg viewBox="0 0 390 73" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: alto, display: "block" }}>
    <path d="M-4 26C90 2 300 2 394 26V80H-4Z" fill={C.verde} stroke={C.linea} strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
  </svg>
);

// Lugares de las flores en la copa (coordenadas de la escena de 390 × 449)
const FLORES = [[199, 37], [117, 50], [285, 49], [69, 142], [354, 123], [110, 195], [292, 195], [156, 64], [240, 61], [72, 82], [336, 88], [138, 171], [259, 174], [161, 218], [247, 216], [200, 77], [113, 92], [301, 86], [159, 103], [237, 99], [40, 121], [69, 181], [331, 180]];

// La escena entera se dibuja a 390 × 449 y se encoge para caber en el espacio que haya
const W = 390, H = 449;
export function Escena({ copa = "#B9A0E6", flores = 7, colorFlores = ["#EFE7FF"], tamFlor = 20, pandas, pandasAncho = 214, children }) {
  const caja = useRef(null);
  const [s, setS] = useState(0.8);
  useEffect(() => {
    const medir = () => { const r = caja.current; if (r?.clientHeight) setS(Math.min(r.clientWidth / W, r.clientHeight / H, 1.15)); };
    medir();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={caja} style={{ position: "relative", flex: 1, minHeight: "min(250px, 28vh)", overflow: "hidden" }}>
      <Nube style={{ right: "3%", top: 4 }} /><Nube style={{ left: "2%", top: "58%", width: 54 }} />
      <Pasto alto={73 * s} />
      <div style={{ position: "absolute", left: "50%", bottom: 0, width: W, height: H, marginLeft: -W / 2, transform: `scale(${s})`, transformOrigin: "50% 100%" }}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <g stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round">
            <path d={TRONCO} transform="translate(103 180)" fill="#C0926A" />
            <path d={COPA} transform="translate(12 6)" fill={copa} />
          </g>
          {FLORES.slice(0, flores).map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}><g className="mj-flor" style={{ animationDelay: `${(i % 8) * 40}ms` }}>
              <path d={FLOR} fill={colorFlores[i % colorFlores.length]} transform={`scale(${tamFlor / 16}) translate(-8 -8)`} />
            </g></g>
          ))}
        </svg>
        <img src={pandas} alt="" style={{ position: "absolute", width: pandasAncho, left: (W - pandasAncho) / 2, bottom: 10 }} />
        {children}
      </div>
    </div>
  );
}

// Un listón colgado de su hilo. `x` = centro, `y` = orilla de arriba del listón
export function Liston({ x, y, w, h, hilo = 27, color, corazon, children, ...boton }) {
  const pico = h * 0.2;
  const largo = String(children || "").length > 18; // sin corazón, para que quepan tres renglones
  const Caja = boton.onClick ? "button" : "span";
  return (
    <Caja {...(boton.onClick ? { type: "button", ...boton } : { "aria-hidden": true })} className="mj-liston"
      style={{ position: "absolute", left: x - w / 2, top: y - hilo, width: w, height: h + hilo, padding: 0, border: "none", background: "transparent", cursor: boton.onClick ? "pointer" : undefined }}>
      <svg viewBox={`0 0 ${w} ${h + hilo}`} width={w} height={h + hilo} aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M${w / 2} 0V${hilo}`} stroke={C.linea} strokeWidth="2" />
        <path d={`M7 ${hilo}H${w - 7}Q${w} ${hilo} ${w} ${hilo + 7}V${hilo + h}L${w / 2} ${hilo + h - pico}L0 ${hilo + h}V${hilo + 7}Q0 ${hilo} 7 ${hilo}Z`} fill={color} stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
      {corazon && !largo && <Corazon ancho={corazon} color="#fff" style={{ position: "absolute", left: (w - corazon) / 2, top: hilo + (children ? 5 : h * 0.24) }} />}
      {children && (
        <span style={{ position: "absolute", left: 4, right: 4, top: hilo + (largo ? 3 : 17), height: h - pico - (largo ? 1 : 15), display: "grid", placeItems: "center", overflow: "hidden", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: String(children).length > 14 ? 11.5 : 14, lineHeight: 1.05, textAlign: "center", overflowWrap: "anywhere" }}>{children}</span>
      )}
    </Caja>
  );
}

// Pétalos o flores que caen (se apagan con "reducir movimiento")
export const Lluvia = ({ n = 7 }) => (
  <span aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
    {Array.from({ length: n }, (_, i) => (
      <svg key={i} viewBox="0 0 16 16" width="17" className="mj-cae" style={{ position: "absolute", top: `${40 + (i * 17) % 38}%`, left: `${6 + (i * 37) % 88}%`, animationDelay: `${-i * 0.9}s` }}><path d={FLOR} fill="#A98BE0" /></svg>
    ))}
  </span>
);

export const Nudo = ({ color }) => (
  <svg viewBox="0 0 56 24" width="56" aria-hidden="true" style={{ flexShrink: 0, overflow: "visible" }}>
    <g fill={color} stroke={C.linea} strokeWidth="2.2"><path d="M26 14C18 2 2 0 2 10C2 20 18 24 26 14Z" /><path d="M2 14C10 2 26 0 26 10C26 20 10 24 2 14Z" transform="translate(28 0)" /><circle cx="28" cy="12" r="9" /></g>
  </svg>
);
export const Hilo = () => (
  <svg viewBox="0 0 56 22" width="60" aria-hidden="true" className="mj-suelta" style={{ flexShrink: 0 }}><path d="M0 8C12 0 20 0 28 8C36 16 44 16 56 8L56 14C44 22 36 22 26 14C18 6 12 6 0 14Z" fill={C.fuerte} /></svg>
);

export const MOMENTOS = {
  despertar: { fondo: "#FFD49B", dibujo: <svg viewBox="-2 -2 64 64" width="62" aria-hidden="true"><path d="M30 0L35 9L45 4L46 15L57 15L52 25L60 30L52 35L57 45L46 45L45 56L35 51L30 60L25 51L15 56L14 45L3 45L8 35L0 30L8 25L3 15L14 15L15 4L25 9Z" fill={C.amarillo} stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" /></svg> },
  despedirnos: { fondo: "#CFE8F7", dibujo: <svg viewBox="0 0 62 62" width="62" aria-hidden="true"><rect x="14" y="2" width="34" height="58" rx="5" fill="#C0926A" stroke={C.linea} strokeWidth="2.4" /><circle cx="40" cy="33" r="4" fill={C.amarillo} /></svg> },
  dormir: { fondo: "#B9A0E6", dibujo: <svg viewBox="0 0 58 58" width="56" aria-hidden="true"><path d="M30 2C14 4 4 16 4 30C4 46 17 56 31 56C41 56 49 51 53 44C36 46 22 34 22 20C22 12 25 6 30 2Z" fill="#FFF0C9" stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" /></svg> },
};
