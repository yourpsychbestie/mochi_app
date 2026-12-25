// La lectura en el clima: empieza nublada y se va despejando. Se avanza con el botón o deslizando el dedo.
import React from "react";
import { T } from "../../ui";
import { sinEmoji } from "../../../logic/mundos";
import { useDeslizar } from "../estanque/Lectura";
import { Arcoiris, C, Capa, Charco, CIELO, Flores, Gotas, GRIS, Lienzo, Nube, Panda, Pasto, Prado, Sol, SOL, Tormenta, TORMENTA } from "./dibujos";
import { comillas, Encabezado, Letras } from "./base";

const ESCENAS = {
  intro: { fondo: TORMENTA, dibujo: <><Capa><Nube x={-26} y={176} w={110} color={GRIS} /><Nube x={96} y={206} w={76} color={GRIS} /><Prado /><Tormenta x={214} y={170} w={150} /><Charco x={12} y={330} w={70} /><Pasto en={[[350, 330]]} /></Capa><Panda id="juntos" x={60} piso={498} w={270} /></> },
  stop: { fondo: TORMENTA, alto: 278, minimo: "min(215px, 25vh)", dibujo: <><Capa><Nube x={300} y={196} color={GRIS} /><Prado /><Tormenta x={4} y={190} w={116} /><Charco x={14} y={390} w={70} /><Pasto en={[[340, 340]]} /></Capa><Panda id="stop" x={95} piso={454} w={200} /></> },
  tipp: { fondo: CIELO, alto: 212, minimo: "min(170px, 20vh)", dibujo: <><Capa><Nube x={18} y={194} /><Gotas en={[[36, 234], [60, 242]]} /><Nube x={296} y={190} w={76} /><Prado /><Pasto en={[[40, 340]]} /><Flores en={[[336, 320, "#fff"]]} /></Capa><Panda id="tipp" x={95} piso={390} w={200} /></> },
  validar: { fondo: CIELO, dibujo: <><Capa><Sol x={40} y={196} /><Nube x={60} y={230} w={64} /><Nube x={280} y={190} /><Prado /><Flores en={[[26, 400, C.rosa], [346, 410, C.lila]]} /><Pasto en={[[340, 340]]} /></Capa><Panda id="validar" x={65} piso={498} w={260} /></> },
  juntos: { fondo: SOL, dibujo: <><Capa><Arcoiris y={340} /><Nube x={16} y={232} w={70} /><Nube x={306} y={232} w={70} /><Prado /><Flores en={[[40, 390, C.rosa], [336, 400, C.lila], [320, 450, "#fff"]]} /><Pasto en={[[60, 470]]} /></Capa><Panda id="corazon" x={92} piso={492} w={206} /></> },
};
const actual = (p, r) => Math.min(r.lecturaIdx || 0, p.tarjetas.length - 1);
const escena = (p, i) => ESCENAS[p.tarjetas[i].escena];

export default function Lectura({ p, idx, onIdx }) {
  const c = p.tarjetas[idx], e = escena(p, idx);
  const deslizar = useDeslizar(idx, p.tarjetas.length, onIdx);
  return (
    <div {...deslizar} style={{ flex: 1, display: "flex", flexDirection: "column", touchAction: "pan-y" }}>
      <Encabezado titulo={c.tituloMundo || sinEmoji(c.titulo)}>{c.autor || [c.subtitulo && `${c.subtitulo}.`, c.guia].filter(Boolean).join(" ") || null}</Encabezado>
      <Lienzo key={idx} y0={182} alto={e.alto || 330} minimo={e.minimo}>{e.dibujo}</Lienzo>
    </div>
  );
}
Lectura.fondo = ({ p, respuestas }) => escena(p, actual(p, respuestas)).fondo;

const Tarjeta = ({ c }) => (c.letras ? <Letras letras={c.letras} /> : c.preguntas ? (
  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
    {c.preguntas.map((q, i) => <li key={q} style={{ minHeight: 54, boxSizing: "border-box", padding: "7px 12px", display: "grid", placeItems: "center", textAlign: "center", textWrap: "balance", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: [C.rosa, C.amarillo, C.azul][i], fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.25 }}>{q}</li>)}
  </ul>
) : <p style={{ margin: 0, textAlign: "center", color: C.tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.42 }}>{comillas(c.texto)}</p>);

Lectura.Barra = ({ p, respuestas, setResp }) => {
  const idx = actual(p, respuestas), total = p.tarjetas.length;
  const deslizar = useDeslizar(idx, total, i => setResp({ lecturaIdx: i }));
  return (
    <div {...deslizar} style={{ touchAction: "pan-y" }}>
      <div aria-live="polite"><Tarjeta c={p.tarjetas[idx]} /></div>
      <div role="img" aria-label={`Tarjeta ${idx + 1} de ${total}`} style={{ display: "flex", justifyContent: "center", gap: 6, margin: "12px 0 2px" }}>
        {p.tarjetas.map((_, i) => <span key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i === idx ? C.fuerte : "#DCCFE9" }} />)}
      </div>
    </div>
  );
};
