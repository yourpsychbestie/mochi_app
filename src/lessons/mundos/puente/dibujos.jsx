// Dibujos del puente (diseño aprobado el 24 dic 2026: prototipos/semillas/semilla6-todas.png).
// Todos son adorno: el texto que los acompaña es lo que lee el lector de pantalla.
// Se dibujan en las medidas del diseño (390 de ancho); lo que toca las orillas sigue de largo para pantallas anchas.
import React from "react";
import { T } from "../../ui";
import { C } from "../jacaranda/dibujos";
import { Capa, Imagen, Lienzo } from "../cobija/dibujos";

export { C, Capa, Imagen, Lienzo };
// Recortes de los pandas oficiales de Canva, sin fondo
export const PANDA = { tu: "/lessons/jacaranda/panda-a.webp", suyo: "/lessons/jacaranda/panda-b.webp", platicando: "/lessons/cobija/pandas-platicando.webp", corazon: "/lessons/cobija/pandas-corazon.webp" };
export const PASTO = "#B5D6A4", AGUA = "#7FD0DA";
const MADERA = "#C4915F", MADERA2 = "#8D6240", MORADO = "#8F74D1";
const linea = { stroke: C.linea, strokeWidth: 2.2, strokeLinejoin: "round" };

export const Flor = ({ x, y, color = "#fff" }) => (
  <g transform={`translate(${x} ${y})`}>{[[0, -5], [-5, 0], [5, 0], [0, 5]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="4.2" fill={color} />)}<ellipse rx="3" ry="4" fill="#FFF3C4" /></g>
);
export const Sol = ({ x = 325, y = 209, r = 23 }) => <circle cx={x} cy={y} r={r} fill="#FF9F7C" {...linea} />;
export const Nube = ({ x = 34, y = 192 }) => <path d="M16 34C6 34 0 28 0 21C0 14 7 9 14 11C18 3 30 -2 40 4C50 -1 62 4 64 13C74 11 84 16 84 24C84 30 78 34 70 34Z" transform={`translate(${x} ${y})`} fill="#fff" {...linea} />;
export const Cerros = ({ y = 212 }) => <path d="M-400 40C-340 4 -220 4 -140 30C-100 8 -40 10 0 40C40 6 100 4 140 30C180 8 220 8 250 30C290 0 350 4 390 34C430 6 500 4 560 30C620 8 720 8 790 40V400H-400Z" transform={`translate(0 ${y})`} fill={C.lila} {...linea} />;
export const Loma = ({ y, color = PASTO }) => <path d="M-400 60C-200 60 -60 34 0 18C60 2 130 0 195 0S330 2 390 18C450 34 590 60 790 60V500H-400Z" transform={`translate(0 ${y})`} fill={color} {...linea} />;
export const Orilla = ({ y = 240 }) => <path d="M-400 30C-200 30 -27 30 0 22C60 4 130 0 195 0S330 4 390 22C417 30 590 30 790 30V44C470 44 419 45 390 50C320 62 250 58 195 62S70 62 0 50C-29 45 -80 44 -400 44Z" transform={`translate(0 ${y})`} fill={PASTO} {...linea} />;
export const Agua = ({ y = 274, alto = 300, olas = [] }) => (
  <><rect x="-400" y={y} width="1190" height={alto} fill={AGUA} />
    <g className="mp-agua" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75">{olas.map(([x, oy, w = 34]) => <path key={`${x}_${oy}`} d={`M${x} ${oy}h${w}`} />)}</g></>
);
export const Bandera = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><rect x="0" y="0" width="4.5" height="46" fill={MADERA} /><path d="M5 1L38 11L5 22Z" fill={C.fuerte} {...linea} /></g>
);
const Poste = ({ x, y, w, h }) => <rect x={x} y={y} width={w} height={h} rx="3" fill={MADERA} {...linea} />;

export const Pastilla = ({ x, y, children }) => (
  <span style={{ position: "absolute", left: x, top: y, padding: "2px 12px", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14, lineHeight: 1.45, whiteSpace: "nowrap", maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis" }}>{children}</span>
);

// De cerca a lejos: la primera tabla que elige es la que tiene junto a sus pies
const LUGARES = [{ x: 76, y: 382, w: 238, h: 38, s: 16 }, { x: 88, y: 341, w: 214, h: 36, s: 16 }, { x: 100, y: 302, w: 190, h: 34, s: 15 }];
export const COLOR_TABLA = [C.rosa, C.amarillo, C.azul];
const MARCO = { y0: 180, alto: 332 };

// La escena de las dos orillas. `tablas`: [{ id, label }]; `falta`: texto del siguiente lugar vacío; `vacio`: letrero sin puente
export function Puente({ tablas = [], falta, vacio, fiesta, juntos, nombre, tu = "Tú", minimo }) {
  const lugar = i => { const l = LUGARES[i]; return { position: "absolute", left: l.x, top: l.y, width: l.w, height: l.h, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 10, color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: l.s, lineHeight: 1 }; };
  return (
    <Lienzo {...MARCO} minimo={minimo || "min(236px, 50vh - 165px)"}>
      <Capa>
        <Sol /><Nube /><Cerros />
        <Agua olas={[[22, 318, 36], [334, 352, 38], [14, 362, 26], [342, 396, 34], [322, 306, 30], [16, 410, 28]]} />
        <Orilla />
        <path d="M122 296L98 432M268 296L292 432" stroke={MADERA2} strokeWidth="7" />
        <Flor x={49} y={271} />{!juntos && <Flor x={344} y={269} color={C.fuerte} />}
      </Capa>
      <div aria-live="polite">
        {tablas.map((t, i) => <div key={t.id} className="mp-tabla" style={{ ...lugar(i), background: COLOR_TABLA[i], border: `2.2px solid ${C.linea}` }}>{t.label}</div>)}
        {falta && tablas.length < 3 && <div style={{ ...lugar(tablas.length), background: C.papel, border: `2.2px solid ${C.lila}`, color: C.tinta2 }}>{falta}</div>}
      </div>
      <Capa>
        <Loma y={424} />
        <path d="M93 276L61 400M297 276L329 400" stroke={MADERA} strokeWidth="4" />
        <Poste x={87} y={266} w={12} h={38} /><Poste x={291} y={266} w={12} h={38} /><Poste x={54} y={390} w={14} h={50} /><Poste x={322} y={390} w={14} h={50} />
        <Flor x={33} y={474} color={C.fuerte} /><Flor x={105} y={482} /><Flor x={297} y={470} color={MORADO} /><Flor x={361} y={486} />
        {fiesta && [[24, 188, C.fuerte], [124, 184, MORADO], [276, 206, C.amarillo], [368, 188, C.fuerte], [20, 236, AGUA], [280, 184, "#7FB069"], [120, 226, C.amarillo], [270, 238, C.fuerte]].map(([x, y, c], i) => <rect key={i} className="mp-fiesta" style={{ animationDelay: `${i * 0.09}s` }} x={x - 4} y={y - 4} width="8" height="8" rx={i % 2 ? 4 : 1} fill={c} />)}
      </Capa>
      {juntos ? <Imagen src={PANDA.corazon} x={133} y={178} w={124} /> : (
        <><Imagen src={PANDA.suyo} x={166} y={184} w={58} /><Pastilla x={234} y={219}>{nombre}</Pastilla>
          <Imagen src={PANDA.tu} x={170} y={421} w={53} /><Pastilla x={234} y={452}>{tu}</Pastilla></>
      )}
      {vacio && <div style={{ position: "absolute", left: 95, top: 338, width: 200, height: 42, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 12, border: `2.2px solid ${C.lila}`, background: C.papel, color: C.tinta2, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16 }}>{vacio}</div>}
    </Lienzo>
  );
}
