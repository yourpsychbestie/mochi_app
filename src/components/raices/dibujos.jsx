// Dibujos de Raíces (muestra aprobada el 24 dic 2026: prototipos/raices/muestra-raices.png).
// Todo es adorno: los hábitos y su avance se leen en las tarjetas.
import React, { useLayoutEffect, useRef, useState } from "react";
import { RAICES_CUSTOM_COLORS } from "../../content/raices";

export const P = {
  linea: "#3E3C3E", tinta: "#3F2F5A", tinta2: "#5D4C7A", papel: "#FFFAF0",
  fuerte: "#E8608C", fuerteSombra: "#B84570", fuerteTexto: "#9A3057",
  tierra: "#E0A67F", piedra: "#C98B66", dormida: "#F3DCC3", pasto: "#9FD388", tallo: "#74B95C", hoja: "#8CCB74", amarillo: "#FBE08A",
};
// `claro` pinta la tarjeta; `vivo`, la raíz y la flor
const TONOS = [
  { claro: "#F6A9BD", vivo: "#E8608C" }, { claro: "#FBE08A", vivo: "#F5BE3B" }, { claro: "#A9D3EE", vivo: "#5BB0E3" },
  { claro: "#B5D6A4", vivo: "#5FA548" }, { claro: "#C9B3EC", vivo: "#A07FDD" }, { claro: "#F7B9A4", vivo: "#F08560" },
];
// Un hábito propio usa el color que eligió la persona; los demás siguen el orden de la rutina
const DE_COLOR_PROPIO = [4, 3, 0, 5];
export const tonoDe = (h, i) => TONOS[DE_COLOR_PROPIO[h?.propio && !h.semilla ? RAICES_CUSTOM_COLORS.indexOf(h.color) : -1] ?? i % TONOS.length];

export const RAICES_CSS = `
@keyframes raizGota { 0% { opacity: 0; transform: translateY(0) scale(.7); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(-34px) scale(1.1); } }
@keyframes raizPop { from { transform: scale(.4); } 60% { transform: scale(1.18); } to { transform: none; } }
@keyframes raizIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes raizCrece { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.raiz-flor { transform-box: fill-box; transform-origin: center; animation: raizPop .5s ease-out .35s backwards; }
.raiz-color { stroke-dasharray: 1; animation: raizCrece .55s ease-out; }
.raiz-scroll::-webkit-scrollbar { display: none; }
.raices button { font-family: 'Baloo 2', sans-serif; font-weight: 800; -webkit-tap-highlight-color: transparent; }
.raices button:focus-visible, .raices input:focus-visible { outline: 3px solid ${P.tinta}; outline-offset: 2px; }
.raices input::placeholder { color: ${P.tinta2}; opacity: .8; }
@media (prefers-reduced-motion: reduce) { .raices * { animation: none !important; transition: none !important; } }
`;

// ─── LA PLANTA ────────────────────────────────────────
// Lugar de cada flor según cuántas hay: [x desde el centro, altura sobre el pasto, tamaño]
const LUGARES = {
  1: [[0, 150, 34]],
  2: [[-38, 156, 28], [38, 132, 28]],
  3: [[0, 184, 30], [-66, 136, 25], [66, 136, 25]],
  4: [[-34, 186, 25], [34, 186, 25], [-68, 124, 23], [68, 124, 23]],
  5: [[0, 184, 30], [-66, 146, 25], [66, 146, 25], [-44, 84, 21], [44, 84, 21]],
  6: [[-32, 190, 23], [32, 190, 23], [-72, 140, 22], [72, 140, 22], [-42, 84, 20], [42, 84, 20]],
  7: [[0, 192, 24], [-58, 170, 22], [58, 170, 22], [-78, 116, 18], [78, 116, 18], [-38, 74, 18], [38, 74, 18]],
  8: [[-28, 198, 21], [28, 198, 21], [-74, 166, 20], [74, 166, 20], [-80, 112, 17], [80, 112, 17], [-38, 78, 18], [38, 78, 18]],
  9: [[-28, 198, 21], [28, 198, 21], [-74, 166, 20], [74, 166, 20], [-80, 112, 17], [80, 112, 17], [-38, 78, 18], [38, 78, 18], [0, 140, 18]],
};
const MAX_FLORES = 9;
const PISO = 222;

function Flor({ x, y, r, color }) {
  const petalos = [0, 1, 2, 3, 4].map(i => { const a = (-90 + 72 * i) * Math.PI / 180; return <circle key={i} cx={x + r * 0.72 * Math.cos(a)} cy={y + r * 0.72 * Math.sin(a)} r={r * 0.55} />; });
  return (
    <g className="raiz-flor">
      <g fill={color} stroke={P.linea} strokeWidth="4.8">{petalos}</g>
      <g fill={color}>{petalos}<circle cx={x} cy={y} r={r * 0.6} /></g>
      <circle cx={x} cy={y} r={r * 0.34} fill="#FFF3C4" stroke={P.linea} strokeWidth="2" />
    </g>
  );
}
const Boton = ({ x, y, r, color }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 23})`} stroke={P.linea} strokeWidth="2.4" strokeLinejoin="round">
    <path d="M0-15C15-5 12 12 0 13C-12 12-15-5 0-15Z" fill={color} />
    <path d="M-12 3Q-8 16 0 16Q8 16 12 3Q5 8 0 2Q-5 8-12 3Z" fill={P.tallo} />
  </g>
);
const Hoja = ({ t }) => <path transform={t} d="M0 0C8-17 28-17 38 0C28 15 8 14 0 0Z" fill={P.hoja} stroke={P.linea} strokeWidth="2.4" />;
const Nube = ({ t }) => <path transform={t} d="M14 34C2 34 0 20 11 18C11 6 28 2 34 11C42 2 60 6 58 18C72 18 72 34 60 34Z" fill="#fff" />;

// flores: [{ id, on, tono }]. En "Yo" sale un panda; en "Nosotros", los dos.
export function Escena({ flores, modo }) {
  const vistas = flores.slice(0, MAX_FLORES);
  const lugares = LUGARES[Math.max(1, vistas.length)];
  const tallos = lugares.map(([dx, alto]) => {
    const x = 195 + dx, y = PISO - alto;
    return dx === 0 ? `M195 ${PISO}V${y + 8}` : `M195 ${PISO}C${195 + dx * 0.06} ${PISO - alto * 0.45} ${195 + dx * 0.95} ${PISO - alto * 0.4} ${x} ${y + 12}`;
  });
  return (
    <div aria-hidden="true" style={{ position: "relative", zIndex: 1, marginBottom: -26, pointerEvents: "none" }}>
      <svg viewBox="0 0 390 46" preserveAspectRatio="none" style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 46, display: "block" }}>
        <path d={`M-4 10Q195-6 394 10V28${"q-12 11-24 0t-24 0".repeat(8)}t-24 0Z`} fill={P.pasto} stroke={P.linea} strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg viewBox="0 -14 390 272" style={{ position: "relative", display: "block", width: "100%", maxWidth: 420, margin: "0 auto" }}>
        <circle cx="338" cy="42" r="21" fill="#FBD65B" stroke={P.linea} strokeWidth="2.4" />
        <Nube t="translate(14 22) scale(.92)" /><Nube t="translate(320 52) scale(.78)" />
        {[P.linea, P.tallo].map((c, i) => <g key={c} fill="none" stroke={c} strokeWidth={i ? 7 : 12} strokeLinecap="round">{tallos.map(d => <path key={d} d={d} />)}</g>)}
        {lugares.length % 2 === 1 && lugares.length < 7 && <><Hoja t={`translate(199 ${PISO - 102}) rotate(-32) scale(.72)`} /><Hoja t={`translate(191 ${PISO - 102}) rotate(212) scale(.72)`} /></>}
        {lugares.map(([dx, alto, r], i) => {
          const f = vistas[i], x = 195 + dx, y = PISO - alto;
          return f?.on ? <Flor key={`${f.id}-si`} x={x} y={y} r={r} color={f.tono.vivo} /> : <Boton key={`${f?.id || i}-no`} x={x} y={y} r={r} color={f?.tono.claro || "#F6A9BD"} />;
        })}
        <image href="/lessons/jacaranda/panda-a.webp" x="14" y={PISO - 126} width="80" height="128" />
        {modo === "nosotros" && <image href="/lessons/jacaranda/panda-b.webp" x="296" y={PISO - 126} width="80" height="128" />}
      </svg>
    </div>
  );
}

// ─── LAS RAÍCES ───────────────────────────────────────
export const MARGEN_RAICES = 62; // espacio a la izquierda de las tarjetas

const curva = (a, b, c) => Array.from({ length: 11 }, (_, k) => { const t = k / 10, u = 1 - t; return [u * u * a[0] + 2 * t * u * b[0] + t * t * c[0], u * u * a[1] + 2 * t * u * b[1] + t * t * c[1]]; });
const recta = (a, b) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6)); return Array.from({ length: n }, (_, k) => [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); };

// Todas ondulan igual, así nunca se cruzan entre sí
function trazo({ i, n, paso, centro, y, inicio }) {
  const x = 45 - i * paso, sx = centro + (n / 2 - i) * paso * 0.85, y0 = 30 + (n - 1 - i) * paso * 0.85, fin = MARGEN_RAICES + 4;
  const baja = Math.max(y0 + 26, y - 18);
  const pts = [[sx, 4], ...curva([sx, y0 - 10], [sx, y0], [sx - 14, y0]), ...recta([sx - 14, y0], [x + 26, y0]), ...curva([x + 26, y0], [x, y0], [x, y0 + 26]), ...recta([x, y0 + 26], [x, baja]), ...curva([x, baja], [x, y], [x + 16, y]), [fin, y]];
  return "M" + pts.map(([px, py]) => {
    const f = py > inicio ? Math.min(1, Math.max(0, (fin - 6 - px) / 14)) : 1;
    return `${(px + 2.4 * Math.sin(py / 17) * f).toFixed(1)} ${(py + (py < inicio - 4 ? 3 * Math.sin(px / 19) : 0)).toFixed(1)}`;
  }).join("L");
}

// Las tarjetas (hijas de la lista) mandan: cada raíz llega a la mitad de la suya, mida lo que mida
export function Tierra({ raices, children, abajo }) {
  const caja = useRef(null), lista = useRef(null);
  const [m, setM] = useState(null);
  const n = raices.length;
  useLayoutEffect(() => {
    const medir = () => {
      if (!lista.current) return;
      const filas = [...lista.current.children];
      const sig = { ancho: caja.current.clientWidth, alto: caja.current.clientHeight, inicio: lista.current.offsetTop, ys: filas.map(f => lista.current.offsetTop + f.offsetTop + f.offsetHeight / 2) };
      setM(a => (JSON.stringify(a) === JSON.stringify(sig) ? a : sig));
    };
    medir();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current);
    [...lista.current.children].forEach(f => ro.observe(f));
    return () => ro.disconnect();
  }, [n]);
  const paso = Math.min(8.4, 34 / Math.max(1, n - 1)), grueso = paso * 0.6, orilla = paso * 1.07;
  const centro = m ? m.ancho / 2 : 0;
  const suelta = `M${centro + 11} 0C${centro + 19} 50 ${centro + 67} 38 ${centro + 97} 58M${centro + 55} 45C${centro + 67} 48 ${centro + 67} 56 ${centro + 77} 66`;
  const linea = { fill: "none", strokeLinejoin: "round", strokeLinecap: "round" };
  return (
    <div ref={caja} style={{ position: "relative", background: P.tierra, padding: `${n ? 98 : 56}px 14px 26px` }}>
      {m && (
        <svg aria-hidden="true" width={m.ancho} height={m.alto} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
          {[[-60, 52, 13, 8], [-28, 66, 7, 5], [-90, 68, 6, 4], [-10, 190, 8, 6], [-9, 350, 7, 9]].map(([x, y, a, b]) => y < m.alto - 30 && <ellipse key={y} cx={m.ancho + x} cy={y} rx={a} ry={b} fill={P.piedra} />)}
          {n > 0 && <g {...linea}><path d={suelta} stroke={P.linea} strokeWidth="8" /><path d={suelta} stroke={P.dormida} strokeWidth="4" /></g>}
          {m.ys.length === n && raices.map((r, i) => ({ r, i })).reverse().map(({ r, i }) => {
            const d = trazo({ i, n, paso, centro, y: m.ys[i], inicio: m.inicio });
            return (
              <g key={r.id} {...linea}>
                <path d={d} stroke={P.linea} strokeWidth={orilla} /><path d={d} stroke={P.dormida} strokeWidth={grueso} />
                {r.on && <path className="raiz-color" pathLength="1" d={d} stroke={r.tono.vivo} strokeWidth={grueso} />}
              </g>
            );
          })}
        </svg>
      )}
      <div ref={lista} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12, marginLeft: n ? MARGEN_RAICES - 6 : 0 }}>{children}</div>
      {abajo}
    </div>
  );
}
// El borde ondulado donde termina la tierra
export const Orilla = ({ color }) => (
  <svg aria-hidden="true" viewBox="0 0 390 20" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 20, background: P.tierra }}>
    <path d="M-4 12Q50-2 100 10T200 10T300 10T400 8V30H-4Z" fill={color} stroke={P.linea} strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
  </svg>
);
export const Palomita = ({ ancho = 18 }) => <svg viewBox="0 0 18 14" width={ancho} aria-hidden="true"><path d="M0 7L3 4L7 8L15 0L18 3L7 14Z" fill="#fff" /></svg>;
export const Gota = () => <svg viewBox="0 0 16 20" width="15" aria-hidden="true"><path d="M8 1.5C12 7 14.5 10 14.5 13A6.5 6 0 0 1 1.5 13C1.5 10 4 7 8 1.5Z" fill="#8FCBF0" stroke={P.linea} strokeWidth="2" /></svg>;
