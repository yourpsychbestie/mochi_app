// Dibujos de la cocina (aprobados el 21 dic 2026: prototipos/semillas/muestra-piezas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
import React from "react";
import { lineasHojita } from "../../../logic/mundos";

export const C = {
  pared: "#F8ECC6", zocalo: "#F5EEE0", junta: "#CFC6B0", madera: "#E5B878", madera2: "#C9985A", mueble: "#9DBB93",
  linea: "#3E3C3E", papel: "#FFFAF0", tinta: "#3F2F5A", tinta2: "#6B5A87", rosa: "#E8608C", rosaTexto: "#B8406A", verdeTexto: "#2C4427",
};
export const TAZAS = {
  azul: ["#BCDCF0", "#9CC7E2"], lila: ["#D5C7E8", "#BFACD9"], crema: ["#FBE9A6", "#EFD57E"], coral: ["#F7B9A4", "#EA9C84"],
  verde: ["#B5CFAE", "#99B991"], rosa: ["#F9CDD6", "#F2B3C1"], naranja: ["#F9CF9C", "#EDB87C"], agua: ["#B4E0D9", "#93CBC2"], papel: ["#FFFAF0", "#EFE4CF"],
};
export const ORDEN_TAZAS = ["azul", "lila", "crema", "coral", "verde", "rosa", "naranja", "agua"];

const trazo = { stroke: C.linea, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" };
const Svg = ({ w, h, ancho, children }) => (
  <svg viewBox={`0 0 ${w} ${h}`} width={ancho} aria-hidden="true" style={{ display: "block", overflow: "visible", flexShrink: 0 }}>{children}</svg>
);

export function Taza({ color = "lila", llena = false, ancho = 62 }) {
  const [a, b] = TAZAS[color];
  return (
    <Svg w={78} h={70} ancho={ancho}>
      <path d="M56 22h5c14 0 14 25 0 25h-5" fill="none" stroke={C.linea} strokeWidth="10.6" />
      <path d="M55 22h6c14 0 14 25 0 25h-6" fill="none" stroke={a} strokeWidth="5" />
      <path d="M4 9C4 1 58 1 58 9V50C58 60 50 65 42 65H20C12 65 4 60 4 50Z" fill={a} stroke={C.linea} strokeWidth="2.6" />
      <ellipse cx="31" cy="10" rx="24" ry="4.6" fill={llena ? "#A8704C" : b} />
      {llena && (
        <g className="mc-vapor" fill="none" stroke="#B08A6C" strokeWidth="4" strokeLinecap="round"><path d="M22 -6c-5-6 5-9 0-16" /><path d="M39 -6c-5-6 5-9 0-16" /></g>
      )}
    </Svg>
  );
}

export function Frasco({ color = "rosa", etiqueta = false, ancho = 60 }) {
  const [a, b] = TAZAS[color];
  return (
    <Svg w={84} h={112} ancho={ancho}>
      <path d="M16 24C6 30 4 38 4 48V92C4 103 10 108 20 108H64C74 108 80 103 80 92V48C80 38 78 30 68 24Z" fill="#EEF7FB" {...trazo} />
      <path d="M7 52C20 47 30 56 42 52C54 48 66 55 77 51V91C77 101 72 105 64 105H20C12 105 7 101 7 91Z" fill={a} />
      {!etiqueta && [[26, 66], [44, 70], [62, 64], [34, 84], [54, 88], [68, 80], [22, 94]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6.5" fill={b} />)}
      <path d="M14 42V78" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />
      <rect x="11" y="5" width="62" height="19" rx="7" fill={C.madera} {...trazo} />
      {etiqueta && <><rect x="20" y="54" width="44" height="32" rx="6" fill={C.papel} {...trazo} /><path d="M29 65H55M29 75H47" stroke={C.rosa} strokeWidth="4" strokeLinecap="round" /></>}
    </Svg>
  );
}

export const Camara = ({ ancho = 84 }) => (
  <Svg w={124} h={98} ancho={ancho}>
    <path d="M86 48L114 32C117 31 119 32 119 35V79C119 82 117 83 114 82L86 66Z" fill="#BFACD9" {...trazo} />
    <circle cx="32" cy="20" r="15" fill="#D5C7E8" {...trazo} /><circle cx="66" cy="18" r="17" fill="#D5C7E8" {...trazo} />
    <circle cx="32" cy="20" r="4.5" fill={C.linea} /><circle cx="66" cy="18" r="4.5" fill={C.linea} />
    <rect x="6" y="34" width="82" height="58" rx="14" fill="#D5C7E8" {...trazo} />
    <circle cx="42" cy="63" r="17" fill={C.papel} {...trazo} /><circle cx="42" cy="63" r="8.5" fill="#9FD0F0" {...trazo} /><circle cx="74" cy="48" r="5" fill={C.rosa} />
  </Svg>
);

export const Receta = ({ completa = true, ancho = 66 }) => (
  <Svg w={100} h={110} ancho={ancho}>
    <rect x="6" y="10" width="88" height="94" rx="11" fill={C.papel} {...trazo} />
    <path d="M17 11.5H83C89 11.5 92.5 15 92.5 21V31H7.5V21C7.5 15 11 11.5 17 11.5Z" fill="#B5CFAE" /><path d="M6 32H94" {...trazo} />
    <path d="M30 21H70" stroke={C.papel} strokeWidth="5" strokeLinecap="round" />
    {[[48, 78], [66, 70], [84, 76]].map(([y, x]) => (
      <g key={y}><circle cx="24" cy={y} r="4.5" fill={completa ? "#7CB274" : "#CDBFA6"} />
        <path d={`M36 ${y}H${x}`} stroke="#8A7A9E" strokeWidth="5" strokeLinecap="round" strokeDasharray={completa ? undefined : "1 9"} /></g>
    ))}
  </Svg>
);

const Palomita = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}><path d="M4 13l5 5L20 6" stroke="#4F8A5B" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// Una olla colgada de su correa, como las de la casita
export function Ollita({ color = "coral", elegida = false }) {
  const [a, b] = TAZAS[color];
  return (
    <Svg w={90} h={104} ancho={88}>
      <path d="M39 6H51V50H39Z" fill={C.madera2} {...trazo} /><circle cx="45" cy="9" r="5" fill={C.papel} {...trazo} />
      <circle cx="45" cy="68" r="32" fill={a} {...trazo} /><circle cx="45" cy="68" r="22" fill={b} />
      {elegida && <path d="M33 69l8 8 16-18" fill="none" stroke={C.tinta} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />}
    </Svg>
  );
}

export const Iman = () => <Svg w={26} h={26} ancho={22}><path d="M13 24C2 16 0 10 4 5C8 1 12 3 13 7C14 3 18 1 22 5C26 10 24 16 13 24Z" fill={C.rosa} {...trazo} /></Svg>;

export const DosTazas = ({ ancho = 58 }) => <div style={{ display: "flex", gap: 10 }}><Taza color="coral" llena ancho={ancho} /><Taza color="lila" llena ancho={ancho} /></div>;

// Los dibujos que la config pide por nombre (`dibujo`)
export const DIBUJOS = {
  tazas: <DosTazas ancho={64} />, camara: <Camara />, taza: <Taza color="coral" llena ancho={72} />, frasco: <Frasco color="rosa" ancho={54} />, receta: <Receta ancho={62} />,
  etiqueta: <Frasco color="azul" etiqueta ancho={50} />, recetaHuecos: <Receta completa={false} ancho={62} />, tazaMia: <Taza color="rosa" ancho={66} />, tazaOtro: <Taza color="azul" ancho={66} />,
};

// Color fijo de cada opción, por su lugar en la lista; "Otro" es de papel
export const colorDe = (p, id) => {
  const i = p.opciones.findIndex(o => o.id === id);
  return i < 0 ? null : p.opciones[i].abreCampo ? "papel" : ORDEN_TAZAS[i % ORDEN_TAZAS.length];
};
// Lo elegido baja de la repisa a la barra
export const Servida = ({ id, children }) => <div key={id} className="mc-quieto" style={{ animation: "mcBaja 340ms ease-out" }}>{children}</div>;

export const Linea = ({ l, grande = false }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 7, borderTop: "2px dotted #CDBFA6", padding: grande ? "7px 0" : "4px 0", fontSize: grande ? 15 : undefined, fontWeight: 800, lineHeight: 1.25,
    color: l.estado === "actual" ? C.rosaTexto : l.estado === "listo" ? C.tinta : C.tinta2 }}>
    {l.estado === "listo" ? <Palomita /> : (
      <span aria-hidden="true" style={{ width: 15, height: 15, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%",
        border: `2.5px solid ${l.estado === "actual" ? C.rosa : "#CDBFA6"}`, background: l.estado === "actual" ? C.rosa : "transparent" }} />
    )}
    <span style={{ minWidth: 0, overflowWrap: "anywhere", overflow: "hidden", display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2 }}>{l.texto}</span>
  </div>
);

// "Mi mensaje": lo que ya lleva armado. El lector de pantalla oye cada línea cuando cambia.
export function Hojita({ partes, actual }) {
  return (
    <div className="mc-hojita" style={{ boxSizing: "border-box", background: C.papel, border: `2.5px solid ${C.linea}`, borderRadius: 12, padding: "7px 11px 5px", transform: "rotate(-2deg)", color: C.tinta }}>
      <div style={{ fontFamily: "'Baloo 2', 'Nunito', sans-serif", fontWeight: 800, fontSize: 15, lineHeight: 1.2 }}>Mi mensaje</div>
      <div aria-live="polite">
        {lineasHojita(partes, actual).map(l => <Linea key={l.id} l={l} />)}
      </div>
    </div>
  );
}
