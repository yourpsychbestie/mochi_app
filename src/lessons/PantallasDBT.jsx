// Pantallas de la semilla de Regulación Emocional (DBT). Las dibuja LessonFlow según `tipo`;
// la caja de emergencia (Perfil) reutiliza STOP, TIPP y la respiración.
// Solo usan los componentes y colores de ui.jsx. El texto rosa usa T.pinkTexto (contraste AA).
import React, { useEffect, useRef, useState } from "react";
import { T, titleStyle, LockIcon, HeartIcon, Chip, OptionRow, PandaArt, LessonScreen, PhraseCard, ToggleCard } from "./ui";
import { Medidor } from "./PantallasTCC";
import { MochiSVG } from "../components/MochiSVG";
import { momentoRespiracion, insertarPista, textoListo, alternarOrden } from "../logic/leccionFlow";

const Titulo = ({ children, size = 28, style }) => <h1 style={{ ...titleStyle, fontSize: size, ...style }}>{children}</h1>;
const Sub = ({ children, style }) => <p style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 600, lineHeight: 1.45, margin: "8px 0 0", ...style }}>{children}</p>;
const Nota = ({ children, style, ...rest }) => <p {...rest} style={{ textAlign: "center", color: T.text2, fontSize: 13.5, fontWeight: 600, lineHeight: 1.45, margin: "16px 0 0", ...style }}>{children}</p>;
const Tarjeta = ({ children, style, ...rest }) => (
  <div {...rest} style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "16px 18px", textAlign: "left", ...style }}>{children}</div>
);
const Etiqueta = ({ children }) => <div style={{ color: T.pinkTexto, fontSize: 12.5, fontWeight: 800 }}>{children}</div>;
const conN = (t, vars) => Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, v), String(t || ""));

const reduceMovimiento = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Píldora "Recomendada para ti" (texto blanco sobre rosa oscuro para que se lea)
const Recomendada = ({ children }) => (
  <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
    <span style={{ padding: "4px 14px", borderRadius: 999, background: T.pinkTexto, color: T.white, fontSize: 12.5, fontWeight: 800 }}>{children}</span>
  </div>
);

// ── 3 y 5 · STOP (una tarjeta con los 4 pasos) y TIPP (una tarjeta por paso) ──
export function PantallaHerramienta({ p, respuestas = {} }) {
  const recomendada = p.campoRecomendada && respuestas[p.campoRecomendada] === p.recomendadaSi;
  // Los pasos aparecen uno por uno (no con "reducir movimiento": ahí la regla global de LESSON_CSS los deja quietos)
  const entrada = i => (p.animarPasos ? { animation: `mlIn 260ms ease-out both`, animationDelay: `${(i + 1) * p.animarPasos}ms` } : {});
  const Paso = ({ x }) => (
    <><span style={{ color: T.pinkTexto, fontWeight: 800 }}>{x.letra}</span> {x.texto}</>
  );
  return (
    <>
      <PandaArt img={p.imagen} maxH={p.estilo === "tarjetas" ? 110 : 170} />
      <Titulo size={30} style={{ marginTop: 10 }}>{p.titulo}</Titulo>
      <Sub>{p.subtitulo}</Sub>
      {recomendada && <Recomendada>{p.recomendada}</Recomendada>}
      {p.estilo === "tarjetas" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
          {p.pasos.map((x, i) => (
            <Tarjeta key={x.letra + i} style={{ padding: "12px 16px", ...entrada(i) }}>
              <div style={{ color: T.text, fontSize: 14, fontWeight: 600, lineHeight: 1.4 }}><Paso x={x} /></div>
            </Tarjeta>
          ))}
        </div>
      ) : (
        <Tarjeta style={{ marginTop: 22 }}>
          {p.etiqueta && <Etiqueta>{p.etiqueta}</Etiqueta>}
          <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {p.pasos.map((x, i) => (
              <li key={x.letra} style={{ marginTop: i ? 16 : 12, color: T.text, fontSize: 15, fontWeight: 800, lineHeight: 1.4, ...entrada(i) }}><Paso x={x} /></li>
            ))}
          </ol>
        </Tarjeta>
      )}
      {textoListo(p.nota) && <Nota>{p.nota}</Nota>}
    </>
  );
}

// ── 4 · Pon en orden el STOP (el botón Comprobar / Continuar lo pone LessonFlow) ──
export function PantallaOrden({ p, respuestas, setResp }) {
  const orden = respuestas[p.campo] || [];
  const ok = respuestas[p.campoOk] === true;
  const mal = respuestas[p.campoMal] || [];
  return (
    <>
      <PandaArt img={p.imagen} maxH={130} />
      <Titulo style={{ marginTop: 10 }}>{p.titulo}</Titulo>
      <Sub>{p.subtitulo}</Sub>
      <div role="group" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22 }}>
        {p.filas.map(f => {
          const n = orden.indexOf(f.id) + 1;
          const on = n > 0;
          const borde = ok ? T.ok : on ? T.purple : T.border;
          return (
            <button key={f.id} type="button" className="ml-press" role="checkbox" aria-checked={on}
              aria-label={on ? `${f.label}, paso ${n}` : f.label} disabled={ok}
              onClick={() => !ok && setResp({ [p.campo]: alternarOrden(orden, f.id), [p.campoMal]: [] })}
              style={{ width: "100%", minHeight: 54, padding: "12px 16px", borderRadius: T.radius, border: `1.5px solid ${borde}`,
                background: ok ? T.okBg : on ? T.selBg : T.white, display: "flex", alignItems: "center", gap: 14, color: T.text,
                fontSize: 15, fontWeight: on ? 800 : 600, textAlign: "left", cursor: ok ? "default" : "pointer",
                animation: mal.includes(f.id) ? "mlTiembla 420ms ease-in-out" : undefined,
                transition: `background ${T.anim}, border-color ${T.anim}` }}>
              <span aria-hidden="true" style={{ width: 24, height: 24, flexShrink: 0, borderRadius: 7, border: `1.5px solid ${ok ? T.ok : on ? T.purple : T.border}`,
                background: ok ? T.ok : on ? T.purple : T.white, color: T.white, fontSize: 13, fontWeight: 900,
                display: "flex", alignItems: "center", justifyContent: "center" }}>{on ? n : ""}</span>
              <span style={{ flex: 1, lineHeight: 1.3 }}>{f.label}</span>
            </button>
          );
        })}
      </div>
      {ok ? (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 16, animation: `mlIn ${T.anim}` }}>
          <MochiSVG color="rosa" expression="feliz" size={78} title="Mochi feliz" />
        </div>
      ) : (
        <Nota aria-live="polite">{conN(p.contador, { n: orden.length })}</Nota>
      )}
    </>
  );
}

// ── 6 · Respiren juntos ──
// Círculo que crece `inhala` s y se encoge `exhala` s, `rondas` veces. Con "reducir movimiento" solo cambia el texto.
export function PantallaRespiracion({ p, respuestas = {}, setResp }) {
  const [inicio, setInicio] = useState(() => Date.now());
  const [ahora, setAhora] = useState(() => Date.now());
  const [parado, setParado] = useState(false);
  const [arrancado, setArrancado] = useState(false);
  const quieto = useRef(reduceMovimiento()).current;
  const cfg = { inhala: p.inhala, exhala: p.exhala, rondas: p.rondas };
  const m = momentoRespiracion((ahora - inicio) / 1000, cfg);
  const corriendo = !parado && !m.terminado;
  const faseAnterior = useRef(m.fase);

  useEffect(() => {
    if (!corriendo) return undefined;
    const id = setInterval(() => setAhora(Date.now()), 200);
    return () => clearInterval(id);
  }, [corriendo]);
  // Un cuadro después de montar, para que el círculo crezca desde chiquito
  useEffect(() => { const id = requestAnimationFrame(() => setArrancado(true)); return () => cancelAnimationFrame(id); }, []);
  // Vibración suave al cambiar de fase (si el teléfono la soporta)
  useEffect(() => {
    if (corriendo && faseAnterior.current !== m.fase) { try { navigator.vibrate?.(25); } catch { /* sin vibración */ } }
    faseAnterior.current = m.fase;
  }, [m.fase, corriendo]);

  const chico = 0.72;
  const escala = quieto || !arrancado || !corriendo ? chico : m.fase === "inhala" ? 1 : chico;
  const dur = !corriendo ? 0.8 : m.fase === "inhala" ? p.inhala : p.exhala;
  const fase = m.fase === "inhala" ? p.textoInhala : p.textoExhala;
  const reiniciar = () => { const t = Date.now(); setInicio(t); setAhora(t); setParado(false); };

  return (
    <>
      <Titulo>{p.titulo}</Titulo>
      <p style={{ textAlign: "center", color: T.pinkTexto, fontSize: 16, fontWeight: 800, margin: "8px 0 0" }}>{p.subtitulo}</p>
      <div aria-hidden="true" style={{ position: "relative", width: 260, height: 260, margin: "20px auto 0", borderRadius: "50%", background: T.track,
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 216, height: 216, borderRadius: "50%", border: `2px solid ${T.purple}`, background: T.bg,
          transform: `scale(${escala})`, transition: `transform ${dur}s ease-in-out`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 150 }}><PandaArt img={p.imagen} maxH={150} /></div>
        </div>
      </div>
      {corriendo ? (
        <>
          <div style={{ ...titleStyle, fontSize: 26, marginTop: 18 }}>
            {fase} <span style={{ color: T.pinkTexto }}>{m.cuenta}</span>
          </div>
          {/* Para lectores de pantalla: solo se anuncia el cambio de fase, no cada segundo */}
          <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{fase}</span>
        </>
      ) : null}
      <Sub style={{ fontSize: 14, marginTop: corriendo ? 4 : 18 }}>{p.instruccion}</Sub>
      {corriendo ? (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 6 }}>
          <span style={{ color: T.pinkTexto, fontSize: 13.5, fontWeight: 800 }}>{conN(p.ronda, { n: m.ronda, total: p.rondas })}</span>
          <span aria-hidden="true" style={{ color: T.border }}>·</span>
          <button type="button" onClick={() => setParado(true)}
            style={{ minHeight: 44, minWidth: 44, padding: "0 6px", border: "none", background: "transparent", color: T.text2, fontSize: 14, fontWeight: 800, textDecoration: "underline", cursor: "pointer" }}>
            {p.saltar}
          </button>
        </div>
      ) : p.repetir ? (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 6 }}>
          <button type="button" onClick={reiniciar}
            style={{ minHeight: 44, padding: "0 10px", border: "none", background: "transparent", color: T.text2, fontSize: 14, fontWeight: 800, textDecoration: "underline", cursor: "pointer" }}>
            {p.repetir}
          </button>
        </div>
      ) : null}
      {p.medidor && setResp && <Medidor m={p.medidor} respuestas={respuestas} setResp={setResp} />}
    </>
  );
}

// ── 7 · Validar antes de solucionar ──
export function PantallaValidar({ p }) {
  return (
    <>
      <PandaArt img={p.imagen} maxH={160} />
      <Titulo style={{ marginTop: 12 }}>{p.titulo}</Titulo>
      <p style={{ textAlign: "center", color: T.text, fontSize: 15.5, fontWeight: 600, lineHeight: 1.5, margin: "10px 0 0" }}>{p.antes}</p>
      <Tarjeta style={{ marginTop: 16 }}>
        <Etiqueta>{p.etiqueta}</Etiqueta>
        <div style={{ color: T.text, fontSize: 16.5, fontWeight: 800, lineHeight: 1.4, marginTop: 6 }}>“{p.frase}”.</div>
      </Tarjeta>
      <p style={{ textAlign: "center", color: T.text, fontSize: 15.5, fontWeight: 600, lineHeight: 1.5, margin: "22px 0 0" }}>{p.despues}</p>
    </>
  );
}

// ── 8 · ¿Qué respuesta valida? ──
export function PantallaQuiz({ p, respuestas, setResp }) {
  const elegida = respuestas[p.campo];
  const op = p.opciones.find(o => o.id === elegida);
  const acerto = elegida === p.correcta;
  const tono = id => (id !== elegida ? undefined : acerto ? "ok" : "suave");
  return (
    <>
      <PandaArt img={p.imagen} maxH={180} />
      <Titulo size={24} style={{ marginTop: 12 }}>
        {p.antes} <span style={{ color: T.pinkTexto }}>{p.cita}</span><br />{p.pregunta}
      </Titulo>
      <div role="radiogroup" aria-label={p.pregunta} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
        {p.opciones.map(o => (
          <OptionRow key={o.id} label={o.label} modo="grande" selected={elegida === o.id} tono={tono(o.id)}
            disabled={acerto && o.id !== elegida}
            onClick={() => !acerto && setResp({ [p.campo]: o.id })} />
        ))}
      </div>
      {op ? (
        <p aria-live="polite" style={{ textAlign: "center", color: acerto ? T.okTexto : T.text, fontSize: 15, fontWeight: 800, lineHeight: 1.45, margin: "16px 0 0" }}>{op.feedback}</p>
      ) : (
        <span aria-live="polite" />
      )}
      <Nota style={{ marginTop: op ? 8 : 16 }}>{p.pista}</Nota>
    </>
  );
}

// ── 9 · Escribe tu frase (privada; los botones Guardar / Ahora no los pone LessonFlow) ──
export function PantallaFrase({ p, respuestas, setResp }) {
  const ref = useRef(null);
  const texto = respuestas[p.campo] || "";
  const pista = x => {
    setResp({ [p.campo]: insertarPista(texto, x.inserta, p.pistas).slice(0, p.max) });
    setTimeout(() => { const el = ref.current; if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 0);
  };
  return (
    <>
      <Titulo size={26}>{p.titulo}</Titulo>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, color: T.text2, fontSize: 13, fontWeight: 700 }}>
        <LockIcon /> {p.privado}
      </div>
      <div style={{ marginTop: 24, fontSize: 13, fontWeight: 800, color: T.text2 }}>{p.pistasTitulo}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        {p.pistas.map(x => <Chip key={x.label} label={x.label} selected={false} onClick={() => pista(x)} ariaLabel={`Pista: ${x.label}`} />)}
      </div>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 22, padding: "12px 16px", background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius }}>
        <span style={{ marginTop: 2 }}><HeartIcon /></span>
        <span style={{ color: T.text, fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{p.ejemplo}</span>
      </div>
      <textarea ref={ref} value={texto} maxLength={p.max} rows={2}
        onChange={e => setResp({ [p.campo]: e.target.value.slice(0, p.max) })}
        placeholder={p.placeholder} aria-label={p.placeholder}
        style={{ width: "100%", boxSizing: "border-box", marginTop: 12, padding: "14px 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`,
          background: T.white, color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, outline: "none", resize: "none", lineHeight: 1.4 }} />
      <div aria-hidden="true" style={{ textAlign: "right", color: T.text2, fontSize: 12, fontWeight: 700, marginTop: 4 }}>{texto.length}/{p.max}</div>
      <Nota style={{ marginTop: 10 }}>{p.nota}</Nota>
    </>
  );
}

// ── 10 · Reflexionen juntos: cada pregunta se abre para responderla; compartir es opcional ──
export function PantallaReflexion({ p, respuestas, setResp }) {
  const [abierta, setAbierta] = useState(null);
  return (
    <>
      <PandaArt img={p.imagen} maxH={160} />
      <Titulo size={30} style={{ marginTop: 12 }}>{p.titulo}</Titulo>
      <Sub style={{ marginTop: 6 }}>{p.subtitulo}</Sub>
      <Tarjeta style={{ marginTop: 18, padding: "14px 10px 8px" }}>
        <div style={{ padding: "0 8px" }}><Etiqueta>{p.tarjetaTitulo}</Etiqueta></div>
        {p.preguntas.map(q => {
          const on = abierta === q.campo;
          const lista = textoListo(respuestas[q.campo]);
          return (
            <div key={q.campo}>
              <button type="button" className="ml-press" onClick={() => setAbierta(on ? null : q.campo)} aria-expanded={on}
                style={{ width: "100%", minHeight: 48, display: "flex", alignItems: "center", gap: 10, padding: "8px", border: "none", background: "transparent",
                  color: T.text, fontSize: 15, fontWeight: 800, lineHeight: 1.35, textAlign: "left", cursor: "pointer" }}>
                <span style={{ flex: 1 }}>{q.titulo}</span>
                <span aria-hidden="true" style={{ color: lista ? T.okTexto : T.text2, fontSize: 15, fontWeight: 900 }}>{lista ? "✓" : on ? "–" : "+"}</span>
              </button>
              {on && (
                <div style={{ padding: "0 8px 10px", animation: `mlIn ${T.anim}` }}>
                  <textarea autoFocus value={respuestas[q.campo] || ""} onChange={e => setResp({ [q.campo]: e.target.value })} aria-label={q.titulo} rows={3}
                    style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 14, border: `1.5px solid ${T.border}`, background: T.white,
                      color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, outline: "none", resize: "none", lineHeight: 1.4 }} />
                </div>
              )}
            </div>
          );
        })}
      </Tarjeta>
      {textoListo(p.ayuda) && <Nota style={{ marginTop: 10 }}>{p.ayuda}</Nota>}
      <div style={{ marginTop: 14 }}>
        <ToggleCard label={p.compartir.label} checked={!!respuestas[p.compartir.campo]} onChange={v => setResp({ [p.compartir.campo]: v })} />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, color: T.text2, fontSize: 13, fontWeight: 700, textAlign: "center" }}>
        <LockIcon /> {p.nota}
      </div>
    </>
  );
}

// ── Caja de emergencia (Perfil): frases guardadas + accesos rápidos a STOP, TIPP y la respiración ──
export function CajaEmergencia({ config, frases = [], onGuardar, onBack }) {
  const [vista, setVista] = useState(null);
  const [lista, setLista] = useState(frases);
  const [resp, setResp] = useState({});
  const c = config.caja;
  const cambiar = nueva => { setLista(nueva); onGuardar(nueva.filter(f => textoListo(f.texto))); };

  if (vista) {
    const p = config.pantallas[vista];
    return (
      <LessonScreen onCerrar={() => setVista(null)} onAtras={() => setVista(null)}>
        {vista === "respira"
          ? <PantallaRespiracion p={{ ...p, medidor: null }} respuestas={resp} setResp={patch => setResp(r => ({ ...r, ...patch }))} />
          : <PantallaHerramienta p={{ ...p, animarPasos: 0 }} />}
      </LessonScreen>
    );
  }
  return (
    <LessonScreen onCerrar={onBack}>
      <PandaArt img={config.portada.imagen} maxH={150} />
      <Titulo style={{ marginTop: 12 }}>{c.titulo}</Titulo>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 10, color: T.text2, fontSize: 13, fontWeight: 700 }}>
        <LockIcon /> Esto solo lo verás tú
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22 }}>
        {c.accesos.map(a => <OptionRow key={a.id} label={a.label} modo="grande" onClick={() => setVista(a.id)} />)}
      </div>
      {lista.length > 0 && (
        <>
          <div style={{ marginTop: 26, fontSize: 13, fontWeight: 800, color: T.text2 }}>{c.frasesTitulo}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
            {lista.map(f => (
              <PhraseCard key={f.id} texto={f.texto}
                onEdit={t => cambiar(lista.map(x => (x.id === f.id ? { ...x, texto: t } : x)))}
                onDelete={() => cambiar(lista.filter(x => x.id !== f.id))} />
            ))}
          </div>
        </>
      )}
    </LessonScreen>
  );
}
