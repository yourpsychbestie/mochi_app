// La lectura en el estanque: cada tarjeta tiene su escena arriba y su texto en la bandeja.
// Se avanza con el botón o deslizando el dedo, en la escena o en la bandeja.
import React, { useRef } from "react";
import { T } from "../../ui";
import { sinEmoji } from "../../../logic/mundos";
import { AGUA, Brujula, C, Capa, Charco, CIELO, Hoja, Lienzo, linea, Nube, NubeTexto, Ondas, Pasto, PASTO, Pelotita, Picado, Prado, Sol } from "./dibujos";
import { Abrazo, comillas, Encabezado, Koi, Loto, Panda, Sauce } from "./base";

const ESCENAS = {
  intro: () => <><Capa><Nube x={60} y={192} /><Prado /><Charco x={130} y={372} w={246} h={128} /><Hoja cx={262} cy={424} w={66} /><Hoja cx={202} cy={470} w={50} /><Ondas en={[[190, 396], [320, 452]]} /><Pasto en={[[190, 330], [60, 486]]} /></Capa>
    <Sauce x={232} y={196} /><Loto x={310} y={404} /><Koi x={268} y={456} /><Panda x={10} y={306} w={150} /></>,
  marea: () => <><Capa><Nube x={290} y={186} w={74} /><Nube x={196} y={206} w={60} />
    <path d="M-400 344C-200 344 -60 348 0 344C120 336 260 350 390 340C520 332 640 340 790 340V900H-400Z" fill={AGUA} {...linea} />
    <path d="M-400 334C-200 334 -40 330 0 334C60 328 128 334 146 390C156 424 152 474 166 520V900H-400Z" fill={PASTO} {...linea} /><Ondas en={[[196, 392], [340, 404], [250, 440]]} /></Capa>
    <Koi x={300} y={440} w={28} /><Koi x={204} y={462} w={22} /><Panda x={4} y={222} w={140} />
    <div className="me-flota" style={{ position: "absolute", left: 226, top: 284 }}><Pelotita d={100} /></div></>,
  defusion: () => <><Capa><Prado /><Charco x={14} y={356} w={300} h={146} /><Hoja cx={130} cy={434} w={130} /><Ondas en={[[60, 476], [220, 470]]} /><Pasto en={[[340, 470]]} /></Capa>
    <Sauce x={0} y={176} w={118} /><Koi x={226} y={452} /><Panda x={234} y={268} w={148} /><NubeTexto aria-hidden="true" x={26} y={316} w={206} h={88}>mi pareja no me quiere</NubeTexto></>,
  valores: () => <><Capa><Nube x={250} y={186} /><Prado /><Charco x={14} y={372} w={250} h={130} /><Hoja cx={132} cy={446} w={136} /><Brujula cx={130} cy={376} r={58} giro={18} /><Ondas en={[[40, 430], [214, 478]]} /><Pasto en={[[40, 330], [310, 488]]} /></Capa><Panda x={230} y={300} w={150} /></>,
  aniversario: () => <><Capa><Picado y={186} /><Prado /><Charco x={24} y={430} w={342} h={74} /><Hoja cx={110} cy={468} w={54} /><Ondas en={[[180, 480]]} /><Pasto en={[[46, 360], [340, 370]]} /></Capa><Loto x={250} y={446} /><Abrazo /></>,
  juntos: () => <><Capa><Sol /><Prado /><Charco x={24} y={424} w={342} h={80} /><Pasto en={[[44, 370], [336, 396]]} /></Capa><Sauce x={250} y={200} w={136} /><Loto x={70} y={442} /><Loto x={262} y={452} /><Koi x={180} y={450} /><Abrazo x={96} y={286} /></>,
};
const actual = (p, r) => Math.min(r.lecturaIdx || 0, p.tarjetas.length - 1);

// Deslizar de lado: izquierda sigue, derecha regresa
export function useDeslizar(idx, total, onIdx) {
  const inicio = useRef(null);
  return {
    onTouchStart: e => { inicio.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; },
    onTouchEnd: e => {
      const a = inicio.current, b = e.changedTouches[0];
      inicio.current = null;
      if (!a) return;
      const dx = b.clientX - a.x, dy = b.clientY - a.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      const i = idx + (dx < 0 ? 1 : -1);
      if (i >= 0 && i < total) onIdx(i);
    },
  };
}

export default function Lectura({ p, idx, onIdx }) {
  const c = p.tarjetas[idx], Escena = ESCENAS[c.escena];
  const deslizar = useDeslizar(idx, p.tarjetas.length, onIdx);
  return (
    <div {...deslizar} style={{ flex: 1, display: "flex", flexDirection: "column", touchAction: "pan-y" }}>
      <Encabezado titulo={c.tituloMundo || sinEmoji(c.titulo)}>{c.autor || c.subtitulo || c.guia}</Encabezado>
      <Lienzo key={idx} y0={180} alto={332}><Escena /></Lienzo>
    </div>
  );
}
Lectura.fondo = ({ p, respuestas }) => ({ defusion: "#D9D5E6", aniversario: "#FFEFB5", juntos: "#FFEFB5" })[p.tarjetas[actual(p, respuestas)].escena] || CIELO;

const Tarjeta = ({ c }) => (c.preguntas ? (
  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
    {c.preguntas.map((q, i) => <li key={q} style={{ minHeight: 52, boxSizing: "border-box", padding: "7px 12px", display: "grid", placeItems: "center", textAlign: "center", textWrap: "balance", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: [C.rosa, C.amarillo, C.azul][i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.25 }}>{q}</li>)}
  </ul>
) : <p style={{ margin: 0, textAlign: "center", color: C.tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.42 }}>{comillas(c.texto)}</p>);

// Todas las tarjetas ocupan el mismo espacio, para que la bandeja no brinque al avanzar
Lectura.Barra = ({ p, respuestas, setResp }) => {
  const idx = actual(p, respuestas), total = p.tarjetas.length;
  const deslizar = useDeslizar(idx, total, i => setResp({ lecturaIdx: i }));
  return (
    <div {...deslizar} style={{ touchAction: "pan-y" }}>
      <div aria-live="polite" style={{ display: "grid" }}>
        {p.tarjetas.map((c, i) => <div key={i} aria-hidden={i !== idx} style={{ gridArea: "1 / 1", visibility: i === idx ? "visible" : "hidden" }}><Tarjeta c={c} /></div>)}
      </div>
      <div role="img" aria-label={`Tarjeta ${idx + 1} de ${total}`} style={{ display: "flex", justifyContent: "center", gap: 6, margin: "12px 0 2px" }}>
        {p.tarjetas.map((_, i) => <span key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i === idx ? C.fuerte : "#DCCFE9" }} />)}
      </div>
    </div>
  );
};
