// Test reutilizable: una frase por pantalla, escala de 5 puntos, contador "N de M" y barra N/M.
// Tocar una opción la guarda y avanza sola (test.pausaAvance ms para que se vea la selección).
// La flecha regresa a la frase anterior para cambiar la respuesta. Al terminar, una transición
// corta sin texto (solo los pandas, test.pausaFinal ms) y luego onFin.
//
// test = { orden: [ids], frases: { id: texto }, escala: [{ valor, label }], contador: "{n} de {total}", pausaAvance, pausaFinal }
import React, { useEffect, useRef, useState } from "react";
import { T, titleStyle, OptionRow, PandaArt, LessonScreen } from "./ui";

export default function TestLikert({ test, imagen, respuestas = {}, idxInicial = 0, onResponder, onIdx, onAtras, onFin, onCerrar }) {
  const total = test.orden.length;
  const [idx, setIdx] = useState(Math.min(Math.max(idxInicial, 0), total - 1));
  const [terminando, setTerminando] = useState(false);
  const bloqueado = useRef(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const despues = (ms, fn) => timers.current.push(setTimeout(fn, ms));

  const ir = i => { setIdx(i); onIdx?.(i); bloqueado.current = false; };
  const id = test.orden[idx];

  const elegir = valor => {
    if (bloqueado.current) return;
    bloqueado.current = true;
    onResponder(id, valor);
    despues(test.pausaAvance ?? 250, () => {
      if (idx < total - 1) return ir(idx + 1);
      setTerminando(true);
      despues(test.pausaFinal ?? 600, onFin);
    });
  };

  const atras = () => {
    if (bloqueado.current) return;
    if (idx > 0) ir(idx - 1);
    else onAtras?.();
  };

  if (terminando) {
    return (
      <LessonScreen paso={total} total={total} centrado>
        <div style={{ animation: "mlFin 600ms ease-in-out both" }} aria-hidden="true">
          <style>{"@keyframes mlFin { 0% { opacity: 0; transform: scale(0.96); } 40% { opacity: 1; transform: none; } 100% { opacity: 1; } }"}</style>
          <PandaArt img={imagen} />
        </div>
      </LessonScreen>
    );
  }

  const contador = test.contador.replace("{n}", idx + 1).replace("{total}", total);
  return (
    <LessonScreen paso={idx + 1} total={total} onCerrar={onCerrar} onAtras={idx > 0 || onAtras ? atras : undefined}>
      <div key={id} style={{ animation: `mlIn ${T.anim}` }}>
        <PandaArt img={imagen} maxH={130} />
        <div aria-live="polite" style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 14 }}>{contador}</div>
        <h1 id={`frase-${id}`} style={{ ...titleStyle, fontSize: 24, marginTop: 12 }}>{test.frases[id]}</h1>
        <div role="radiogroup" aria-labelledby={`frase-${id}`} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 56 }}>
          {test.escala.map(o => (
            <OptionRow key={o.valor} label={o.label} modo="grande" selected={respuestas[id] === o.valor} onClick={() => elegir(o.valor)} />
          ))}
        </div>
      </div>
    </LessonScreen>
  );
}
