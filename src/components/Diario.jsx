import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { C } from "../constants/colors";
import { DIARIO_TYPES, EMOCIONES, EMOCION_OTRA, EMOCION_TEXTO_MAX } from "../content/diario";
import {
  armarEntrada, cajasPorMes, conclusionDe, ejerciciosPara, emocionDe, espacios, misEntradas, nombreEjercicio, resumen,
} from "../logic/diario";
import { MochiSVG } from "./MochiSVG";

// ═══════════════════════════════════════════════
// DIARIO PRIVADO — Mi cajita de mochis
// Cada entrada guarda un mochi con la carita de lo que se sintió.
// Se llena por entrada, no por día: sin huecos ni rachas. Solo lo ve su dueño.
// ═══════════════════════════════════════════════

const FONT = "'Baloo 2',sans-serif";
const TEXTO = "'Nunito',sans-serif";
const LINEA = "#3e3c3e";
const NOCHE = "#4b4585";
const MESA = "#e5b777";
const CREMA = "#fff3dc";
const PAPEL = "#fffaf0";
const CAFE = "#4a2f14";

const CSS = `
@keyframes diaCae { 0% { transform: translateY(-190px) scale(1.15); } 55% { transform: translateY(0) scale(1.12, 0.82); } 78% { transform: translateY(-9px) scale(0.96, 1.05); } 100% { transform: none; } }
@keyframes diaHoja { from { transform: translateY(100%); } to { transform: none; } }
.dia-cae { animation: diaCae 0.75s ease-in 0.25s both; }
.dia-hoja { animation: diaHoja 0.3s ease; }
.dia-celda span { display: grid !important; place-items: center; width: 100%; }
.dia-celda svg { max-width: 92%; height: auto; }
.dia button:focus-visible { outline: 3px solid #ffdf85; outline-offset: 2px; }
.dia textarea:focus, .dia input:focus { box-shadow: none !important; outline: none !important; }
@media (prefers-reduced-motion: reduce) { .dia-cae, .dia-hoja { animation: none; } }
`;

const ESTRELLAS = [[7, 14, 5], [17, 66, 4], [28, 30, 4], [70, 20, 4], [94, 88, 5], [8, 110, 4]];

const botonGrande = (listo = true) => ({
  display: "block", width: "100%", minHeight: 54, border: "none", borderRadius: 20, padding: "12px", fontFamily: FONT, fontWeight: 800, fontSize: "1.2rem",
  color: listo ? "#fff" : C.inkM, background: listo ? "#e8608c" : "#f3e3c3", boxShadow: listo ? "0 5px 0 #b8456c" : "none", cursor: listo ? "pointer" : "default",
});
const botonTexto = { display: "block", width: "100%", minHeight: 44, marginTop: 10, border: "none", background: "transparent", fontFamily: TEXTO, fontWeight: 800, fontSize: "1rem", color: CAFE, cursor: "pointer" };

const cuando = ts => {
  const d = new Date(ts);
  if (!ts || Number.isNaN(d.getTime())) return "";
  const ayer = new Date(); ayer.setDate(ayer.getDate() - 1);
  if (d.toDateString() === new Date().toDateString()) return "Hoy";
  if (d.toDateString() === ayer.toDateString()) return "Ayer";
  return d.toLocaleDateString("es-MX", { day: "numeric", month: "short" });
};
const tituloDe = entrada => nombreEjercicio(DIARIO_TYPES.find(t => t.id === entrada.type)) || "Mi mochi";

function Mochi({ emocion, size, weight = 7 }) {
  return <span aria-hidden="true" style={{ display: "block" }}><MochiSVG color={emocion.color} expression={emocion.expresion} size={size} weight={weight} /></span>;
}

// Noche arriba, mesa abajo. `mesa` es a qué altura del contenido empieza la mesa.
function Escena({ volver, onVolver, titulo, cielo, mesa, children }) {
  const raiz = useRef(null);
  useLayoutEffect(() => { raiz.current?.scrollIntoView({ block: "start" }); }, []);
  return (
    <div ref={raiz} className="dia" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: NOCHE, fontFamily: TEXTO, color: C.ink }}>
      <style>{CSS}</style>
      <div style={{ width: "100%", maxWidth: 480, margin: "0 auto", boxSizing: "border-box", padding: "max(44px, calc(var(--margen-arriba, 0px) + 12px)) 18px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <button onClick={onVolver} style={{ minHeight: 40, background: "#fff", border: "none", borderRadius: 50, padding: "6px 15px", fontFamily: TEXTO, fontWeight: 800, fontSize: "0.9rem", color: C.dark, cursor: "pointer" }}>← {volver}</button>
          <span style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.15)", borderRadius: 50, padding: "7px 13px", fontWeight: 800, fontSize: "0.88rem", color: "#fff" }}>
            <svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" strokeWidth="2" /><rect y="6" width="12" height="8" rx="2" fill="#fff" /></svg>
            Solo tú
          </span>
        </div>
        <h1 style={{ margin: "12px 0 0", textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: "1.8rem", lineHeight: 1.15, color: "#fff", overflowWrap: "anywhere" }}>{titulo}</h1>
      </div>
      {cielo && (
        <div style={{ position: "relative", width: "100%", maxWidth: 480, height: 122, margin: "0 auto", flex: "none" }}>
          {ESTRELLAS.map(([x, y, s]) => <i key={x} aria-hidden="true" style={{ position: "absolute", left: `${x}%`, top: y, width: s, height: s, borderRadius: "50%", background: "#fff3c4" }} />)}
          <svg aria-hidden="true" width="44" viewBox="0 0 48 48" style={{ position: "absolute", right: 32, top: 16 }}><path d="M31 5A20 20 0 1 0 43 32 17 17 0 0 1 31 5Z" fill="#ffe28a" stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round" /></svg>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", justifyContent: "center" }}>{cielo}</div>
        </div>
      )}
      <div style={{ position: "relative", flex: 1 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: mesa, bottom: 0, background: MESA, borderTop: `2.5px solid ${LINEA}` }} />
        <div style={{ position: "relative", maxWidth: 480, margin: "0 auto", padding: "0 20px calc(env(safe-area-inset-bottom, 0px) + 104px)" }}>{children}</div>
      </div>
    </div>
  );
}

const cajaRoja = { background: "#c9524f", border: `2.5px solid ${LINEA}`, borderRadius: 24, padding: 11, boxShadow: `0 7px 0 #9c3b3d, 0 9px 0 ${LINEA}` };

// ── La cajita de un mes ──
function Cajita({ entradas, nuevoId, volver, onVolver, onNuevo }) {
  const cajas = useMemo(() => cajasPorMes(entradas), [entradas]);
  const [n, setN] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [abierta, setAbierta] = useState(null);
  const charola = useRef(null);
  const caja = cajas[Math.min(n, cajas.length - 1)];
  const nota = caja.items.find(e => e.id === elegida) || caja.items[caja.items.length - 1];
  const total = caja.items.length;
  // Lo más nuevo queda a la vista cuando la caja ya no cabe completa
  useEffect(() => { if (charola.current) charola.current.scrollTop = charola.current.scrollHeight; }, [caja.clave, total]);

  const ir = i => { setN(i); setElegida(null); };
  const flecha = (i, nombre, dibujo) => {
    const hay = Boolean(cajas[i]);
    return <button onClick={() => ir(i)} disabled={!hay} aria-label={nombre} style={{ width: 44, height: 40, border: "none", background: "transparent", color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: "1.6rem", lineHeight: 1, cursor: "pointer", visibility: hay ? "visible" : "hidden" }}>{dibujo}</button>;
  };
  const texto = nota && resumen(nota);
  const emocion = nota && emocionDe(nota);

  return (
    <Escena volver={volver} onVolver={onVolver} titulo="Mi cajita de mochis" mesa={192}
      cielo={<img src="/raices/panda-asomado.webp" alt="" style={{ display: "block", width: 148, marginBottom: -4 }} />}>
      <div style={{ ...cajaRoja, paddingBottom: 4 }}>
        <div ref={charola} style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 6, maxHeight: 268, overflowY: total > 16 ? "auto" : "visible", padding: 3, margin: -3 }}>
          {Array.from({ length: espacios(total) }, (_, i) => {
            const e = caja.items[i];
            const base = { height: 61, boxSizing: "border-box", borderRadius: 14, border: `2.5px solid ${LINEA}`, background: CREMA };
            if (!e) return <div key={i} aria-hidden="true" style={base} />;
            const em = emocionDe(e);
            const sel = e.id === nota.id;
            return (
              <button key={e.id} className="dia-celda" onClick={() => setElegida(e.id)} aria-pressed={sel} aria-label={[em.nombre || "Entrada", cuando(e.ts)].filter(Boolean).join(", ")}
                style={{ ...base, padding: 0, display: "grid", placeItems: "center", cursor: "pointer", background: sel ? "#fff" : CREMA, boxShadow: sel ? "0 0 0 3px #ffdf85" : "none" }}>
                <span className={e.id === nuevoId ? "dia-cae" : undefined}><Mochi emocion={em} size={58} /></span>
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
          {flecha(n + 1, "Mes anterior", "‹")}
          <span aria-live="polite" style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1rem", color: "#fff", textAlign: "center" }}>{caja.titulo}{total > 0 && ` · ${total} ${total === 1 ? "mochi" : "mochis"}`}</span>
          {flecha(n - 1, "Mes siguiente", "›")}
        </div>
      </div>

      <div style={{ background: PAPEL, border: `2.5px solid ${LINEA}`, borderRadius: 20, marginTop: 28, overflow: "hidden" }}>
        {!nota ? (
          <div style={{ padding: "18px 16px", textAlign: "center", fontWeight: 700, lineHeight: 1.45, color: C.inkM }}>{entradas.length ? "Esta caja está lista para tu primer mochi del mes." : "Guarda tu primer mochi."}</div>
        ) : (
          <button onClick={() => setAbierta(nota)} disabled={!texto} aria-label={texto ? `Leer completa: ${texto}` : undefined}
            style={{ display: "block", width: "100%", textAlign: "left", border: "none", background: "transparent", padding: "12px 15px 14px", fontFamily: TEXTO, color: C.ink, cursor: texto ? "pointer" : "default" }}>
            <span style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: "0.84rem", fontWeight: 800, color: C.inkM }}><span>{tituloDe(nota)}</span><span>{cuando(nota.ts)}</span></span>
            <span style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", margin: "5px 0 0", fontSize: "1rem", fontWeight: 700, lineHeight: 1.38, overflowWrap: "anywhere" }}>{texto || "Guardaste solo tu mochi."}</span>
            {(emocion.nombre || texto) && (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 9, fontSize: "0.84rem", fontWeight: 800 }}>
                {emocion.nombre ? <span style={{ background: emocion.bg, color: emocion.ink, borderRadius: 50, padding: "5px 12px", overflowWrap: "anywhere" }}>{emocion.id === "otra" ? emocion.nombre : `Sentí ${emocion.nombre}`}</span> : <span />}
                {texto && <span style={{ color: C.inkM, whiteSpace: "nowrap" }}>Leer ›</span>}
              </span>
            )}
          </button>
        )}
      </div>

      <button onClick={onNuevo} style={{ ...botonGrande(), marginTop: 18 }}>¿Cómo llego hoy?</button>
      {abierta && <Detalle entrada={abierta} onCerrar={() => setAbierta(null)} />}
    </Escena>
  );
}

// ── Una entrada completa ──
function Detalle({ entrada, onCerrar }) {
  const cerrar = useRef(null);
  const emocion = emocionDe(entrada);
  const prompts = DIARIO_TYPES.find(t => t.id === entrada.type)?.prompts || [];
  const respuestas = [
    ...prompts.map(p => [p.key, p.label, entrada.prompts?.[p.key]]),
    ...Object.entries(entrada.prompts || {}).filter(([k]) => !prompts.some(p => p.key === k)).map(([k, v]) => [k, "", v]),
  ].filter(([, , v]) => v);
  useEffect(() => {
    const antes = document.activeElement;
    cerrar.current?.focus();
    return () => antes?.focus?.();
  }, []);
  return (
    <div onClick={onCerrar} onKeyDown={e => { if (e.key === "Escape") onCerrar(); }} style={{ position: "fixed", inset: 0, zIndex: 5000, background: "rgba(40,25,60,0.5)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div className="dia-hoja" role="dialog" aria-modal="true" aria-label={tituloDe(entrada)} onClick={e => e.stopPropagation()}
        style={{ width: "100%", maxWidth: 480, maxHeight: "calc(100% - var(--margen-arriba, 0px) - 24px)", overflowY: "auto", boxSizing: "border-box", background: PAPEL, borderRadius: "28px 28px 0 0", padding: "18px 18px calc(env(safe-area-inset-bottom, 0px) + 28px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <Mochi emocion={emocion} size={62} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.3rem", lineHeight: 1.1, color: C.dark }}>{tituloDe(entrada)}</div>
            <div style={{ fontSize: "0.86rem", fontWeight: 800, color: C.inkM, marginTop: 3, overflowWrap: "anywhere" }}>{[cuando(entrada.ts), emocion.nombre].filter(Boolean).join(" · ")}</div>
          </div>
          <button ref={cerrar} onClick={onCerrar} aria-label="Cerrar" style={{ width: 44, height: 44, flex: "none", borderRadius: "50%", border: "none", background: C.sandL, color: C.inkM, fontWeight: 900, fontSize: "1rem", cursor: "pointer" }}>✕</button>
        </div>
        {respuestas.map(([k, label, v]) => (
          <div key={k} style={{ borderTop: "2px solid #e2d6c3", padding: "12px 0" }}>
            {label && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "0.98rem", lineHeight: 1.25, color: C.dark, marginBottom: 4 }}>{label}</div>}
            <div style={{ fontSize: "1rem", fontWeight: 700, lineHeight: 1.5, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{String(v)}</div>
          </div>
        ))}
        {entrada.isPositiveOnly && <div style={{ fontSize: "0.86rem", fontWeight: 700, color: C.inkM, textAlign: "center", marginTop: 6 }}>De esta entrada guardaste solo tu conclusión.</div>}
      </div>
    </div>
  );
}

// ── Elegir el mochi ──
function Elegir({ emocion, palabra, onEmocion, onPalabra, onVolver, onEscribir, onSoloMochi }) {
  const campo = useRef(null);
  const otra = emocion === "otra";
  const listo = Boolean(emocion && (!otra || palabra.trim()));
  const casilla = on => ({ border: `2.5px solid ${LINEA}`, background: on ? "#fff" : CREMA, boxShadow: on ? "0 0 0 4px #ffdf85" : "none", fontFamily: FONT, fontWeight: 800, fontSize: "1rem", color: C.dark, cursor: "pointer" });
  return (
    <Escena volver="Mi cajita" onVolver={onVolver} titulo="¿Cómo llegas hoy?" mesa={300}>
      <div role="group" aria-label="Elige tu mochi" style={{ ...cajaRoja, marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {EMOCIONES.map(e => (
          <button key={e.id} aria-pressed={emocion === e.id} onClick={() => onEmocion(e.id)} style={{ ...casilla(emocion === e.id), height: 110, borderRadius: 17, padding: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
            <Mochi emocion={e} size={82} />{e.label}
          </button>
        ))}
        {otra ? (
          <label style={{ ...casilla(true), gridColumn: "1 / 3", borderRadius: 15, padding: "8px 12px", display: "flex", alignItems: "center", gap: 10, cursor: "text" }}>
            <Mochi emocion={EMOCION_OTRA} size={44} />
            <input ref={campo} autoFocus value={palabra} onChange={e => onPalabra(e.target.value)} maxLength={EMOCION_TEXTO_MAX} aria-label="¿Qué sientes?" placeholder="Ej. vergüenza" autoCapitalize="none"
              style={{ flex: 1, minWidth: 0, height: 40, border: "none", borderBottom: "2px solid #e2d6c3", background: "transparent", fontFamily: TEXTO, fontWeight: 700, fontSize: "17px", color: C.ink, outline: "none" }} />
          </label>
        ) : (
          <button onClick={() => onEmocion("otra")} style={{ ...casilla(false), gridColumn: "1 / 3", minHeight: 44, borderStyle: "dashed", borderRadius: 15 }}>+ Otra emoción</button>
        )}
      </div>
      <button onClick={onEscribir} disabled={!listo} style={{ ...botonGrande(listo), marginTop: 30 }}>{listo ? "Escribir un poco" : otra ? "Ponle nombre" : "Elige tu mochi"}</button>
      {listo && <button onClick={onSoloMochi} style={botonTexto}>Guardar solo mi mochi</button>}
    </Escena>
  );
}

// ── Escribir, una pregunta a la vez ──
function Escribir({ sinPareja, emocion, tipos, fijo, tipoId, borradores, aviso, onTipo, onTexto, onVolver, onGuardar, onSoloMochi }) {
  const [paso, setPaso] = useState(0);
  const [menu, setMenu] = useState(false);
  const [soloConclusion, setSoloConclusion] = useState(false);
  const tipo = tipos.find(t => t.id === tipoId) || tipos[0];
  const prompts = sinPareja ? tipo.prompts.filter(x => !x.dePareja) : tipo.prompts;
  const p = prompts[paso];
  const borrador = borradores[tipo.id] || {};
  const tieneTexto = b => Object.values(b || {}).some(v => v.trim());
  const hayTexto = tieneTexto(borrador);
  const ultima = paso === prompts.length - 1;
  const conclusion = conclusionDe(tipo.id, borrador);
  const conCasilla = ultima && (tipo.id === "abcd" || tipo.id === "discusion");

  // Al cambiar de ejercicio (aquí o porque se guardó el anterior) se empieza por su primera pregunta
  useEffect(() => { setPaso(0); setMenu(false); setSoloConclusion(false); }, [tipo.id]);

  const visibles = tipos.slice(0, 2);
  if (!visibles.includes(tipo)) visibles.push(tipo);
  const chip = on => ({ minHeight: 36, whiteSpace: "nowrap", border: `2px solid ${on ? C.dark : "#ddd3ea"}`, background: on ? C.dark : "#fff", color: on ? "#fff" : C.inkM, borderRadius: 50, padding: "4px 12px", fontFamily: TEXTO, fontWeight: 800, fontSize: "0.85rem", cursor: "pointer" });
  const guardar = () => onGuardar(soloConclusion && ultima);

  // Por si el paso todavía es del ejercicio anterior (tienen distinto número de preguntas)
  if (!p) return null;
  return (
    <Escena volver={paso > 0 ? "Anterior" : "Emoción"} onVolver={() => (paso > 0 ? setPaso(paso - 1) : onVolver())}
      titulo={emocion.id === "otra" ? `Llegas con: ${emocion.nombre}` : `Llegas con ${emocion.nombre}`} mesa={170}
      cielo={<Mochi emocion={emocion} size={132} />}>
      <div style={{ background: PAPEL, border: `2.5px solid ${LINEA}`, borderRadius: 22, padding: "16px 16px 14px", boxShadow: `0 7px 0 #d9cdb4, 0 9px 0 ${LINEA}` }}>
        {aviso && <div role="status" style={{ background: "#d3efd8", color: "#275c35", borderRadius: 14, padding: "9px 12px", marginBottom: 12, fontSize: "0.88rem", fontWeight: 800, lineHeight: 1.4 }}>{aviso}</div>}
        {!fijo && (
          <div role="group" aria-label="Qué quieres escribir" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
            {visibles.map(t => <button key={t.id} aria-pressed={t === tipo} onClick={() => onTipo(t.id)} style={chip(t === tipo)}>{nombreEjercicio(t)}</button>)}
            <button aria-expanded={menu} onClick={() => setMenu(!menu)} style={chip(false)}>{menu ? "Menos" : "Más"}</button>
          </div>
        )}
        {menu ? tipos.filter(t => !visibles.includes(t)).map(t => (
          <button key={t.id} onClick={() => onTipo(t.id)} style={{ display: "block", width: "100%", textAlign: "left", border: "none", borderTop: "2px solid #e2d6c3", background: "transparent", padding: "11px 2px", fontFamily: TEXTO, color: C.inkM, fontWeight: 700, fontSize: "0.88rem", lineHeight: 1.35, cursor: "pointer" }}>
            <span style={{ display: "block", fontFamily: FONT, fontWeight: 800, fontSize: "1.05rem", color: C.dark }}>{nombreEjercicio(t)}</span>{t.sub}
          </button>
        )) : (
          <>
            {paso === 0 && tipo.intro && (
              <details style={{ background: "#eef6ea", borderRadius: 14, padding: "9px 12px", marginBottom: 12, fontSize: "0.88rem", fontWeight: 700, lineHeight: 1.5, color: C.inkM }}>
                <summary style={{ fontFamily: FONT, fontWeight: 800, fontSize: "0.95rem", color: C.dark, cursor: "pointer" }}>{tipo.intro.titulo}</summary>
                <p style={{ margin: "6px 0" }}>{tipo.intro.texto}</p>
                <p style={{ margin: 0 }}><b>Ejemplo.</b> {tipo.intro.ejemplo}</p>
              </details>
            )}
            <label htmlFor="dia-texto" style={{ display: "block", fontFamily: FONT, fontWeight: 800, fontSize: "1.28rem", lineHeight: 1.2, color: C.dark }}>{p.label}</label>
            {p.ayuda && <div id="dia-ayuda" style={{ marginTop: 5, fontSize: "0.88rem", fontWeight: 700, lineHeight: 1.45, color: C.inkM }}>{p.ayuda}</div>}
            <textarea key={`${tipo.id}-${p.key}`} id="dia-texto" aria-describedby={p.ayuda ? "dia-ayuda" : undefined} value={borrador[p.key] || ""} onChange={e => onTexto(tipo.id, p.key, e.target.value)} placeholder={p.hint} rows={5}
              style={{ display: "block", width: "100%", height: 180, boxSizing: "border-box", marginTop: 10, border: "none", borderRadius: 0, padding: 0, background: "repeating-linear-gradient(transparent 0 34px, #e2d6c3 34px 36px) local", fontFamily: TEXTO, fontWeight: 700, fontSize: "17px", lineHeight: "36px", color: C.ink, outline: "none", resize: "none" }} />
            {conCasilla && (
              <label style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 12, opacity: conclusion ? 1 : 0.6, cursor: conclusion ? "pointer" : "default" }}>
                <input type="checkbox" checked={soloConclusion && Boolean(conclusion)} disabled={!conclusion} onChange={e => setSoloConclusion(e.target.checked)} style={{ width: 22, height: 22, margin: 0, flex: "none", accentColor: C.dark }} />
                <span style={{ fontSize: "0.86rem", fontWeight: 700, lineHeight: 1.45, color: C.inkM }}>
                  <b style={{ display: "block", fontFamily: FONT, fontSize: "0.95rem", color: C.dark }}>Guardar solo mi conclusión</b>
                  Deja {tipo.id === "abcd" ? "la perspectiva alternativa (D)" : "el aprendizaje final"} y borra lo demás.
                </span>
              </label>
            )}
            <div role="img" aria-label={`Pregunta ${paso + 1} de ${prompts.length}`} style={{ display: "flex", justifyContent: "center", gap: 7, marginTop: 14 }}>
              {prompts.map((x, i) => <span key={x.key} style={{ width: i === paso ? 24 : 9, height: 9, borderRadius: 9, background: i === paso ? "#e8608c" : "#ddd3ea" }} />)}
            </div>
          </>
        )}
      </div>
      {!menu && (
        <>
          <button onClick={ultima ? guardar : () => setPaso(paso + 1)} disabled={ultima && !hayTexto} style={{ ...botonGrande(!ultima || hayTexto), marginTop: 28 }}>{!ultima ? "Siguiente" : hayTexto ? "Guardar en mi cajita" : "Escribe algo para guardar"}</button>
          {!hayTexto ? <button onClick={onSoloMochi} style={botonTexto}>Guardar solo mi mochi</button>
            : !ultima && <button onClick={guardar} style={botonTexto}>Guardar así</button>}
        </>
      )}
    </Escena>
  );
}

// `semillasHechas`: ids de las semillas terminadas (la técnica del detective aparece con la Semilla no.10).
// `sinPareja`: la otra persona salió del jardín; no se pregunta por ella.
// `initialType`: abre directo ese ejercicio, después de elegir el mochi.
export default function Diario({ entries, onSave, user, onBack, initialType = null, semillasHechas = [], sinPareja = false }) {
  const [vista, setVista] = useState(initialType ? "elegir" : "cajita");
  const [emocionId, setEmocionId] = useState(null);
  const [palabra, setPalabra] = useState("");
  const [tipoId, setTipoId] = useState(initialType || "hoy");
  const [borradores, setBorradores] = useState({}); // { tipo: { pregunta: texto } }
  const [aviso, setAviso] = useState("");
  const [nuevoId, setNuevoId] = useState(null);

  const entradas = useMemo(() => misEntradas(entries, user), [entries, user]);
  const tipoFijo = initialType && DIARIO_TYPES.find(t => t.id === initialType);
  const tipos = tipoFijo ? [tipoFijo] : ejerciciosPara(emocionId, semillasHechas);

  const guardar = ({ tipo = null, soloConclusion = false } = {}) => {
    const entrada = armarEntrada({ emocion: emocionId, emocionTexto: palabra, tipo, prompts: tipo ? borradores[tipo] : {}, soloConclusion });
    if (!entrada) return;
    onSave(entrada);
    setNuevoId(entrada.id);
    const resto = { ...borradores };
    delete resto[tipo];
    setBorradores(resto);
    // Si también escribió en otro ejercicio, no se pierde: se le ofrece antes de volver a la cajita
    const pendiente = tipo && Object.keys(resto).find(id => Object.values(resto[id]).some(v => v.trim()));
    if (pendiente) {
      setAviso(`Ya se guardó. También escribiste en ${nombreEjercicio(DIARIO_TYPES.find(t => t.id === pendiente))}.`);
      setTipoId(pendiente);
      return;
    }
    setAviso(""); setEmocionId(null); setPalabra(""); setTipoId(initialType || "hoy");
    setVista("cajita");
  };

  if (vista === "elegir") {
    return <Elegir key="elegir" emocion={emocionId} palabra={palabra} onEmocion={setEmocionId} onPalabra={setPalabra}
      onVolver={() => (initialType && !nuevoId ? onBack?.() : setVista("cajita"))} onEscribir={() => setVista("escribir")} onSoloMochi={() => guardar()} />;
  }
  if (vista === "escribir") {
    return <Escribir key="escribir" sinPareja={sinPareja} emocion={emocionDe({ emocion: emocionId, emocionTexto: palabra })} tipos={tipos} fijo={Boolean(tipoFijo)} tipoId={tipoId} borradores={borradores} aviso={aviso}
      onTipo={setTipoId} onTexto={(tipo, k, v) => setBorradores(b => ({ ...b, [tipo]: { ...b[tipo], [k]: v } }))}
      onVolver={() => { setAviso(""); setVista("elegir"); }} onGuardar={soloConclusion => guardar({ tipo: tipoId, soloConclusion })} onSoloMochi={() => guardar()} />;
  }
  return <Cajita key="cajita" entradas={entradas} nuevoId={nuevoId} volver={initialType ? "Volver" : "Nosotros"} onVolver={() => onBack?.()} onNuevo={() => setVista("elegir")} />;
}
