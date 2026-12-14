import React, { useRef } from "react";
import { capasRopa } from "../logic/jardin";

// Piezas que comparten el jardín y la casita: deslizar, pandas, globitos, sombras y luces.

export const CSS_MAPA = `
.jm-vista{position:absolute;inset:0;z-index:0;isolation:isolate;overflow:scroll;scrollbar-width:none;cursor:grab;-webkit-overflow-scrolling:touch}
.jm-vista::-webkit-scrollbar{display:none}
.jm-mapa{position:relative;overflow:hidden;user-select:none;-webkit-user-select:none}
.jm-mapa img{position:absolute;max-width:none;pointer-events:none;-webkit-user-drag:none}
.jm-sombra{position:absolute;border-radius:50%;background:rgba(62,92,30,.34)}
.jm-panda{position:absolute;padding:0;border:0;background:none;cursor:pointer;transform-origin:50% 96%;animation:jmRespira 2.6s ease-in-out infinite alternate;-webkit-tap-highlight-color:transparent}
.jm-panda img{inset:0;width:100%;height:100%}
.jm-panda.feliz{animation:jmBrinca .5s ease-in-out infinite alternate}
@keyframes jmRespira{to{transform:scale(1.012,.985)}}
@keyframes jmBrinca{from{transform:scale(1.03,.96)}to{transform:translateY(-16px) scale(.98,1.03)}}
.jm-noche{position:absolute;inset:0;z-index:4000;background:#1c2768;opacity:0;transition:opacity 1s;pointer-events:none}
.jm-luz{position:absolute;z-index:4500;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#ffe7a0cc 0,#ffcf7a4d 40%,#ffcf7a00 70%)}
.jm-puerta{position:absolute;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.jm-letrero{position:absolute;transform:translateX(-50%);padding:5px 12px;border:2.5px solid #3e3c3e;border-radius:99px;background:#fffdf8;color:#3e3c3e;font:800 .85rem 'Nunito',sans-serif;white-space:nowrap;pointer-events:none}
.jm-boton{position:absolute;z-index:2;min-height:44px;padding:0 16px;border:2.5px solid #3e3c3e;border-radius:99px;background:#fffdf8;color:#3e3c3e;font:800 .85rem 'Nunito',sans-serif;cursor:pointer}
.jm-boton:focus-visible,.jm-panda:focus-visible,.jm-puerta:focus-visible{outline:3px solid #3e3c3e;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.jm-panda,.jm-panda.feliz{animation:none}}
`;

export const suave = () => (matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth");

// Con el dedo desliza el navegador; esto agrega arrastrar con mouse.
// `siFueToque(fn)` ejecuta fn solo si no se estaba arrastrando.
export function useDeslizar() {
  const vista = useRef(null);
  const arrastre = useRef(null);
  const movido = useRef(false);
  const soltar = () => { arrastre.current = null; };
  return {
    vista,
    siFueToque: fn => () => { if (!movido.current) fn?.(); },
    gestos: {
      onPointerDown: e => {
        movido.current = false;
        if (e.pointerType === "mouse") arrastre.current = { x: e.clientX, y: e.clientY, l: vista.current.scrollLeft, t: vista.current.scrollTop };
      },
      onPointerMove: e => {
        const a = arrastre.current;
        if (!a) return;
        if (Math.hypot(e.clientX - a.x, e.clientY - a.y) > 6) movido.current = true;
        vista.current.scrollLeft = a.l - (e.clientX - a.x);
        vista.current.scrollTop = a.t - (e.clientY - a.y);
      },
      onPointerUp: soltar, onPointerLeave: soltar, onPointerCancel: soltar,
    },
  };
}

export const Sombra = ({ x, y, r, z, color }) => (
  <div className="jm-sombra" style={{ left: x - r, top: y - r * 0.22, width: r * 2, height: r * 0.44, zIndex: z, background: color }} />
);

export const Luz = ({ x, y, r }) => <div className="jm-luz" style={{ left: x - r, top: y - r, width: r * 2, height: r * 2 }} />;

function Globo({ nombre, texto, color, izq, x, y }) {
  return (
    <div style={{ position: "absolute", zIndex: 4600, left: x, top: y, transform: `translate(${izq ? "-100%" : "0"}, -100%)`, width: "max-content", maxWidth: 150, pointerEvents: "none" }}>
      <div style={{ background: "white", border: `2px solid ${color}`, borderRadius: izq ? "14px 14px 4px 14px" : "14px 14px 14px 4px", padding: "6px 10px",
        fontSize: "0.78rem", color: "#1e2b1e", fontWeight: 700, lineHeight: 1.35, overflowWrap: "anywhere", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", animation: "fadeIn 0.3s ease" }}>
        {nombre && <div style={{ fontSize: "0.66rem", color, fontWeight: 800, marginBottom: 2 }}>{nombre}</div>}
        {texto}
      </div>
    </div>
  );
}

// Los dos pandas con su ropa. (x, y) = centro de la pareja y donde tocan el piso; h = alto
export function PandasPareja({ x, y, h, accessories, feliz, night, burbuja, onPet, sombra }) {
  const w = h * 0.647, sep = h * 0.246;
  return (
    <>
      {[["a", -sep], ["b", sep]].map(([lado, dx]) => (
        <React.Fragment key={lado}>
          <Sombra x={x + dx} y={y - 11} r={w * 0.3} z={y - 10} color={sombra} />
          <button type="button" onClick={onPet} aria-label="Acariciar a los pandas" className={`jm-panda${feliz ? " feliz" : ""}`}
            style={{ left: x + dx - w / 2, top: y - h, width: w, height: h, zIndex: night ? 4400 : y - 10, filter: night ? "brightness(.87)" : undefined }}>
            <img src={`/jardin/panda-${lado}.webp`} alt="" draggable={false} />
            {capasRopa(accessories, lado).map(n => <img key={n} src={`/jardin/ropa/${n}.webp`} alt="" draggable={false} />)}
          </button>
        </React.Fragment>
      ))}
      {burbuja?.textA && <Globo izq x={x - 6} y={y - h + 4} color="#4a6e30" nombre={burbuja.nameA} texto={burbuja.textA} />}
      {burbuja?.textB && <Globo x={x + 6} y={y - h + 4} color="#c9654c" nombre={burbuja.nameB} texto={burbuja.textB} />}
    </>
  );
}
