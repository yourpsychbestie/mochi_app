// El puesto de feria donde vive cada test: toldo, foquitos, letrero, boletos, telón y confeti.
// Muestra aprobada el 25 dic 2026: prototipos/tests/pantallas-*.png
import React from "react";
import { C } from "../constants/colors";
import { LINEA, CREMA, VERDE, AMARILLO, ROSA, TITULO, Btn } from "./PandasPiezas";

export const PUESTOS = {
  pandas: { toldo: "#f26d9b", pared: AMARILLO, claro: "#ffe9ad" },
  conoces: { toldo: "#8a68e0", pared: VERDE, claro: "#c9edb9" },
  mito: { toldo: "#ff9455", pared: "#7fd0ee", claro: "#b4e6f8" },
  acierto: { toldo: "#ff9455", pared: "#ffb3c8", claro: "#ffd0dd" },
};

export const CSS_FERIA = `
.fer{min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;font-family:'Nunito',sans-serif;color:${C.ink};text-align:center;position:relative;overflow-x:clip}
.fer button{-webkit-tap-highlight-color:transparent}
.fer button:focus-visible{outline:3px solid ${C.dark};outline-offset:3px}
.fer-techo{position:relative;z-index:3;padding-top:var(--margen-arriba,0px)}
.fer-techo>svg{display:block;width:100%;overflow:visible}
.fer-volver{position:absolute;left:14px;bottom:19px;width:44px;height:44px;padding:0;border:2.4px solid ${LINEA};border-radius:50%;background:#fff;display:grid;place-items:center;cursor:pointer}
.fer-rotulo{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);margin:0;padding:0 20px;background:#fff;border:2.4px solid ${LINEA};border-radius:20px;font:800 1.02rem/32px 'Baloo 2',sans-serif;color:${C.dark};white-space:nowrap}
.fer-pared{position:relative;isolation:isolate;overflow:hidden;margin-top:-26px;padding:30px 18px 0}
.fer-mesa{position:relative;z-index:1;height:20px;margin:0 -24px;background:#e0a062;border:2.8px solid ${LINEA};box-shadow:inset 0 4px 0 #f3c48e}
.fer-panel{flex:1;background:${CREMA};padding:20px 20px 44px}
.fer-pandas{display:flex;justify-content:center;align-items:flex-end}
.fer .fer-btn{display:block;width:100%;min-height:54px;padding:8px 18px;border:0;border-radius:18px;background:#d94f7e;box-shadow:0 5px 0 #a33a60;color:#fff;font:800 1.22rem/1.2 'Baloo 2',sans-serif;cursor:pointer}
.fer .fer-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #a33a60}
.fer .fer-btn-claro{background:#fff;color:${C.dark};border:2.6px solid ${LINEA};box-shadow:0 4px 0 ${LINEA}}
.fer .fer-btn-claro:active{box-shadow:0 1px 0 ${LINEA}}
.fer .fer-enlace{border:0;background:none;color:${C.dark};font:800 .95rem 'Nunito',sans-serif;min-height:44px;padding:8px 12px;cursor:pointer;text-decoration:underline}
.fer-letrero{position:relative;z-index:1;border:3px solid ${LINEA};border-radius:24px;padding:3px;margin-bottom:14px}
.fer-letrero>div{border:7px dotted #ffe9a8;border-radius:20px}
.fer-letrero>div>div{box-sizing:border-box;min-height:clamp(112px,20dvh,168px);background:${CREMA};border:2.4px solid ${LINEA};border-radius:13px;padding:10px 14px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.fer-boletos{display:grid;gap:clamp(7px,1.2dvh,12px)}
.fer .fer-boleto{position:relative;width:100%;min-height:clamp(44px,6.4dvh,54px);border:2.6px solid ${LINEA};border-radius:11px;color:${C.dark};font:800 1.12rem/1.2 'Baloo 2',sans-serif;padding:6px 34px;cursor:pointer}
.fer-boleto::before,.fer-boleto::after{content:"";position:absolute;top:50%;width:18px;height:18px;margin-top:-9px;box-sizing:border-box;border-radius:50%;background:${CREMA};border:2.6px solid ${LINEA}}
.fer-boleto::before{left:-10px;clip-path:inset(0 0 0 8px)}
.fer-boleto::after{right:-10px;clip-path:inset(0 8px 0 0)}
.fer-boleto>i{position:absolute;top:6px;bottom:6px;border-left:2px dashed ${LINEA}77}
.fer .fer-boleto[aria-pressed=true]{box-shadow:0 0 0 3px #d94f7e}
.fer-palomita{position:absolute;right:-7px;top:-11px;z-index:1}
.fer-fila-baja{height:104px}
@media(max-height:850px){.fer-fila-baja{display:none!important}.fer-pregunta .fer-panel{padding-top:16px}}
@media(max-height:740px){.fer-escena{zoom:.76}.fer-chico{zoom:.62}.fer .fer-opcion{min-height:100px!important}.fer-panel{padding-top:14px}.fer-portada-intro{margin-bottom:10px!important}}
@media(max-height:690px){.fer-escena{zoom:.54}}
.fer .fer-opcion{flex:1;min-height:124px;border:2.8px solid ${LINEA};border-radius:26px;color:${C.dark};font:800 1.5rem/1.2 'Baloo 2',sans-serif;cursor:pointer;padding:12px 6px}
.fer .fer-opcion:active{transform:translateY(5px);box-shadow:none!important}
.fer-telon{position:absolute;top:0;bottom:0;width:50%;z-index:2;border:3px solid ${LINEA};box-sizing:border-box;background:repeating-linear-gradient(90deg,#b79cf0 0 20px,#8a68e0 20px 23px)}
.fer-telon-a{left:0;transform-origin:left;transform:scaleX(.16);animation:ferTelon 1.1s .25s ease-in-out backwards}
.fer-telon-b{right:0;transform-origin:right;transform:scaleX(.16);animation:ferTelon 1.1s .25s ease-in-out backwards}
@keyframes ferTelon{from{transform:scaleX(1)}}
.fer-brinca{animation:ferBrinca .55s cubic-bezier(.3,1.5,.5,1)}
@keyframes ferBrinca{from{transform:translateY(26px) scale(.92)}}
.fer-confeti rect{animation:ferCae .8s ease-out backwards}
@keyframes ferCae{from{opacity:0;translate:0 -46px}}
.fer-foco{transition:fill .3s}
@media(prefers-reduced-motion:reduce){.fer *{animation:none!important;transition:none!important}}
`;

const FLECHA = <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M12 2.5L5.5 9l6.5 6.5" stroke={C.dark} strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Volver = ({ a, ...p }) => <button type="button" className="fer-volver" aria-label={a} {...p}>{FLECHA}</button>;

// Toldo de rayas. Se dibuja también hacia arriba para cubrir la barra de estado del teléfono.
export function Toldo({ color, ancho = 390, recto = 60, curva = 22, sube = 0 }) {
  const w = ancho / 8;
  return (
    <svg viewBox={`-1.5 0 ${ancho + 3} ${recto + curva + 2}`} aria-hidden="true" style={{ display: "block", width: "100%", overflow: "visible" }}>
      {[...Array(8)].map((_, i) => (
        <path key={i} d={`M${i * w} ${-sube}h${w}V${recto}a${w / 2} ${curva} 0 0 1 ${-w} 0z`} fill={i % 2 ? CREMA : color} stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

export const pintarPared = ({ pared, claro }, rayos = true, centro = "42%") => ({
  background: rayos ? `${centro === "42%" ? "" : `radial-gradient(circle at 50% ${centro}, transparent 180px, ${pared} 440px), `}repeating-conic-gradient(from 0deg at 50% ${centro}, ${claro} 0 15deg, transparent 15deg 30deg), ${pared}` : `repeating-linear-gradient(90deg, transparent 0 12px, ${claro}99 12px 26px, transparent 26px 36px), ${pared}`,
});

// `escena` va sobre la mesa y lo demás abajo; con `abierto` todo va sobre la pared, sin mesa.
export function Puesto({ tono, rotulo, volverA, onVolver, escena, rayos = true, mesa = true, className = "", children }) {
  return (
    <main className={`fer ${className}`} style={{ background: escena ? CREMA : undefined, ...(escena ? {} : pintarPared(tono, rayos, "230px")) }}>
      <style>{CSS_FERIA}</style>
      <header className="fer-techo">
        <Toldo color={tono.toldo} sube={90} />
        <Volver a={volverA} onClick={onVolver} />
        <p className="fer-rotulo">{rotulo}</p>
      </header>
      {escena && <div className="fer-pared" style={{ ...pintarPared(tono, rayos), borderBottom: mesa ? 0 : `3px solid ${LINEA}` }}>{escena}{mesa && <div className="fer-mesa" />}</div>}
      <div className="fer-panel" style={escena ? undefined : { background: "none", paddingTop: 0 }}>{children}</div>
    </main>
  );
}

// Los foquitos se van prendiendo con el avance
export function Foquitos({ total = 10, prendidos }) {
  return (
    <svg viewBox="0 0 354 30" aria-hidden="true" style={{ display: "block", width: "100%", margin: "2px 0 6px", position: "relative", zIndex: 1 }}>
      <path d="M2 4Q177 20 352 4" fill="none" stroke={LINEA} strokeWidth="2.4" />
      {[...Array(total)].map((_, i) => {
        const x = 12 + (330 * i) / (total - 1), y = 13 + 7 * (1 - ((x - 177) / 175) ** 2), si = i < prendidos;
        return (
          <g key={i}>
            {si && <circle cx={x} cy={y} r="11" fill="#fff" opacity=".65" />}
            <rect x={x - 3} y={y - 10} width="6" height="5" fill={LINEA} />
            <circle className="fer-foco" cx={x} cy={y} r="6.5" fill={si ? ["#ffd84a", "#ff7fab", "#8fd3f0"][i % 3] : "#d8d2dd"} stroke={LINEA} strokeWidth="2" />
          </g>
        );
      })}
    </svg>
  );
}

export const Letrero = ({ color, children }) => <div className="fer-letrero" style={{ background: color }}><div><div aria-live="polite">{children}</div></div></div>;

const LUGARES = [[8, 14], [22, 6], [38, 11], [60, 5], [76, 12], [92, 8], [5, 40], [95, 38], [12, 68], [90, 66], [18, 30], [84, 28]];
export const Confeti = () => (
  <svg className="fer-confeti" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: -1 }}>
    {LUGARES.map(([x, y], i) => <rect key={i} x={x} y={y} width="2.7" height="2.2" rx=".5" fill={["#e8608c", "#8a68e0", "#fff3b0", "#7fd0ee", "#6cc06a"][i % 5]} stroke={LINEA} strokeWidth="1.5" vectorEffect="non-scaling-stroke" style={{ animationDelay: `${i * 40}ms` }} />)}
  </svg>
);

// Portada de un test: su escena, de qué trata, cuánto dura y qué verá la pareja
export function Portada({ titulo, intro, dura, aviso, boton, onEmpezar }) {
  return (
    <>
      <h1 style={{ ...TITULO, fontSize: "1.95rem", margin: "0 0 6px", textWrap: "balance" }}>{titulo}</h1>
      <p className="fer-portada-intro" style={{ fontSize: "1rem", fontWeight: 700, color: C.inkM, lineHeight: 1.4, margin: "0 0 16px" }}>{intro}</p>
      <div style={{ background: "#fff", border: `2.4px solid ${LINEA}`, borderRadius: 18, padding: "12px 14px", marginBottom: 18 }}>
        <div style={{ ...TITULO, fontSize: "1.02rem" }}>{dura}</div>
        <div style={{ fontSize: "0.9rem", fontWeight: 700, color: C.inkM, lineHeight: 1.4, marginTop: 4 }}>{aviso}</div>
      </div>
      <Btn onClick={onEmpezar}>{boton}</Btn>
    </>
  );
}

const PALOMITA = <svg className="fer-palomita" width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13" fill="#d94f7e" stroke={LINEA} strokeWidth="2.4" /><path d="M9 15l4.5 4.5L21.5 11" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const TINTES = [VERDE, "#c9ebb8", "#fff3cf", "#ffd0b0", "#ffb3c8"];

// Una frase en el letrero y sus cinco respuestas como boletos
export function PreguntaFeria({ tono, volverA, onVolver, texto, encima, hechas, total, escala, elegida, onElegir, fila }) {
  return (
    <Puesto className="fer-pregunta" tono={tono} rotulo={`${Math.min(hechas + 1, total)} de ${total}`} volverA={volverA} onVolver={onVolver} rayos={false} escena={
      <>
        <Foquitos prendidos={Math.floor((hechas / total) * 10)} />
        <Letrero color={tono.toldo}>
          {encima && <div style={{ fontSize: "0.98rem", fontWeight: 800, color: C.inkM, marginBottom: 4 }}>{encima}</div>}
          <h2 style={{ ...TITULO, fontSize: "clamp(1.3rem, 6.4vw, 1.7rem)", margin: 0, textWrap: "balance" }}>{texto}</h2>
        </Letrero>
        <div className="fer-pandas fer-fila-baja" style={{ justifyContent: "space-around" }}>{fila}</div>
      </>
    }>
      <div className="fer-boletos">
        {[...escala].reverse().map((op, i) => {
          const puesta = elegida === op.id;
          return (
            <button key={op.id} type="button" className="fer-boleto" onClick={() => onElegir(op.id)} aria-pressed={puesta} style={{ background: TINTES[i] }}>
              <i style={{ left: 20 }} /><i style={{ right: 20 }} />{op.label}{puesta && PALOMITA}
            </button>
          );
        })}
      </div>
    </Puesto>
  );
}

export const Telon = () => <><div className="fer-telon fer-telon-a" /><div className="fer-telon fer-telon-b" /></>;

export const LetreroMano = ({ texto, si, giro }) => (
  <svg viewBox="0 0 130 180" width="116" aria-hidden="true" style={{ transform: `rotate(${giro}deg)`, overflow: "visible", flexShrink: 1, minWidth: 0 }}>
    <path d="M65 84V168" stroke={LINEA} strokeWidth="10" strokeLinecap="round" /><path d="M65 84V168" stroke="#e0a062" strokeWidth="5" strokeLinecap="round" />
    <rect x="3" y="3" width="124" height="86" rx="16" fill={si ? VERDE : ROSA} stroke={LINEA} strokeWidth="3" />
    <text x="65" y="56" textAnchor="middle" fontFamily="'Baloo 2',sans-serif" fontWeight="800" fontSize="27" fill={C.dark}>{texto}</text>
  </svg>
);
