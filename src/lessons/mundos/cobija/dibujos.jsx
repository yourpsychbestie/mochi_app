// Dibujos de la cobija (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla5-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React, { useEffect, useRef, useState } from "react";
import { T } from "../../ui";
import { C } from "../jacaranda/dibujos";
import { LUGARES, CORAZON as LUGAR_CORAZON } from "../../../logic/cobija";

export { C };
// Recortes de los pandas oficiales de Canva, sin fondo
export const PANDA = { a: "/lessons/jacaranda/panda-a.webp", b: "/lessons/jacaranda/panda-b.webp", platicando: "/lessons/cobija/pandas-platicando.webp", corazon: "/lessons/cobija/pandas-corazon.webp" };
export const COLOR = { abrazos: C.rosa, mano: C.amarillo, acurrucarnos: C.azul, besos: C.durazno, masajes: C.verde, cerca: C.lila, pelo: C.azul, poco_contacto: "#FFFFFF" };
const MADERA = "#C0926A", MORADO = "#B9A0E6";

const HEART = "M9 16C2.5 11 0 8 0 5C0 2 2.3 0 4.8 0C6.7 0 8.1 1 9 2.5C9.9 1 11.3 0 13.2 0C15.7 0 18 2 18 5C18 8 15.5 11 9 16Z";
const ESTRELLA = "M7 0L9 5L14 7L9 9L7 14L5 9L0 7L5 5Z";
const LUNA = "M22 0C8 2 0 12 0 22C0 33 9 40 20 40C27 40 33 37 36 32C22 34 13 24 14 14C15 8 18 3 22 0Z";
const linea = { stroke: C.linea, strokeWidth: 2.2, strokeLinejoin: "round" };
const en = (x, y, s = 1) => `translate(${x} ${y}) scale(${s})`;

export const CorazonG = ({ x, y, w = 18, color = C.fuerte }) => <path d={HEART} fill={color} transform={en(x, y, w / 18)} />;
export const Estrella = ({ x, y, t = 14, color = "#fff", i = 0 }) => <g transform={en(x, y, t / 14)}><path d={ESTRELLA} fill={color} className="mc-brilla" style={{ animationDelay: `${-i * 0.7}s` }} /></g>;
const Luna = ({ x, y, w = 36, color = C.amarillo }) => <path d={LUNA} fill={color} transform={en(x, y, w / 36)} />;

// La escena se dibuja en las medidas del diseño (390 de ancho, desde `y0` y con `alto`) y se encoge para caber.
// `corto`: { y0, alto } en pantallas bajitas se acerca a lo importante para que se lea.
// `piso`: { y, color } para que el suelo llegue a las orillas en pantallas anchas
const W = 390;
const esBajita = () => typeof window !== "undefined" && window.innerHeight <= 740;
export function Lienzo({ piso, corto, minimo = "min(250px, 28vh)", children, ...medidas }) {
  const { y0 = 156, alto = 452 } = (corto && esBajita() ? corto : medidas);
  const caja = useRef(null);
  const [s, setS] = useState(0.8);
  useEffect(() => {
    const medir = () => { const r = caja.current; if (r?.clientHeight) setS(Math.min(r.clientWidth / W, r.clientHeight / alto, 1.15)); };
    medir();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current);
    return () => ro.disconnect();
  }, [alto]);
  return (
    <div ref={caja} style={{ position: "relative", flex: 1, minHeight: minimo, overflow: "hidden" }}>
      {piso && <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: (y0 + alto - piso.y) * s, boxSizing: "border-box", background: piso.color, borderTop: `2.2px solid ${C.linea}` }} />}
      <div style={{ position: "absolute", left: "50%", bottom: 0, width: W, height: alto, marginLeft: -W / 2, transform: `scale(${s})`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 0, top: -y0, width: W, height: y0 + alto }}>{children}</div>
      </div>
    </div>
  );
}
export const Capa = ({ children }) => (
  <svg viewBox="0 0 390 608" width="390" height="608" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>{children}</svg>
);
export const Imagen = ({ src, x, y, w }) => <img src={src} alt="" style={{ position: "absolute", left: x, top: y, width: w, pointerEvents: "none" }} />;

// Fuego dibujado a 44 × 56. `prendido` solo cambia el tamaño: es igual para cualquier respuesta
export const Fuego = ({ x, y, w = 44, prendido = true }) => (
  <g transform={en(x, y, w / 44)}><g className="mc-llama"><g style={{ transform: prendido ? "none" : "scale(.42)", transformOrigin: "22px 56px", transition: "transform .5s cubic-bezier(.3,1.5,.5,1)" }}>
    <path d="M22 0C26 12 44 20 44 38C44 50 34 56 22 56C10 56 0 50 0 38C0 28 6 24 8 14C12 18 14 20 15 24C20 18 22 10 22 0Z" fill="#F58A5C" />
    <path d="M12 0C14 8 24 13 24 23C24 30 19 34 12 34C5 34 0 30 0 23C0 14 9 10 12 0Z" transform="translate(10 22)" fill={C.amarillo} />
  </g></g></g>
);

// ── La sala ──
export const PISO = { y: 520, color: "#E3B98C" };
export const Sala = ({ fiesta }) => (
  <Capa>
    <rect x="143" y="168" width="104" height="104" rx="20" fill={MADERA} {...linea} /><rect x="152" y="177" width="86" height="86" rx="13" fill="#6F5AA8" {...linea} />
    <Luna x={182} y={192} />{[[170, 196], [226, 242], [174, 244], [226, 194]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="#fff" />)}
    <path d="M10 0H62L72 44H0Z" transform="translate(28 166)" fill={C.papel} {...linea} />
    <rect x="18" y="220" width="92" height="320" fill={C.papel} {...linea} /><rect x="8" y="206" width="112" height="18" rx="7" fill={MADERA} {...linea} />
    <path d="M0 86V34C0 12 14 0 34 0C54 0 68 12 68 34V86Z" transform="translate(30 238)" fill="#6D5560" {...linea} />
    <Fuego x={42} y={256} /><rect x="36" y="308" width="56" height="12" rx="6" fill={MADERA} {...linea} />
    <rect x="337" y="246" width="8" height="290" rx="2" fill={MADERA} {...linea} />
    <path d="M16 0H52L68 54C60 60 52 58 46 54C40 60 30 60 23 54C16 60 6 60 0 54Z" transform="translate(306 192)" fill={C.amarillo} {...linea} />
    {fiesta && [[126, 176, C.fuerte], [272, 204, C.azul], [284, 262, C.fuerte], [240, 288, "#fff"], [2, 176, C.lila]].map(([x, y, c], i) => <Estrella key={x} x={x} y={y} t={16} color={c} i={i} />)}
    {fiesta && [[263, 173, C.amarillo], [131, 235, C.verde], [135, 289, "#fff"], [367, 173, C.verde]].map(([x, y, c]) => <circle key={x} cx={x} cy={y} r="5" fill={c} />)}
  </Capa>
);
export const Sillon = () => (
  <Capa>
    <rect x="48" y="582" width="22" height="18" rx="4" fill={MADERA} {...linea} /><rect x="320" y="582" width="22" height="18" rx="4" fill={MADERA} {...linea} />
    <path d="M0 200V60C0 20 22 0 62 0H130C146 0 154 6 157 14C160 6 168 0 184 0H252C292 0 314 20 314 60V200Z" transform="translate(38 340)" fill={MORADO} {...linea} />
    <path d="M0 0H342V60C342 72 336 78 324 78H18C6 78 0 72 0 60Z" transform="translate(24 510)" fill={MORADO} {...linea} />
    <path d="M0 34C0 12 12 0 29 0C46 0 58 12 58 34V158C58 166 54 170 46 170H20C12 170 8 166 8 158V62C3 54 0 46 0 34Z" transform="translate(8 412)" fill={C.lila} {...linea} />
    <path d="M58 34C58 12 46 0 29 0C12 0 0 12 0 34V158C0 166 4 170 12 170H38C46 170 50 166 50 158V62C55 54 58 46 58 34Z" transform="translate(324 412)" fill={C.lila} {...linea} />
  </Capa>
);
export const Asiento = () => <Capa><path d="M14 0H244C253 0 258 6 258 14V56H0V14C0 6 5 0 14 0Z" transform="translate(66 462)" fill={C.lila} {...linea} /></Capa>;

// ── La cobija ──
const Parche = ({ x, y, w, h, color, hilo = "#fff", m = 6 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={color} {...linea} style={{ transition: "fill .3s" }} />
    <rect x={x + m} y={y + m} width={w - 2 * m} height={h - 2 * m} fill="none" stroke={hilo} strokeWidth="2" strokeDasharray="7 5" />
  </g>
);
export const Aguja = ({ x, y }) => (
  <Capa><g transform={en(x, y)}><g className="mc-aguja">
    <path d="M46 0C78 2 92 16 75 28L72 25C85 16 74 6 46 4Z" fill={C.fuerte} /><path d="M76 29C80 23 76 18 70 21L24 64Z" fill="#DFE3EA" stroke={C.linea} strokeWidth="1.8" strokeLinejoin="round" />
  </g></g></Capa>
);
// `parches`: [{ id, label, corto }]. Con `onQuitar` cada parche es un botón que lo descose
export function Cobija({ y, h, x = 39, w = 104, parches = [], enBlanco, onQuitar, letra = 12.5 }) {
  const lugar = k => [x + (k % 3) * w, y + Math.floor(k / 3) * h];
  const texto = { position: "absolute", width: w, height: h, padding: "0 9px", boxSizing: "border-box", display: "grid", placeItems: "center", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: letra, lineHeight: 1.2, textAlign: "center", whiteSpace: "pre-line" };
  const vacio = LUGARES[parches.length];
  return (
    <>
      <Capa>
        <g fill={C.papel} stroke={C.linea} strokeWidth="1.4">{Array.from({ length: Math.floor((w * 3) / 12) }, (_, i) => <rect key={i} x={x + i * 12 + 3} y={y + 2 * h} width="6" height="13" />)}</g>
        {[0, 1, 2, 3, 4, 5].map(k => {
          const p = parches[LUGARES.indexOf(k)], [px, py] = lugar(k), centro = !enBlanco && k === LUGAR_CORAZON;
          const color = centro ? C.fuerte : p ? COLOR[p.id] : C.papel;
          return <Parche key={k} x={px} y={py} w={w} h={h} color={color} hilo={centro || (p && p.id !== "poco_contacto") ? "#fff" : C.lila} />;
        })}
        {!enBlanco && <CorazonG x={x + w * 1.5 - h * 0.25} y={y + h * 1.5 - h * 0.22} w={h * 0.5} color="#fff" />}
        {onQuitar && vacio !== undefined && <path d="M-7 0H7M0 -7V7" transform={en(lugar(vacio)[0] + w / 2, lugar(vacio)[1] + h / 2)} stroke={MORADO} strokeWidth="4" />}
      </Capa>
      {parches.map((p, i) => {
        const [left, top] = lugar(LUGARES[i]);
        return onQuitar
          ? <button key={p.id} type="button" className="mc-parche" aria-label={`Descoser: ${p.label}`} onClick={() => onQuitar(p.id)} style={{ ...texto, left, top, border: "none", background: "transparent", cursor: "pointer" }}>{p.corto || p.label}</button>
          : <span key={p.id} style={{ ...texto, left, top }}>{p.corto || p.label}</span>;
      })}
    </>
  );
}

// ── Una o dos cobijas ── (150 × 170)
export const Tapados = ({ juntos }) => (
  <svg className="mc-tapados" viewBox="-3 0 156 168" aria-hidden="true" style={{ display: "block", width: "100%", flex: 1, minHeight: 0 }}>
    <image href={PANDA.a} x={juntos ? 2 : -4} y="0" width="73" height="117" /><image href={PANDA.b} x={juntos ? 75 : 81} y="0" width="73" height="117" />
    {juntos
      ? [[C.rosa, 0, 0], [C.amarillo, 1, 0], [C.azul, 0, 1], [C.verde, 1, 1]].map(([c, i, j]) => <Parche key={c} x={5 + i * 70} y={80 + j * 42} w={70} h={42} color={c} m={5} />)
      : [[C.lila, 0], [C.verde, 86]].map(([c, x]) => <Parche key={c} x={x} y={80} w={64} h={84} color={c} m={5} />)}
  </svg>
);
const SUELO = <path d="M-46 14H46" stroke={C.linea} strokeWidth="2.2" />;
// Dibujo de cada momento, centrado en 0,0 (cabe en 96 × 48)
const MOMENTO = {
  casa: <><path d="M0 -20L26 0H19V20H-19V0H-26Z" fill="#fff" {...linea} /><CorazonG x={-8} y={0} w={16} /></>,
  arbol: <>{SUELO}<rect x="-4" y="0" width="8" height="14" fill={MADERA} {...linea} /><circle cx="0" cy="-7" r="14" fill={C.verde} {...linea} /><path d="M20 6H42M23 6V14M39 6V14" stroke={C.linea} strokeWidth="3" /></>,
  sol: <><path d="M-18 14A18 18 0 0 1 18 14Z" fill="#FFB545" {...linea} />{SUELO}</>,
  nube: <path d="M-22 16C-38 16 -38 -2 -24 -4C-22 -20 0 -24 8 -11C20 -18 34 -6 26 3C36 6 32 16 24 16Z" fill="#fff" {...linea} />,
  tele: <><rect x="-29" y="-20" width="58" height="36" rx="6" fill={C.tinta} {...linea} /><rect x="-24" y="-15" width="48" height="26" rx="3" fill={C.azul} /><path d="M-5 -9L8 -2L-5 5Z" fill="#fff" /><path d="M-12 20H12" stroke={C.linea} strokeWidth="3" /></>,
  rayo: <path d="M6 -22L-16 4H-2L-8 22L16 -5H2Z" fill="#FFB545" {...linea} />,
  gotas: [[-22, 0], [0, -6], [22, 0]].map(([x, y]) => <path key={x} d="M0 -14C8 -4 10 2 10 6A10 10 0 0 1 -10 6C-10 2 -8 -4 0 -14Z" transform={en(x, y, 0.9)} fill={C.azul} {...linea} />),
  luna: <g transform="translate(-18 -20)"><path d={LUNA} fill="#fff" {...linea} /></g>,
};
export const DibujoMomento = ({ id, ancho = 96 }) => <svg viewBox="-48 -25 96 50" width={ancho} aria-hidden="true" style={{ display: "block" }}>{MOMENTO[id]}</svg>;

// ── La chimenea de noche ──
export const PISO_NOCHE = { y: 520, color: "#8A6A8F" };
export const Chimenea = ({ prendida }) => (
  <>
    <Capa>
      {[[34, 186, 16, C.amarillo], [340, 180, 16, C.amarillo], [26, 290, 12], [352, 280, 12], [56, 236, 12], [326, 232, 12]].map(([x, y, t, c], i) => <Estrella key={x} x={x} y={y} t={t} color={c} i={i} />)}
      <rect x="88" y="262" width="214" height="300" fill={C.papel} {...linea} />
      <g fill="#F0DFC8">{[96, 262].flatMap(x => [290, 340, 390].map(y => <rect key={`${x}${y}`} x={x} y={y} width="30" height="18" rx="6" />))}</g>
      <rect x="92" y="214" width="18" height="27" rx="5" fill={C.azul} {...linea} /><rect x="280" y="206" width="18" height="35" rx="5" fill={C.amarillo} {...linea} />
      <rect x="68" y="240" width="254" height="28" rx="9" fill={MADERA} {...linea} /><CorazonG x={184} y={216} w={24} />
      <path d="M0 240V70C0 24 28 0 69 0C110 0 138 24 138 70V240Z" transform="translate(126 302)" fill="#6D5560" {...linea} />
      <circle cx="195" cy="455" r="65" fill={C.durazno} opacity={prendida ? 0.35 : 0.1} style={{ transition: "opacity .5s" }} />
      <Fuego x={148} y={392} w={94} prendido={prendida} />
      <rect x="150" y="514" width="92" height="18" rx="9" fill="#A97A54" {...linea} /><rect x="138" y="498" width="114" height="18" rx="9" fill={MADERA} {...linea} />
      <rect x="76" y="540" width="238" height="24" rx="7" fill="#D9C3AD" {...linea} />
    </Capa>
    <Imagen src={PANDA.a} x={16} y={424} w={94} />
  </>
);

// ── Los gestos ──
const GESTO = {
  preguntar_abrazo: [C.rosa, <CorazonG key="c" x={10} y={11} w={14} color="#fff" />],
  mano_caminar: [C.amarillo, <g key="c"><CorazonG x={6} y={9} w={13} color="#6F5AA8" /><CorazonG x={16} y={15} w={13} /></g>],
  respetar_espacio: ["#8F7BCB", <Luna key="c" x={11} y={10} w={13} />],
};
export const IconoGesto = ({ id }) => (
  <svg viewBox="-1 -1 36 36" width="36" height="36" aria-hidden="true" style={{ flexShrink: 0 }}><Parche x={0} y={0} w={34} h={34} color={GESTO[id][0]} m={4} />{GESTO[id][1]}</svg>
);
export const Tapete = ({ x, y, w, h }) => <Capa><ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill={C.durazno} {...linea} /></Capa>;
