import React, { useEffect, useRef, useState } from "react";
import { capasRopa } from "../logic/jardin";
import { anclar, limitesZoom, medir, suavizar } from "../logic/zoom";

// Piezas que comparten el jardín y la casita: deslizar, zoom, pandas, globitos, sombras y luces.

export const CSS_MAPA = `
.jm-vista{position:absolute;inset:0;z-index:0;isolation:isolate;overflow:scroll;scrollbar-width:none;cursor:grab;touch-action:pan-x pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.jm-vista::-webkit-scrollbar{display:none}
.jm-lienzo{overflow:hidden}
.jm-mapa{position:relative;overflow:hidden;transform-origin:0 0;user-select:none;-webkit-user-select:none}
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
.jm-zoom{position:absolute;z-index:2;right:12px;display:flex;flex-direction:column;border:2.5px solid #3e3c3e;border-radius:99px;background:#fffdf8;overflow:hidden}
.jm-zoom button{width:41px;height:44px;padding:0;border:0;background:none;color:#3e3c3e;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}
.jm-zoom button+button{border-top:2px solid #3e3c3e33}
.jm-zoom button:active{background:#e4daf5}
.jm-zoom button:disabled{color:#3e3c3e55;cursor:default;background:none}
.jm-zoom button:focus-visible{outline:3px solid #3e3c3e;outline-offset:-4px;border-radius:99px}
.jm-pista{position:absolute;inset:0;z-index:3;pointer-events:none;transition:opacity .5s}
.jm-pista-tarjeta{position:absolute;left:50%;top:44px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 18px 10px;border:2.5px solid #3e3c3e;border-radius:22px;background:#fffdf8ee;color:#3e3c3e;font:800 .85rem 'Nunito',sans-serif;text-align:center;white-space:nowrap}
.jm-dedo{transform-box:view-box;animation:jmDedo 1s ease-in-out infinite alternate}
@keyframes jmDedo{from{transform:rotate(0)}to{transform:rotate(var(--giro))}}
.jm-flecha{position:absolute;width:30px;height:30px;color:#3e3c3e;filter:drop-shadow(0 0 3px #fffdf8) drop-shadow(0 0 2px #fffdf8);animation:jmFlecha 1.1s ease-in-out infinite alternate}
@keyframes jmFlecha{to{transform:translate(var(--fx),var(--fy))}}
@media(prefers-reduced-motion:reduce){.jm-dedo,.jm-flecha{animation:none}}
.jm-boton:focus-visible,.jm-panda:focus-visible,.jm-puerta:focus-visible{outline:3px solid #3e3c3e;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.jm-panda,.jm-panda.feliz{animation:none}}
`;

// Alto del recuadro en la pantalla: más bajito en el celular, para que al entrar se vea más jardín
export const ALTO_RECUADRO = "clamp(300px, min(58vh, 90vw), 560px)";

export const suave = () => (matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth");

// Con el dedo desliza el navegador; esto agrega arrastrar con mouse.
// `siFueToque(fn)` ejecuta fn solo si no se estaba arrastrando.
// Zoom: dos dedos, pellizco del trackpad o los botones. El tamaño se escribe directo en el DOM (lienzo y mapa)
// para no redibujar todo el mapa en cada movimiento; `z.current` es la escala de este momento.
// Nunca se aleja tanto que se vea el color de atrás.
// `quieto`: el mapa solo se mira (Jardín al entrar); el dedo mueve la página.
export function useDeslizar(mapa, quieto = false) {
  const fijo = useRef(quieto);
  fijo.current = quieto;
  const vista = useRef(null);
  const lienzo = useRef(null);
  const z = useRef(1);
  const margen = useRef(0); // aire arriba cuando el mapa es más bajito que la vista
  const cuadro = useRef(0); // animación de los botones
  const [tope, setTope] = useState({ min: false, max: false });
  const arrastre = useRef(null);
  const movido = useRef(false);
  const soltar = () => { arrastre.current = null; };

  const limites = () => limitesZoom(vista.current.clientWidth, vista.current.clientHeight, mapa);
  const escalar = valor => {
    const { min, max } = limites();
    const n = z.current = Math.min(max, Math.max(min, valor));
    lienzo.current.style.width = `${mapa.w * n}px`;
    lienzo.current.style.height = `${mapa.h * n}px`;
    margen.current = Math.max(0, (vista.current.clientHeight - mapa.h * n) / 2);
    lienzo.current.style.marginTop = `${margen.current}px`;
    lienzo.current.firstElementChild.style.transform = n === 1 ? "" : `scale(${n})`;
    const t = { min: n <= min + 0.001, max: n >= max - 0.001 };
    setTope(a => (a.min === t.min && a.max === t.max ? a : t));
  };
  // Deja el punto `p` del mapa justo debajo de (x, y) de la pantalla
  const zoomEn = (valor, p, x, y) => {
    const v = vista.current;
    escalar(valor);
    v.scrollLeft = anclar(p.x, z.current, x);
    v.scrollTop = anclar(p.y, z.current, y - margen.current);
  };
  const puntoEn = (x, y) => ({ x: (vista.current.scrollLeft + x) / z.current, y: (vista.current.scrollTop + y - margen.current) / z.current });
  const parar = () => cancelAnimationFrame(cuadro.current);

  const acercar = factor => {
    parar();
    const v = vista.current, x = v.clientWidth / 2, y = v.clientHeight / 2, p = puntoEn(x, y), de = z.current, { min, max } = limites();
    const a = Math.min(max, Math.max(min, de * factor));
    if (suave() === "auto") return zoomEn(a, p, x, y);
    const t0 = performance.now();
    const paso = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / 220));
      zoomEn(de * (a / de) ** (1 - (1 - k) ** 3), p, x, y);
      if (k < 1) cuadro.current = requestAnimationFrame(paso);
    };
    cuadro.current = requestAnimationFrame(paso);
  };
  const fijarZoom = valor => { parar(); escalar(valor); };
  const iniciarZoom = () => { parar(); escalar(limites().min); };
  // Desliza despacio a la escala de entrada, llevando el punto `p` del mapa al centro de la vista.
  // Cualquier toque, pellizco o arrastre la detiene.
  const presentar = (p, ms = 1600) => {
    parar();
    const v = vista.current, de = z.current, a = limites().min;
    const x1 = v.clientWidth / 2, y1 = v.clientHeight / 2;
    if (suave() === "auto") return zoomEn(a, p, x1, y1);
    const x0 = p.x * de - v.scrollLeft, y0 = p.y * de - v.scrollTop + margen.current;
    const t0 = performance.now();
    const paso = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = suavizar(k);
      zoomEn(de * (a / de) ** e, p, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e);
      if (k < 1) cuadro.current = requestAnimationFrame(paso);
    };
    cuadro.current = requestAnimationFrame(paso);
  };

  useEffect(() => {
    const v = vista.current;
    let pellizco = null;
    const lugar = t => medir(t[0], t[1], v.getBoundingClientRect());
    const empezar = e => {
      parar();
      if (fijo.current || e.touches.length !== 2) return;
      e.preventDefault();
      movido.current = true; // dos dedos nunca son un toque
      v.style.overflow = "hidden"; // frena el deslizamiento del navegador mientras se pellizca
      const m = lugar(e.touches);
      pellizco = { d: m.d, z: z.current, p: puntoEn(m.x, m.y) };
    };
    const mover = e => {
      if (!pellizco || e.touches.length !== 2) return;
      if (e.cancelable) e.preventDefault();
      const m = lugar(e.touches);
      zoomEn(pellizco.z * (m.d / pellizco.d), pellizco.p, m.x, m.y);
    };
    const acabar = e => {
      if (!pellizco || e.touches.length === 2) return;
      pellizco = null;
      v.style.overflow = "";
    };
    const rueda = e => {
      if (fijo.current || !e.ctrlKey) return; // así avisa el navegador que es un pellizco en el trackpad
      e.preventDefault();
      parar();
      const r = v.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      zoomEn(z.current * Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * 0.01), puntoEn(x, y), x, y);
    };
    const sinZoomDePagina = e => e.preventDefault(); // iPhone
    const oyentes = [["touchstart", empezar], ["touchmove", mover], ["touchend", acabar], ["touchcancel", acabar], ["wheel", rueda], ["gesturestart", sinZoomDePagina]];
    oyentes.forEach(([n, f]) => v.addEventListener(n, f, { passive: false }));
    const ajuste = new ResizeObserver(() => escalar(z.current)); // al girar el teléfono, que el mapa siga llenando la vista
    ajuste.observe(v);
    return () => { parar(); ajuste.disconnect(); oyentes.forEach(([n, f]) => v.removeEventListener(n, f)); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    vista, lienzo, z, tope, acercar, iniciarZoom, fijarZoom, presentar,
    siFueToque: fn => () => { if (!movido.current) fn?.(); },
    gestos: {
      onPointerDown: e => {
        parar();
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

export const BotonesZoom = ({ tope, acercar, abajo }) => (
  <div className="jm-zoom" style={{ bottom: abajo }}>
    {[["Acercar", 1.4, tope.max, "M9 2v14M2 9h14"], ["Alejar", 1 / 1.4, tope.min, "M2 9h14"]].map(([nombre, factor, alTope, d]) => (
      <button key={nombre} type="button" aria-label={nombre} disabled={alTope} onClick={() => acercar(factor)}>
        <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
      </button>
    ))}
  </div>
);

// Pista al entrar: flechitas en las orillas y dos dedos que pellizcan. Sale las primeras veces
// y se va sola o con el primer toque.
const VECES_PISTA = 3;
export function PistaGestos({ vista, clave, arriba = 8 }) {
  const [ver, setVer] = useState(() => {
    try { return Number(localStorage.getItem(clave) || 0) < VECES_PISTA; } catch { return true; }
  });
  const [fuera, setFuera] = useState(false);
  useEffect(() => {
    if (!ver) return;
    try { localStorage.setItem(clave, String(Number(localStorage.getItem(clave) || 0) + 1)); } catch { /* sin guardado */ }
    const v = vista.current;
    const irse = () => setFuera(true);
    const t = setTimeout(irse, 5000);
    const eventos = ["pointerdown", "touchstart", "wheel", "keydown"];
    eventos.forEach(n => v?.addEventListener(n, irse, { passive: true }));
    return () => { clearTimeout(t); eventos.forEach(n => v?.removeEventListener(n, irse)); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!fuera) return;
    const t = setTimeout(() => setVer(false), 500);
    return () => clearTimeout(t);
  }, [fuera]);
  if (!ver) return null;
  return (
    <div className="jm-pista" aria-hidden="true" style={{ opacity: fuera ? 0 : 1 }}>
      {[["top", "left"], ["right", "top"], ["bottom", "left"], ["left", "top"]].map(([orilla, eje], i) => {
        const giro = [-90, 0, 90, 180][i], fx = [0, 6, 0, -6][i], fy = [-6, 0, 6, 0][i];
        return (
          <svg key={orilla} className="jm-flecha" viewBox="0 0 30 30"
            style={{ [orilla]: orilla === "top" ? arriba : 8, [eje]: "calc(50% - 15px)", "--fx": `${fx}px`, "--fy": `${fy}px` }}>
            <path d="M11 7l9 8-9 8" transform={`rotate(${giro} 15 15)`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      })}
      <div className="jm-pista-tarjeta">
        <svg viewBox="0 0 64 64" width="58" height="58">
          {/* Mano: pulgar e índice que se abren, como al pellizcar la pantalla */}
          {[["M33 42L35 9", "33px 42px", "12deg"], ["M26 46L10 35", "26px 46px", "-16deg"]].map(([d, eje, giro]) => (
            <g key={d} className="jm-dedo" style={{ transformOrigin: eje, "--giro": giro }}>
              <path d={d} stroke="#3e3c3e" strokeWidth="12" strokeLinecap="round" />
              <path d={d} stroke="#fffdf8" strokeWidth="6.5" strokeLinecap="round" />
            </g>
          ))}
          <path d="M21 45c0-5 4-9 9-9h13c4 0 7 3 7 7v6c0 8-6 13-14 13h-3c-7 0-12-6-12-13z" fill="#fffdf8" stroke="#3e3c3e" strokeWidth="3" strokeLinejoin="round" />
          <path d="M41 42.5h9M41 49h8" stroke="#3e3c3e" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        Desliza y pellizca<br />para explorar
      </div>
    </div>
  );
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

// Los dos pandas, cada uno con su ropa: `ropa` = { a, b }. (x, y) = centro de la pareja y donde tocan el piso; h = alto
export function PandasPareja({ x, y, h, ropa, feliz, night, burbuja, onPet, sombra, falta }) {
  const w = h * 0.647, sep = h * 0.246;
  return (
    <>
      {[["a", -sep], ["b", sep]].map(([lado, dx]) => (
        <React.Fragment key={lado}>
          <Sombra x={x + dx} y={y - 11} r={w * 0.3} z={y - 10} color={sombra} />
          <button type="button" onClick={onPet} aria-label="Acariciar a los pandas" className={`jm-panda${feliz ? " feliz" : ""}`}
            style={{ left: x + dx - w / 2, top: y - h, width: w, height: h, zIndex: night ? 4400 : y - 10, filter: night ? "brightness(.87)" : undefined, opacity: falta === lado ? 0.38 : undefined }}>
            <img src={`/jardin/panda-${lado}.webp`} alt="" draggable={false} />
            {capasRopa(ropa?.[lado], lado).map(n => <img key={n} src={`/jardin/ropa/${n}.webp`} alt="" draggable={false} />)}
          </button>
        </React.Fragment>
      ))}
      {burbuja?.textA && <Globo izq x={x - 6} y={y - h + 4} color="#4a6e30" nombre={burbuja.nameA} texto={burbuja.textA} />}
      {burbuja?.textB && <Globo x={x + 6} y={y - h + 4} color="#c9654c" nombre={burbuja.nameB} texto={burbuja.textB} />}
    </>
  );
}
