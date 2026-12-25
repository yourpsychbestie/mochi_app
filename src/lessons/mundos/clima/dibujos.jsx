// Dibujos del clima (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla12-01.png a -17.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
// Se dibujan en las medidas del diseño (390 de ancho); el pasto y el cielo siguen de largo para pantallas anchas.
import React from "react";
import { C, Capa, CIELO, Lienzo, linea, Pasto, Prado, SOL } from "../estanque/dibujos";

export { C, Capa, CIELO, Lienzo, linea, Pasto, Prado, SOL };
export const TORMENTA = "#C9C0E2", GRIS = "#A79FCB", OSCURA = "#8D84B6", AGUA = "#9FD0F0", NOTA = "#E3D7FA";
// Pandas oficiales de Canva, sin fondo: [archivo, ancho / alto]
const PANDAS = {
  celebrando: ["clima/celebrando", 875 / 683], juntos: ["clima/juntos", 898 / 617], orden: ["clima/orden", 820 / 662], portada: ["clima/portada", 878 / 500],
  quiz: ["clima/quiz", 757 / 660], sentir: ["clima/sentir", 868 / 680], stop: ["clima/stop", 857 / 695], tipp: ["clima/tipp", 885 / 571], validar: ["clima/validar", 891 / 663],
  medita: ["estanque/panda-medita", 154 / 149], corazon: ["cobija/pandas-corazon", 173 / 139],
};
export const rutaPanda = id => `/lessons/${PANDAS[id][0]}.webp`;
// `piso`: dónde apoya
export const Panda = ({ id, x, piso, w, className }) => <img className={className} src={rutaPanda(id)} alt="" style={{ position: "absolute", left: x, top: piso - w / PANDAS[id][1], width: w, pointerEvents: "none" }} />;

const NUBE = "M16 34C6 34 0 28 0 21C0 14 7 9 14 11C18 3 30 -2 40 4C50 -1 62 4 64 13C74 11 84 16 84 24C84 30 78 34 70 34Z";
const CHARCO = "M60 8C110 -6 190 0 232 22C270 42 268 84 228 104C180 128 90 126 44 110C4 96 -8 60 12 36C24 20 40 12 60 8Z";
const FLOR = "M5.88 5.09A2.9 2.9 0 1 1 10.12 5.09A2.9 2.9 0 1 1 11.42 9.11A2.9 2.9 0 1 1 8 11.6A2.9 2.9 0 1 1 4.58 9.11A2.9 2.9 0 1 1 5.88 5.09Z";
const CORAZON = "M10 18C2 12 0 8 0 5C0 -1 8 -2 10 4C12 -2 20 -1 20 5C20 8 18 12 10 18Z";
const fija = { vectorEffect: "non-scaling-stroke" };

export const Nube = ({ x, y, w = 84, h = w * 34 / 84, color = "#fff" }) => <path d={NUBE} transform={`translate(${x} ${y}) scale(${w / 84} ${h / 34})`} fill={color} {...linea} {...fija} />;
const Gota = ({ x, y, w = 9, i = 0 }) => <g className="mk-gota" style={{ animationDelay: `${-i * 0.45}s` }}><path d="M6 0C9 6 12 9 12 13C12 17 9 19 6 19C3 19 0 17 0 13C0 9 3 6 6 0Z" transform={`translate(${x} ${y}) scale(${w / 12})`} fill={AGUA} {...linea} strokeWidth="1.6" {...fija} /></g>;
export const Gotas = ({ en, w }) => en.map(([x, y], i) => <Gota key={`${x}_${y}`} x={x} y={y} w={w} i={i} />);
export const Rayo = ({ x, y, w = 22 }) => <path className="mk-rayo" d="M12 0L0 18H8L4 34L20 13H11L17 0Z" transform={`translate(${x} ${y}) scale(${w / 20})`} fill={C.amarillo} {...linea} {...fija} />;
export const Tormenta = ({ x, y, w }) => (
  <g><Rayo x={x + w * 0.42} y={y + w * 0.38} w={w * 0.17} /><Nube x={x} y={y} w={w} h={w * 0.44} color={OSCURA} />
    <Gotas en={[[0.12, 0.52], [0.26, 0.64], [0.7, 0.52], [0.84, 0.64]].map(([a, b]) => [x + w * a, y + w * b])} /></g>
);
export const Sol = ({ x, y, d = 54, r = 15 }) => (
  <g transform={`translate(${x + d / 2} ${y + d / 2})`}>
    <g className="mk-sol" stroke="#F2B84B" strokeWidth={d > 40 ? 4 : 2.6}>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${-d / 2 - r * 0.35}V${-d / 2 - r}`} transform={`rotate(${i * 45})`} />)}</g>
    <circle r={d / 2} fill={C.amarillo} {...linea} />
  </g>
);
export const Arcoiris = ({ y = 320, r = 150, cielo = SOL }) => <g>{[C.rosa, C.amarillo, C.azul, cielo].map((c, i) => <circle key={i} cx="195" cy={y} r={r - i * 15} fill={c} {...linea} strokeWidth={i % 3 ? 0 : 2.2} />)}</g>;
export const Charco = ({ x, y, w = 80 }) => <path d={CHARCO} transform={`translate(${x} ${y}) scale(${w / 262} ${w * 0.36 / 124})`} fill={AGUA} {...linea} {...fija} />;
export const Flores = ({ en }) => en.map(([x, y, color]) => <g key={`${x}_${y}`} transform={`translate(${x} ${y})`}><path d="M8 12V28" stroke="#6F9C4C" strokeWidth="2.4" /><path d={FLOR} fill={color} {...linea} strokeWidth="1.4" /></g>);
export const Veleta = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M0 22V112" stroke={C.linea} strokeWidth="4.5" />
    <path className="mk-veleta" d="M-25 38L-13 44H11V38L27 47L11 56V50H-13L-25 56L-20 47Z" fill={C.rosa} {...linea} /><path d={CORAZON} transform="translate(-10 0)" fill={C.fuerte} {...linea} /></g>
);
// Cielo a medias: tormenta de un lado y despejado del otro (portada y respiración)
export const cieloMitad = (alto = "100%", abajo = CIELO) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 560" preserveAspectRatio="none"><path d="M0 0H172C194 70 148 120 180 190C196 250 164 320 194 390C214 450 194 520 204 560H0Z" fill="#BCB4D9"/></svg>`)}") 0 0 / 38% ${alto} no-repeat, ${abajo}`;

// Los cinco climas de la calma, de tormenta (1) a cielo despejado (5)
export const FONDO_CLIMA = [TORMENTA, "#DCD6EC", CIELO, "#E2F0F9", SOL];
const CLIMAS = [
  <><Rayo x={22} y={24} w={13} /><Nube x={3} y={4} w={54} h={25} color={OSCURA} /><Gotas w={6} en={[[11, 34], [43, 34]]} /></>,
  <><Nube x={3} y={6} w={54} h={25} color={GRIS} /><Gotas w={6} en={[[12, 36], [27, 36], [42, 36]]} /></>,
  <Nube x={3} y={14} w={54} h={25} />,
  <><Sol x={25} y={9} d={24} r={8} /><Nube x={4} y={24} w={42} h={20} /></>,
  <Sol x={15} y={11} d={30} r={10} />,
];
export const IconoClima = ({ nivel, size = 56 }) => <svg viewBox="0 0 60 52" width={size} aria-hidden="true" style={{ display: "block", overflow: "visible" }}>{CLIMAS[nivel - 1]}</svg>;
