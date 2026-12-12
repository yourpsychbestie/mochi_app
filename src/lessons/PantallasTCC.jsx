// Pantallas de la semilla de Reestructuración Cognitiva (TCC). Las dibuja LessonFlow según `tipo`;
// también las usa el reto diario (RetoDiarioTCC) para su versión corta de las pantallas 5 y 7.
// Solo usan los componentes y colores de ui.jsx.
import React, { useRef, useState } from "react";
import { T, titleStyle, LockIcon, Chip, OptionRow, PandaArt, PlanCard } from "./ui";
import { estadoGafas, valorMedidor, insertarPista, textoListo } from "../logic/leccionFlow";

const Titulo = ({ children, size = 26 }) => <h1 style={{ ...titleStyle, fontSize: size }}>{children}</h1>;
const Sub = ({ children, style }) => <p style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 600, lineHeight: 1.45, margin: "10px 0 0", ...style }}>{children}</p>;
const Tarjeta = ({ children, style, ...rest }) => (
  <div {...rest} style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "16px 18px", textAlign: "left", ...style }}>{children}</div>
);
const Etiqueta = ({ children }) => <div style={{ color: T.pink, fontSize: 12.5, fontWeight: 800 }}>{children}</div>;

const campoTexto = {
  width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: T.radius, border: `1.5px solid ${T.border}`,
  background: T.white, color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, outline: "none", resize: "none", lineHeight: 1.4,
};

// Pensamiento de la pantalla 5, en rosa, arriba de las pantallas 6 y 7
function PensamientoRosa({ texto }) {
  if (!textoListo(texto)) return null;
  return <p style={{ textAlign: "center", color: T.pink, fontSize: 17, fontWeight: 800, lineHeight: 1.35, margin: "14px 0 0" }}>“{texto.trim()}”</p>;
}

// ── Medidor 0 a 10 ──
export function Medidor({ m, respuestas, setResp }) {
  const v = valorMedidor(m, respuestas);
  const antes = m.antesDe ? respuestas[m.antesDe] : undefined;
  return (
    <div style={{ marginTop: 28 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <label htmlFor={`medidor-${m.campo}`} style={{ fontSize: 16, fontWeight: 800, color: T.text }}>{m.titulo}</label>
        <span aria-hidden="true" style={{ minWidth: 40, height: 32, borderRadius: 999, background: T.pink, color: T.white, fontSize: 16, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{v}</span>
      </div>
      <input id={`medidor-${m.campo}`} type="range" min={0} max={10} step={1} value={v}
        onChange={e => setResp({ [m.campo]: Number(e.target.value) })}
        aria-valuetext={`${v} de 10`}
        style={{ width: "100%", height: 44, margin: "4px 0 0", accentColor: T.pink, cursor: "pointer" }} />
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", color: T.text2, fontSize: 12.5, fontWeight: 700 }}>
        <span>0</span><span>10</span>
      </div>
      {typeof antes === "number" && (
        <div aria-live="polite" style={{ marginTop: 10, textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800 }}>
          Antes: {antes} → Ahora: {v}
        </div>
      )}
    </div>
  );
}

// ── 3 · El triángulo de la TCC ──
export function PantallaTriangulo({ p, respuestas }) {
  const elegido = respuestas[p.campo];
  return (
    <>
      <Titulo size={28}>{p.titulo}</Titulo>
      <Sub>{p.subtitulo}</Sub>
      <Tarjeta style={{ marginTop: 22 }}>
        <Etiqueta>{p.etiqueta}</Etiqueta>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
          {p.caminos.map(c => {
            const on = c.id === elegido;
            return (
              <div key={c.id} aria-current={on || undefined}
                style={{ padding: "10px 12px", borderRadius: 14, border: `1.5px solid ${on ? T.purple : T.border}`, background: on ? T.selBg : T.white,
                  color: T.text, fontSize: 15, fontWeight: on ? 800 : 600, lineHeight: 1.35 }}>
                {c.texto}
              </div>
            );
          })}
        </div>
      </Tarjeta>
      <p style={{ color: T.text, fontSize: 15.5, fontWeight: 600, lineHeight: 1.5, margin: "18px 0 0", textAlign: "center" }}>{p.texto}</p>
      <div style={{ marginTop: 20 }}><PandaArt img={p.imagen} maxH={190} /></div>
    </>
  );
}

// ── 4 · Juego de las gafas (el botón Comprobar / Continuar lo pone LessonFlow) ──
export function PantallaGafas({ p, respuestas, setResp }) {
  const { ronda, frase, elegida, comprobada } = estadoGafas(p, respuestas);
  const tono = id => (!comprobada ? undefined : id === frase.correcta ? "ok" : id === elegida ? "suave" : undefined);
  return (
    <>
      <Titulo size={28}>{p.titulo}</Titulo>
      <div style={{ marginTop: 12 }}><PandaArt img={p.imagen} maxH={130} /></div>
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14 }}>
        {p.frases.map((f, i) => (
          <span key={f.id} style={{ width: i === ronda ? 18 : 7, height: 7, borderRadius: 99, background: i <= ronda ? T.purple : T.track, transition: `all ${T.anim}` }} />
        ))}
      </div>
      <p key={frase.id} aria-live="polite" style={{ ...titleStyle, color: T.pink, fontSize: 22, margin: "14px 0 0", animation: `mlIn ${T.anim}` }}>{frase.frase}</p>
      <div role="radiogroup" aria-label={frase.frase} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
        {p.opciones.map(o => (
          <OptionRow key={o.id} label={o.label} modo="radio" selected={elegida === o.id} tono={tono(o.id)}
            disabled={comprobada && tono(o.id) === undefined}
            onClick={() => !comprobada && setResp({ gafas: { ...(respuestas.gafas || {}), [frase.id]: o.id } })} />
        ))}
      </div>
      {textoListo(p.aviso) && (
        <p style={{ textAlign: "center", color: T.text2, fontSize: 13.5, fontWeight: 700, lineHeight: 1.4, margin: "18px 0 0" }}>{p.aviso}</p>
      )}
    </>
  );
}

// ── 5 · Tu pensamiento (privado) ──
export function PantallaPensamiento({ p, respuestas, setResp }) {
  const ref = useRef(null);
  const pista = x => {
    setResp({ [p.campo]: insertarPista(respuestas[p.campo], x.inserta, p.pistas) });
    setTimeout(() => { const el = ref.current; if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 0);
  };
  return (
    <>
      <Titulo>{p.titulo}</Titulo>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, color: T.text2, fontSize: 13, fontWeight: 700 }}>
        <LockIcon /> {p.privado}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
        {p.pistas.map(x => <Chip key={x.label} label={x.label} selected={false} onClick={() => pista(x)} ariaLabel={`Pista: ${x.label}`} />)}
      </div>
      <textarea ref={ref} value={respuestas[p.campo] || ""} onChange={e => setResp({ [p.campo]: e.target.value })}
        placeholder={p.placeholder} aria-label={p.placeholder} rows={3}
        style={{ ...campoTexto, marginTop: 14, border: `1.5px solid ${T.purple}` }} />
      <Medidor m={p.medidor} respuestas={respuestas} setResp={setResp} />
    </>
  );
}

// ── 6 · La técnica del detective ──
const Casilla = ({ on }) => (
  <span aria-hidden="true" style={{ width: 22, height: 22, flexShrink: 0, borderRadius: 6, border: `1.5px solid ${on ? T.purple : T.border}`, background: on ? T.purple : T.white,
    color: T.white, fontSize: 14, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", transition: `all ${T.anim}` }}>{on ? "✓" : ""}</span>
);

export function PantallaDetective({ p, respuestas, setResp }) {
  const [abierta, setAbierta] = useState(null);
  const resp = respuestas[p.campo] || {};
  const set = (id, t) => setResp({ [p.campo]: { ...resp, [id]: t } });
  return (
    <>
      <Titulo size={28}>{p.titulo}</Titulo>
      <Sub style={{ marginTop: 6 }}>{p.subtitulo}</Sub>
      <PensamientoRosa texto={respuestas[p.campoPensamiento]} />
      <div style={{ marginTop: 12 }}><PandaArt img={p.imagen} maxH={120} /></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
        {p.pistas.map(x => {
          const on = abierta === x.id;
          const lista = textoListo(resp[x.id]);
          return (
            <Tarjeta key={x.id} style={{ padding: 0, border: `1.5px solid ${on ? T.purple : T.border}` }}>
              <button type="button" className="ml-press" onClick={() => setAbierta(on ? null : x.id)} aria-expanded={on}
                style={{ width: "100%", minHeight: 54, display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", border: "none", background: "transparent",
                  color: T.text, fontSize: 15, fontWeight: 800, textAlign: "left", cursor: "pointer", borderRadius: 20 }}>
                <Casilla on={lista} />
                <span style={{ flex: 1, lineHeight: 1.3 }}>{x.label}</span>
              </button>
              {on && (
                <div style={{ padding: "0 14px 14px", animation: `mlIn ${T.anim}` }}>
                  <textarea autoFocus value={resp[x.id] || ""} onChange={e => set(x.id, e.target.value)} aria-label={x.label} rows={3} style={campoTexto} />
                </div>
              )}
            </Tarjeta>
          );
        })}
      </div>
      <Sub style={{ fontSize: 13.5, marginTop: 14 }}>{p.ayuda}</Sub>
    </>
  );
}

// ── 7 · Explicaciones alternativas ──
export function PantallaAlternativas({ p, respuestas, setResp }) {
  const lista = Array.isArray(respuestas[p.campo]) ? respuestas[p.campo] : [];
  const set = (i, t) => { const n = [...lista]; while (n.length < p.placeholders.length) n.push(""); n[i] = t; setResp({ [p.campo]: n }); };
  return (
    <>
      <Titulo>{p.titulo}</Titulo>
      <PensamientoRosa texto={respuestas[p.campoPensamiento]} />
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
        {p.placeholders.map((ph, i) => (
          <input key={i} value={lista[i] || ""} onChange={e => set(i, e.target.value)} placeholder={ph} aria-label={`Explicación ${i + 1}`} enterKeyHint="next"
            style={{ ...campoTexto, minHeight: 54 }} />
        ))}
      </div>
      <Sub style={{ fontSize: 13.5, marginTop: 12 }}>{p.ayuda}</Sub>
      <Medidor m={p.medidor} respuestas={respuestas} setResp={setResp} />
    </>
  );
}

// ── 9 · Un cuidado importante ──
export function PantallaCuidado({ p }) {
  return (
    <>
      <Titulo size={28}>{p.titulo}</Titulo>
      <p style={{ color: T.text, fontSize: 16, fontWeight: 600, lineHeight: 1.5, margin: "16px 0 0", textAlign: "center" }}>{p.texto}</p>
      <Tarjeta style={{ marginTop: 20 }}>
        <Etiqueta>{p.tarjeta.titulo}</Etiqueta>
        <div style={{ color: T.text, fontSize: 15.5, fontWeight: 700, lineHeight: 1.45, marginTop: 6 }}>{p.tarjeta.texto}</div>
        <div style={{ color: T.text2, fontSize: 13, fontWeight: 700, marginTop: 8, textAlign: "right" }}>{p.tarjeta.firma}</div>
      </Tarjeta>
      {textoListo(p.recurso) && (
        <Tarjeta style={{ marginTop: 12, background: T.selBg }}>
          <div style={{ color: T.text, fontSize: 15, fontWeight: 700, lineHeight: 1.45, whiteSpace: "pre-line" }}>{p.recurso}</div>
        </Tarjeta>
      )}
      <div style={{ marginTop: 20 }}><PandaArt img={p.imagen} maxH={170} /></div>
    </>
  );
}

// ── 10 · Reflexionen juntos ──
export function PantallaJuntos({ p, respuestas, setResp }) {
  const v = respuestas[p.campo] || p.porDefecto;
  return (
    <>
      <Titulo size={28}>{p.titulo}</Titulo>
      <Sub style={{ marginTop: 6 }}>{p.subtitulo}</Sub>
      <div style={{ marginTop: 14 }}><PandaArt img={p.imagen} maxH={150} /></div>
      <Tarjeta style={{ marginTop: 14 }}>
        <Etiqueta>{p.tarjeta.titulo}</Etiqueta>
        <ul style={{ margin: "8px 0 0", paddingLeft: 20, color: T.text, fontSize: 15, fontWeight: 700, lineHeight: 1.45 }}>
          {p.tarjeta.preguntas.map(q => <li key={q} style={{ marginTop: 4 }}>{q}</li>)}
        </ul>
      </Tarjeta>
      <div role="radiogroup" aria-label={p.nota} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
        {p.opciones.map(o => <OptionRow key={o.id} label={o.label} modo="radio" selected={v === o.id} onClick={() => setResp({ [p.campo]: o.id })} />)}
      </div>
      {textoListo(p.nota) && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, color: T.text2, fontSize: 13, fontWeight: 700, textAlign: "center" }}>
          <LockIcon /> {p.nota}
        </div>
      )}
    </>
  );
}

// ── 11 · ¡Listo! ──
export function PantallaListoReto({ p }) {
  return (
    <>
      <div style={{ marginTop: 12 }}><PandaArt img={p.imagen} /></div>
      <div style={{ marginTop: 22 }}><Titulo size={34}>{p.titulo}</Titulo></div>
      <Sub style={{ fontSize: 16 }}>{p.texto}</Sub>
      <div style={{ marginTop: 28 }}><PlanCard titulo={p.planTitulo} texto={p.planTexto} detalles={p.planDetalles} /></div>
    </>
  );
}
