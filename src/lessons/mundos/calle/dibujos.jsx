// Dibujos de la calle de las ventanitas (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla14-01.png a -17.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
// Se dibujan en las medidas del diseño (390 de ancho); lo que toca las orillas sigue de largo para pantallas anchas.
import React from "react";
import { T } from "../../ui";
import { C } from "../jacaranda/dibujos";
import { Capa, Lienzo } from "../cobija/dibujos";
import { linea } from "../estanque/dibujos";

export { C, Capa, Lienzo, linea };
export const TARDE = "#FFE6D6", NOTA = "#E3D7FA", LUZ = "#FFF0B8";
const TEJA = "#EE9A7C", ROSA = "#F5A8BD", AMARILLA = "#FBDC92", AZUL = "#A9D3EE", PIEDRA = "#D3C9E8";
const BASE = { [AMARILLA]: "#F7B9A4", [AZUL]: "#8FC0E0", [ROSA]: "#EC8FA9" };
const CORAZON = "M10 18C2 12 0 8 0 5C0 -1 8 -2 10 4C12 -2 20 -1 20 5C20 8 18 12 10 18Z";
const FLOR = "M5.88 5.09A2.9 2.9 0 1 1 10.12 5.09A2.9 2.9 0 1 1 11.42 9.11A2.9 2.9 0 1 1 8 11.6A2.9 2.9 0 1 1 4.58 9.11A2.9 2.9 0 1 1 5.88 5.09Z";
const fija = { vectorEffect: "non-scaling-stroke" };
// Pandas oficiales de Canva, sin fondo: [archivo, ancho / alto]
const PANDAS = { bustoA: ["calle/busto-a", 352 / 337], bustoB: ["calle/busto-b", 352 / 337], a: ["jacaranda/panda-a", 344 / 549], b: ["jacaranda/panda-b", 344 / 549] };
const ruta = id => ({ abrazo: "/onboarding/bienvenida.webp", te: "/onboarding/privado.webp" }[id] || `/lessons/${PANDAS[id][0]}.webp`);
// `h`: alto; los pies quedan en `piso`
export const Panda = ({ id, x, piso = 492, h = 178 }) => <image className="ma-respira" href={ruta(id)} x={x} y={piso - h} height={h} width={h * PANDAS[id][1]} />;
export const Juntos = ({ id, x, y, w, h }) => <image className="ma-respira" href={ruta(id)} x={x} y={y} width={w} height={h} />;
export const Corazon = ({ x, y, w = 20, color = C.fuerte, borde = true }) => <path d={CORAZON} transform={`translate(${x} ${y}) scale(${w / 20})`} fill={color} {...(borde ? { ...linea, ...fija } : {})} />;
const Florecita = ({ x, y, color, w = 16 }) => <path d={FLOR} transform={`translate(${x} ${y}) scale(${w / 16})`} fill={color} {...linea} strokeWidth="1.4" {...fija} />;

// ── Casas ──
const Teja = ({ x, y, w }) => {
  const n = Math.round(w / 20), paso = w / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => <path key={i} d="M0 0H20V10C20 24 0 24 0 10Z" transform={`translate(${x + i * paso} ${y + 4}) scale(${paso / 20} 1)`} fill={TEJA} {...linea} {...fija} />)}
      <rect x={x - 3} y={y - 5} width={w + 6} height="12" rx="4" fill="#D97F63" {...linea} />
    </g>
  );
};
// Las casas de las orillas siguen de largo hacia su lado
export function Casa({ x, top, w, color = AMARILLA }) {
  const x0 = x < 0 ? -402 : x, x1 = x + w > 390 ? 802 : x + w, ancho = x1 - x0;
  return <g><rect x={x0} y={top} width={ancho} height={494 - top} fill={color} {...linea} /><rect x={x0} y="460" width={ancho} height="34" fill={BASE[color]} {...linea} /><Teja x={x0 - 8} y={top - 10} w={ancho + 16} /></g>;
}
export const Piso = () => (
  <g><rect x="-406" y="488" width="1202" height="60" fill="#E9D8C6" {...linea} />
    <path d={[-340, -250, -120, 24, 118, 250, 352, 460, 600].map((x, i) => `M${x} ${497 + (i % 2) * 5}h20`).join("")} stroke="#B9A38E" strokeWidth="2.2" strokeLinecap="round" /></g>
);
export const Maceta = ({ x, y = 470, color = AZUL }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M17 2V-14M17 2C14 -4 10 -8 6 -8M17 2C20 -4 24 -8 29 -7" stroke="#6F9C4C" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <Florecita x={-3} y={-17} color={ROSA} /><Florecita x={9} y={-24} color={C.amarillo} /><Florecita x={21} y={-16} color={C.fuerte} /><path d="M0 0H34L29 28H5Z" fill={color} {...linea} />
  </g>
);

// ── Ventanas ──
const Jardinera = ({ x, y, w }) => (
  <g>
    {Array.from({ length: Math.max(3, Math.round(w / 21)) }, (_, i, n = Math.max(3, Math.round(w / 21))) => <Florecita key={i} x={x + w * 0.1 + (w * 0.8 - 14) * i / (n - 1)} y={y - 11 + (i % 2) * 4} w={14} color={[C.fuerte, "#fff", ROSA, C.lila][i % 4]} />)}
    <path d="M0 0H122L114 26H8Z" transform={`translate(${x} ${y}) scale(${w / 122} .8)`} fill={TEJA} {...linea} {...fija} /><Corazon x={x + w / 2 - 6} y={y + 6} w={12} color={C.papel} borde={false} />
  </g>
);
const rayas = (x0, x1, y, h, baja = 0) => [0.2, 0.4, 0.6, 0.8].map(k => `M${x0} ${y + h * k}L${x1} ${y + h * k + baja}`).join("");
// `ab`: qué tan abierta, de 0 a 1. Al cambiar, las hojas se mueven. `panda`: "a" o "b"; `flores`: con jardinera
export function Ventana({ x, y, w, h, color = C.lila, ab = 1, panda, corazon, flores, cortinas }) {
  const abierta = ab >= 1, s = w * 0.3, H = h + 20, hoja = Math.max(0.001, 1 - ab);
  const pw = Math.min(w * 0.94, (h - 6) * 1.045), ph = pw * 337 / 352, cl = `ma${x}_${y}_${w}`.replace(/\W/g, "_");
  const puerta = (lado, escala) => ({ transform: `scaleX(${escala})`, transformBox: "fill-box", transformOrigin: `${lado} 50%`, transition: "transform .55s cubic-bezier(.3,1.2,.5,1)" });
  const mini = w < 46;
  return (
    <g>
      <clipPath id={cl}><rect x={x} y={y} width={w} height={h} /></clipPath>
      {[["100%", x - 6 - s, `M0 8L${s} 0V${H}L0 ${H - 8}Z`, 1], ["0%", x + w + 6, `M0 0L${s} 8V${H - 8}L0 ${H}Z`, -1]].map(([lado, px, d, dir]) => (
        <g key={lado} style={{ ...puerta(lado, abierta ? 1 : 0.001), visibility: abierta ? "visible" : "hidden" }}><g transform={`translate(${px} ${y - 10})`}><path d={d} fill={color} {...linea} />{!mini && <path d={rayas(s * 0.25, s * 0.78, 6, H - 12, dir)} stroke={C.linea} strokeWidth="1.5" />}</g></g>
      ))}
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="5" fill={C.papel} {...linea} />
      <g clipPath={`url(#${cl})`}>
        <rect x={x} y={y} width={w} height={h} fill={LUZ} />
        {cortinas && [`translate(${x} ${y})`, `translate(${x + w} ${y}) scale(-1 1)`].map(t => <path key={t} d="M0 0H30C28 40 20 70 4 104H0Z" transform={`${t} scale(${w * 0.23 / 30} ${h * 0.75 / 104})`} fill={ROSA} {...linea} {...fija} />)}
        {corazon && <Corazon x={x + w / 2 - w * 0.16} y={y + h / 2 - w * 0.15} w={w * 0.32} />}
        {panda && <image href={ruta(panda === "a" ? "bustoA" : "bustoB")} x={x + (w - pw) / 2} y={y + h - ph} width={pw} height={ph} />}
        {["0%", "100%"].map((lado, i) => <g key={lado} style={puerta(lado, hoja)}><rect x={x + i * w / 2} y={y} width={w / 2} height={h} fill={color} {...linea} {...fija} />{!mini && <path d={rayas(x + i * w / 2 + w * 0.09, x + i * w / 2 + w * 0.41, y, h)} stroke={C.linea} strokeWidth="1.5" {...fija} />}</g>)}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" {...linea} />
      <rect x={x - 14 * Math.min(1, w / 60)} y={y + h} width={w + 28 * Math.min(1, w / 60)} height={mini ? 8 : 10} rx="3" fill={C.papel} {...linea} />
      {flores && <Jardinera x={x + w * 0.025} y={y + h + 4} w={w * 0.95} />}
    </g>
  );
}
// Ventanita para las tarjetas
export const Mini = ({ ab = 0, color = C.lila, size = 44, corazon = ab >= 0.8 }) => (
  <svg viewBox="0 0 60 62" width={size} aria-hidden="true" style={{ display: "block", flexShrink: 0, overflow: "visible" }}><Ventana x={16} y={10} w={28} h={36} color={color} ab={ab} corazon={corazon} /></svg>
);

// ── Papel picado y globos ──
const BANDERA = "M0 0H46V22L41 28L36 22L31 28L26 22L20 28L15 22L10 28L5 22L0 27Z";
export const Papel = ({ y = 198 }) => (
  <g>
    <path d={`M-394 ${y + 8}C-262 ${y + 12} -130 ${y + 8} -4 ${y - 2}C130 ${y + 11} 262 ${y + 11} 394 ${y - 2}C520 ${y + 8} 652 ${y + 12} 784 ${y + 8}`} fill="none" stroke={C.linea} strokeWidth="2.4" />
    {Array.from({ length: 21 }, (_, k) => k - 7).map(i => { const j = ((i % 7) + 7) % 7; return <g key={i} transform={`translate(${9 + 54 * i + (i < 0 ? -6 : i > 6 ? 6 : 0)} ${y + [0, 3, 7, 8, 7, 3, 0][j]})`}><path d={BANDERA} fill={[C.fuerte, C.amarillo, C.verde, AZUL, C.lila, C.durazno, C.fuerte][j]} {...linea} /><Corazon x={16} y={5} w={14} color={C.papel} borde={false} /></g>; })}
  </g>
);
// Globo de diálogo (HTML, en las medidas del Lienzo). `cola`: hacia dónde sale la punta
export const Globo = ({ x, y, w, cola = "abajo", colaEn = 60, arriba, children }) => (
  <div className="ma-sale" style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", padding: "8px 8px 10px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: "#fff", textAlign: "center" }}>
    {cola === "abajo"
      ? <svg viewBox="0 0 18 18" width="18" aria-hidden="true" style={{ position: "absolute", left: colaEn, bottom: -17 }}><path d="M0 0L9 16L18 0" fill="#fff" stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>
      : <svg viewBox="0 0 18 18" width="18" aria-hidden="true" style={{ position: "absolute", left: -17, top: colaEn }}><path d="M18 0L1 9L18 18" fill="#fff" stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>}
    {arriba && <span style={{ display: "block", color: C.tinta2, fontSize: 14, fontWeight: 700 }}>{arriba}</span>}
    <span style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.3, textWrap: "balance" }}>{children}</span>
  </div>
);

// ── Escenas ──
export const Lados = () => <><Casa x={-8} top={272} w={82} color={AZUL} /><Casa x={316} top={266} w={84} color={ROSA} /><Ventana x={8} y={318} w={44} h={62} color={C.amarillo} ab={0} /><Ventana x={337} y={314} w={44} h={62} color={C.verde} ab={0} /></>;
// Una casa al centro con una ventana. `ventana`: medidas y lo que se ve en ella
export const Una = ({ papel, ventana }) => <Capa>{papel && <Papel />}<Lados /><Casa x={70} top={250} w={250} /><Piso /><Ventana x={136} y={290} w={118} h={122} {...ventana} /><Maceta x={84} /><Maceta x={278} color={C.lila} /></Capa>;
export const Vecinas = ({ y = 198 }) => <Capa><Papel y={y} /><Casa x={-6} top={266} w={198} color={AZUL} /><Casa x={198} top={262} w={200} /><Piso /><Ventana x={46} y={306} w={96} h={102} panda="a" color={C.amarillo} cortinas flores /><Ventana x={250} y={306} w={96} h={102} panda="b" cortinas flores /><Maceta x={178} color={ROSA} /></Capa>;
export const Castillo = () => (
  <Capa>
    <Lados /><Piso />
    {[0, 1, 2, 3, 4].map(i => <rect key={i} x={73 + 46 * i} y="206" width="28" height="34" fill={PIEDRA} {...linea} />)}
    <rect x="65" y="232" width="228" height="260" fill={PIEDRA} {...linea} /><rect x="65" y="232" width="228" height="12" fill="#B9ABD8" {...linea} />
    {[[80, 264, 34], [160, 256, 28], [240, 270, 36], [84, 330, 27], [246, 350, 32], [78, 410, 35], [238, 424, 38], [100, 448, 28], [180, 452, 32]].map(([x, y, w]) => <rect key={`${x}${y}`} x={x} y={y} width={w} height="13" rx="3" fill="#C2B5DE" {...linea} strokeWidth="1.6" />)}
    <Ventana x={128} y={290} w={102} h={116} color="#A99BCB" ab={0} />
    <path d="M168 346V332C168 318 190 318 190 332V346" fill="none" stroke={C.linea} strokeWidth="9" /><path d="M168 346V332C168 318 190 318 190 332V346" fill="none" stroke="#D9D3E6" strokeWidth="4.5" />
    <rect x="158" y="342" width="42" height="34" rx="6" fill={C.amarillo} {...linea} /><Corazon x={171} y={351} w={16} />
    <Panda id="b" x={284} h={148} />
  </Capa>
);
export const Tres = ({ y = 198 }) => <Capa><Papel y={y} /><Casa x={-6} top={252} w={402} /><Piso /><Ventana x={37} y={306} w={68} h={86} panda="a" color={ROSA} cortinas flores /><Ventana x={161} y={306} w={68} h={86} ab={0.7} color={AZUL} corazon flores /><Ventana x={285} y={306} w={68} h={86} panda="b" color={C.verde} cortinas flores /><Maceta x={116} /><Maceta x={240} color={ROSA} /></Capa>;
// Alguien se asoma a su ventana y su pareja llega a escuchar
export const Visita = ({ adentro, afuera, color, children }) => <><Capa><Casa x={300} top={276} w={100} color={ROSA} /><Casa x={-6} top={254} w={230} color={color} /><Piso /><Ventana x={54} y={296} w={104} h={112} panda={adentro} cortinas flores /><Maceta x={184} /><Panda id={afuera} x={262} h={146} /></Capa>{children}</>;
export const Cinco = ({ y = 258, ventanas, top = 212, children }) => <Capa><Casa x={-6} top={top} w={402} /><Piso />{ventanas.map((v, i) => <Ventana key={i} x={27 + 75 * i} y={y} w={36} h={54} color={[ROSA, AZUL, C.amarillo, C.verde, C.lila][i]} {...v} />)}{children}<Maceta x={34} /><Maceta x={322} color={C.lila} /></Capa>;
export const Plaza = () => <Capa><Casa x={-6} top={240} w={150} color={AZUL} /><Casa x={250} top={240} w={150} color={ROSA} /><rect x="144" y="300" width="106" height="192" fill={AMARILLA} {...linea} /><Piso /><Ventana x={34} y={290} w={70} h={82} color={C.amarillo} flores /><Ventana x={296} y={290} w={66} h={82} color={C.verde} flores /><Juntos id="te" x={83} y={308} w={224} h={187} /></Capa>;
export const Ventanal = ({ ab = 1 }) => <Capa><Casa x={30} top={238} w={330} /><Piso /><Ventana x={96} y={286} w={198} h={122} ab={ab} cortinas /><image href={ruta("bustoA")} x="96" y="308" width="104" height="100" /><image href={ruta("bustoB")} x="190" y="308" width="104" height="100" /><rect x="82" y="408" width="226" height="10" rx="3" fill={C.papel} {...linea} /><Jardinera x={95} y={414} w={200} /><Maceta x={-2} color={ROSA} /><Maceta x={360} /></Capa>;
export const Fiesta = () => <Capa><Papel y={186} /><Casa x={-6} top={256} w={130} color={AZUL} /><Casa x={266} top={256} w={130} color={ROSA} /><Casa x={124} top={246} w={142} /><Piso /><Ventana x={28} y={302} w={58} h={82} color={C.amarillo} corazon flores /><Ventana x={304} y={302} w={58} h={82} color={C.verde} corazon flores /><Juntos id="abrazo" x={98} y={290} w={194} h={202} /></Capa>;

// ── En el Jardín: la casita de quien se abrió ──
const NUBE = "M16 34C6 34 0 28 0 21C0 14 7 9 14 11C18 3 30 -2 40 4C50 -1 62 4 64 13C74 11 84 16 84 24C84 30 78 34 70 34Z";
export const Casita = () => (
  <Capa>
    {[[20, 156], [290, 126]].map(([x, y]) => <path key={x} d={NUBE} transform={`translate(${x} ${y})`} fill="#fff" {...linea} />)}
    <path d="M-400 380C-200 340 -80 350 0 328C130 294 260 294 390 328C470 350 600 340 800 380V620H-400Z" fill={C.verde} {...linea} />
    <rect x="96" y="212" width="198" height="270" fill={AMARILLA} {...linea} /><rect x="96" y="452" width="198" height="30" fill={BASE[AMARILLA]} {...linea} /><Teja x={88} y={202} w={214} />
    <rect x="171" y="418" width="48" height="64" rx="5" fill={C.lila} {...linea} /><ellipse cx="209" cy="454" rx="2.6" ry="5" fill={C.amarillo} {...linea} strokeWidth="1.5" />
    <Ventana x={143} y={254} w={104} h={116} panda="b" cortinas flores /><Maceta x={106} y={454} /><Maceta x={250} y={454} color={ROSA} />
    {[[28, 400, ROSA], [60, 452, C.amarillo], [26, 476, C.lila], [332, 390, C.lila], [352, 456, ROSA], [318, 470, C.amarillo]].map(([x, y, c]) => <g key={`${x}${y}`}><path d={`M${x + 8} ${y + 10}v20`} stroke="#6F9C4C" strokeWidth="2.4" /><Florecita x={x} y={y} color={c} w={18} /></g>)}
  </Capa>
);
