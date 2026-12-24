// Dibujos del cielo (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla9-todas.png), en medidas de 390 de ancho.
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React from "react";
import { C } from "../jacaranda/dibujos";
import { LUZ } from "../../../logic/cielo";

export { C };
export { Lienzo, Imagen } from "../cobija/dibujos";
// Recortes de los pandas oficiales de Canva, sin fondo
export const PANDA = { a: "/lessons/jacaranda/panda-a.webp", b: "/lessons/jacaranda/panda-b.webp", platicando: "/lessons/cobija/pandas-platicando.webp" };
export const NOCHE = "#5A4B94", MORADO = "#6F5AA8", PASTO = "#8FC08A", ORO = "#FFCF3F";

const ESTRELLA = "M23 0L30.3 13L44.9 15.9L34.8 26.8L36.5 41.6L23 35.4L9.5 41.6L11.2 26.8L1.1 15.9L15.7 13Z";
const MITAD = "M23 0L15.7 13L1.1 15.9L11.2 26.8L9.5 41.6L23 35.4Z";
export const CORAZON = "M12 22C4 15 0 11 0 6.5C0 2.8 2.9 0 6.4 0C8.7 0 10.8 1.2 12 3.2C13.2 1.2 15.3 0 17.6 0C21.1 0 24 2.8 24 6.5C24 11 20 15 12 22Z";
const NUBE = "M10 24C3 24 0 20 0 16C0 11 4 8 9 9C11 3 16 0 22 0C29 0 33 4 34 9C40 8 44 12 44 16C44 21 40 24 35 24Z";
const LUNA = "M15.4 0C5.6 1.4 0 8.4 0 15.4C0 23.1 6.3 28 14 28C18.9 28 23.1 25.9 25 22.4C15.4 23.8 9.1 16.8 9.8 9.8C10.5 5.6 12.6 2.1 15.4 0Z";
const GLOBO = "M12 0H60C67 0 72 5 72 12V32C72 39 67 44 60 44H30L18 56V44H12C5 44 0 39 0 32V12C0 5 5 0 12 0Z";
const linea = { stroke: C.linea, strokeWidth: 2.2, strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" };
const en = (x, y, s = 1) => `translate(${x} ${y}) scale(${s})`;

export const Capa = ({ children }) => (
  <svg viewBox="0 0 390 608" width="390" height="608" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>{children}</svg>
);

// ── Estrella ── `valor`: siempre (prendida), a_veces (a la mitad), todavia_no o sin contestar (apagada). `x`, `y` = su centro
export function Estrella({ x, y, t = 46, valor, apagada = "#FFFAF0", color }) {
  const luz = LUZ[valor] || 0;
  return (
    <g transform={en(x, y, t / 46)}><g key={`${valor}${color}`} className={luz || color ? "mz-prende" : undefined}><g transform="translate(-23 -22)">
      <path d={ESTRELLA} fill={color || (luz === 1 ? ORO : luz ? "#FFFAF0" : apagada)} {...linea} />{!color && luz === 0.5 && <path d={MITAD} fill={ORO} {...linea} />}
    </g></g></g>
  );
}
export const EstrellaSola = ({ t = 46, ...x }) => <svg viewBox="-25 -25 50 50" width={t} height={t} aria-hidden="true" style={{ display: "block", flexShrink: 0, overflow: "visible" }}><Estrella x={0} y={0} {...x} /></svg>;
export const Brillo = ({ x, y, t = 12, color = "#fff", i = 0 }) => <g transform={en(x, y, t / 8)}><path className="mz-brilla" style={{ animationDelay: `${-i * 0.6}s` }} d="M4 0L4.8 3.2L8 4L4.8 4.8L4 8L3.2 4.8L0 4L3.2 3.2Z" fill={color} /></g>;

// ── Sol, nubes, luna, pasto ──
const rayos = (r, R, n = 16) => Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n, d = i % 2 ? r : R; return `${i ? "L" : "M"}${(Math.sin(a) * d).toFixed(1)} ${(-Math.cos(a) * d).toFixed(1)}`; }).join("") + "Z";
export const Sol = ({ x, y, r, escala = 1, claro = "#FDEFBF" }) => (
  <g transform={en(x, y)}><g className="mz-sol" style={{ transform: `scale(${escala})` }}><g className="mz-rayos"><path d={rayos(r * 1.24, r * 1.6)} fill={claro} /></g><circle r={r} fill={C.amarillo} {...linea} /></g></g>
);
export const NubeD = ({ x, y, w = 44, color = "#fff" }) => <path d={NUBE} fill={color} {...linea} transform={en(x, y, w / 44)} />;
export const LunaD = ({ x, y, w = 25, color = C.amarillo }) => <path d={LUNA} fill={color} transform={en(x, y, w / 25)} />;
export const CorazonD = ({ x, y, w = 24, color = C.fuerte, sinLinea }) => <path d={CORAZON} fill={color} {...(sinLinea ? {} : linea)} transform={en(x, y, w / 24)} />;
export const GloboD = ({ x = 0, y = 0, w = 72, color = "#fff", alReves }) => <path d={GLOBO} fill={color} {...linea} transform={alReves ? `translate(${x + w} ${y}) scale(${-w / 72} ${w / 72})` : en(x, y, w / 72)} />;
// La lomita: la curva a los lados sigue plana (el Lienzo pinta el resto del suelo)
export const lomita = y => ({ y: y + 10, color: PASTO });
export const Loma = ({ y }) => <Capa><path d={`M0 ${y + 10}C90 ${y - 3} 300 ${y - 3} 390 ${y + 10}V${y + 220}H0Z`} fill={PASTO} /><path d={`M0 ${y + 10}C90 ${y - 3} 300 ${y - 3} 390 ${y + 10}`} fill="none" {...linea} /></Capa>;
export const Flor = ({ x, y, color }) => <g>{[[0, -5], [5, 0], [0, 5], [-5, 0]].map(([a, b]) => <circle key={`${a}${b}`} cx={x + a} cy={y + b} r="4" fill={color} />)}<circle cx={x} cy={y} r="4" fill={C.amarillo} /></g>;

// ── El arco del día ── cuatro rebanadas: al salir, de día, al volver, al dormir
const CX = 195, CY = 455, RX = 183, RY = 261, K = Math.SQRT1_2;
const orilla = [[CX - RX, CY], [CX - RX * K, CY - RY * K], [CX, CY - RY], [CX + RX * K, CY - RY * K], [CX + RX, CY]];
export const MOMENTO = {
  salir: { x: 80, y: 378, color: C.amarillo, adorno: <circle cx="57" cy="331" r="12" fill="#FBA94C" {...linea} /> },
  dia: { x: 147, y: 285, color: "#A9D3F0", adorno: <NubeD x={128} y={218} w={42} /> },
  volver: { x: 243, y: 284, color: "#F7A98A", adorno: <circle cx="230" cy="226" r="12" fill="#EE6F57" {...linea} /> },
  dormir: { x: 309, y: 378, color: MORADO, claro: "#fff", apagada: "#8F7CC4", adorno: <><LunaD x={324} y={313} w={25} /><Brillo x={354} y={354} t={8} /><Brillo x={349} y={384} t={8} color={C.amarillo} i={2} /></> },
};
export const Arco = ({ escenas, valores = {}, actual }) => (
  <Capa>
    {escenas.map((e, i) => {
      const [ax, ay] = orilla[i], [bx, by] = orilla[i + 1], m = MOMENTO[e.id], on = e.id === actual;
      return <g key={e.id}><path d={`M${CX} ${CY}L${ax} ${ay}A${RX} ${RY} 0 0 1 ${bx} ${by}Z`} fill={m.color} {...linea} strokeWidth="2.6" />{m.adorno}{on && <circle cx={m.x} cy={m.y - 1} r="34" fill="#FFF3C9" stroke={C.fuerte} strokeWidth="3.4" />}<Estrella x={m.x} y={m.y} t={on ? 52 : 42} valor={valores[e.id]} apagada={m.apagada} /></g>;
    })}
  </Capa>
);

// ── Dibujos de las tarjetas ──
export const Taco = () => (
  <svg viewBox="-2 -2 94 68" width="92" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
    <path d="M6 48C-2 40 0 26 12 26C10 14 24 8 31 12C36 -2 56 -2 60 6C70 0 82 8 79 17C92 18 92 34 86 44L80 54H12Z" fill={PASTO} {...linea} /><path d="M5 63C5 34 22 14 47 14C73 14 90 34 90 63Z" fill={C.amarillo} {...linea} />
    {[[32, 40], [52, 28], [68, 46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#FBA94C" />)}
  </svg>
);
export const Globos = () => (
  <svg viewBox="-2 -2 114 90" width="104" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}><GloboD color="#A9D3F0" /><GloboD x={38} y={30} color={C.rosa} alReves /><CorazonD x={62} y={41} color={C.fuerte} sinLinea /></svg>
);
export const DibujoGesto = ({ id }) => ({
  globo: <svg viewBox="-2 -2 76 60" height="62" aria-hidden="true"><GloboD />{[21, 36, 51].map(x => <circle key={x} cx={x} cy="22" r="4" fill={C.fuerte} />)}</svg>,
  celular: <svg viewBox="-2 -2 58 90" height="76" aria-hidden="true"><rect width="54" height="86" rx="10" fill={C.tinta} {...linea} /><rect x="5" y="8" width="44" height="66" rx="5" fill="#fff" /><CorazonD x={14} y={29} w={26} sinLinea /></svg>,
  pandas: <img src={PANDA.platicando} alt="" style={{ height: 74 }} />,
  corazon: <svg viewBox="-2 -2 28 26" height="62" aria-hidden="true"><CorazonD x={0} y={0} /></svg>,
}[id] || null);
const CUADRO = { luna: [MORADO, <LunaD key="l" x={8} y={7} w={18} />], corazon: ["#A9D3F0", <CorazonD key="c" x={8} y={9} w={18} sinLinea />], globo: [C.amarillo, <GloboD key="g" x={7} y={9} w={20} />] };
export const Cuadrito = ({ id }) => <svg viewBox="-1.5 -1.5 37 37" width="37" aria-hidden="true" style={{ flexShrink: 0 }}><rect width="34" height="34" rx="8" fill={CUADRO[id][0]} {...linea} />{CUADRO[id][1]}</svg>;
