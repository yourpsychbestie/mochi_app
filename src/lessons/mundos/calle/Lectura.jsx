// La lectura en la calle: cada tarjeta es una casa distinta. Se avanza con el botón o deslizando el dedo.
import React from "react";
import { sinEmoji } from "../../../logic/mundos";
import { useDeslizar } from "../estanque/Lectura";
import { C, Castillo, Cinco, Globo, Juntos, Lienzo, Plaza, Tres, Una, Visita } from "./dibujos";
import { comillas, Encabezado, letra } from "./base";

const ESCENAS = {
  intro: <Una papel ventana={{ panda: "a", cortinas: true, flores: true }} />,
  castillo: <Castillo />,
  ventanas: <Tres />,
  responder: <Visita adentro="a" afuera="b"><Globo x={236} y={196} w={142}>“Aquí estoy”</Globo></Visita>,
  ciclo: <Cinco ventanas={[0, 0.25, 0.5, 0.75, 1].map((ab, i) => ({ ab, corazon: i > 1 }))}><Juntos id="abrazo" x={135} y={362} w={130} h={132} /></Cinco>,
  juntos: <Plaza />,
};
const actual = (p, r) => Math.min(r.lecturaIdx || 0, p.tarjetas.length - 1);

export default function Lectura({ p, idx, onIdx }) {
  const c = p.tarjetas[idx];
  const deslizar = useDeslizar(idx, p.tarjetas.length, onIdx);
  return (
    <div {...deslizar} style={{ flex: 1, display: "flex", flexDirection: "column", touchAction: "pan-y" }}>
      <Encabezado titulo={c.tituloMundo || sinEmoji(c.titulo)}>{c.autor || c.guia || null}</Encabezado>
      <Lienzo key={idx} y0={184} alto={328}>{ESCENAS[c.escena]}</Lienzo>
    </div>
  );
}
Lectura.Barra = ({ p, respuestas, setResp }) => {
  const idx = actual(p, respuestas), total = p.tarjetas.length, c = p.tarjetas[idx];
  const deslizar = useDeslizar(idx, total, i => setResp({ lecturaIdx: i }));
  return (
    <div {...deslizar} style={{ touchAction: "pan-y" }}>
      <div aria-live="polite">
        {c.preguntas ? (
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 9 }}>
            {c.preguntas.map((q, i) => <li key={q} style={{ minHeight: 54, boxSizing: "border-box", padding: "7px 12px", display: "grid", placeItems: "center", textAlign: "center", textWrap: "balance", borderRadius: 14, border: `2.2px solid ${C.linea}`, background: [C.rosa, C.azul, C.amarillo][i], ...letra, fontSize: 16, lineHeight: 1.25 }}>{q}</li>)}
          </ul>
        ) : <p style={{ margin: 0, textAlign: "center", color: C.tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.42, textWrap: "pretty" }}>{comillas(c.texto)}</p>}
      </div>
      <div role="img" aria-label={`Tarjeta ${idx + 1} de ${total}`} style={{ display: "flex", justifyContent: "center", gap: 6, margin: "12px 0 2px" }}>
        {p.tarjetas.map((_, i) => <span key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i === idx ? C.fuerte : "#DCCFE9" }} />)}
      </div>
    </div>
  );
};
