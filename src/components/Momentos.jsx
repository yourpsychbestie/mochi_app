import React, { useEffect, useMemo, useRef, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { C } from "../constants/colors";
import {
  STICKERS_MOMENTO, SENTIMIENTOS_MOMENTO, IDEAS_MOMENTO,
  agruparPorMes, momentoParaRevivir,
  stickerDe, fechaMomento, contarCorazones, leDiCorazon,
} from "../logic/momentos";
import { reducirFoto } from "../logic/fotos";
import { fbGetFotoMomento } from "../firebase";

// ═══════════════════════════════════════════════
// MOMENTOS — el tendedero de su historia de pareja
// Recordar juntos lo bueno (savoring, Bryant y Veroff) y responder con
// entusiasmo a lo que comparte el otro (capitalización, Gable) fortalece el
// sistema de cariño y admiración (Gottman).
// ═══════════════════════════════════════════════

const FONT = "'Baloo 2',sans-serif";
const ROSA = "#e8608c";
const ROSA_INK = "#b0406a";
const ROSA_SOMBRA = "#b8456c";
const TITULO_MAX = 60;
const TEXTO_MAX = 400;
const SENTIMIENTOS_MAX = 3;
const GIROS = [-5, 3, 6, -3, 4, -6];

const CSS = `
@keyframes momDrop { 0% { transform: translateY(-120vh) rotate(-18deg); } 65% { transform: translateY(14px) rotate(8deg); } 82% { transform: translateY(-6px) rotate(2deg); } 100% { transform: translateY(0) rotate(4deg); } }
@keyframes momConfeti { 0% { transform: translateY(-40px) rotate(0); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateY(105vh) rotate(540deg); opacity: 1; } }
@keyframes momPop { 0% { transform: scale(0.6); opacity: 0; } 70% { transform: scale(1.08); opacity: 1; } 100% { transform: scale(1); } }
@keyframes momSheet { from { transform: translateY(100%); } to { transform: translateY(0); } }
@keyframes momLatido { 0%,100% { transform: scale(1); } 35% { transform: scale(1.35); } 60% { transform: scale(0.95); } }
@keyframes momMecer { 0%,100% { transform: rotate(var(--giro)); } 50% { transform: rotate(calc(var(--giro) + 1.5deg)); } }
.mom-scroll::-webkit-scrollbar { display: none; }
`;

const fechaCorta = (m) => {
  const f = fechaMomento(m);
  if (!f) return m?.date || "";
  return f.toLocaleDateString("es-MX", { day: "numeric", month: "short" });
};

// La foto se pide solo cuando la polaroid está por verse en pantalla.
// `m.foto` es la foto recién elegida, que todavía no se guarda.
function useFoto(m, marco) {
  const [bajada, setBajada] = useState(null); // { id, url }
  const id = m?.id;
  const pedir = Boolean(m?.tieneFoto && id && !m.foto);
  useEffect(() => {
    if (!pedir || !marco.current) return;
    let vivo = true;
    const ojo = new IntersectionObserver((vistas) => {
      if (!vistas.some(v => v.isIntersecting)) return;
      ojo.disconnect();
      // Si no se pudo bajar, la polaroid se queda con su sticker
      fbGetFotoMomento(id).then(url => { if (vivo) setBajada({ id, url }); }, () => {});
    }, { rootMargin: "200px" });
    ojo.observe(marco.current);
    return () => { vivo = false; ojo.disconnect(); };
  }, [id, pedir, marco]);
  if (m?.foto) return m.foto;
  return pedir && bajada?.id === id ? bajada.url : null;
}

// ── Polaroid: la pieza central de toda la pantalla ──
function Polaroid({ m, i = 0, ancho = 132, grande = false, autor, corazones, conClip = true, completa = false, style = {}, onClick }) {
  const marco = useRef(null);
  const foto = useFoto(m, marco);
  const st = stickerDe(m, i);
  const sentimientos = (m?.moods || []).map(id => SENTIMIENTOS_MOMENTO.find(s => s.id === id)?.emoji).filter(Boolean);
  return (
    <div onClick={onClick} style={{ position: "relative", width: ancho, background: "#fff", padding: grande ? "9px 9px 12px" : "7px 7px 9px", borderRadius: 6, boxShadow: "0 6px 14px rgba(60,30,90,0.18)", cursor: onClick ? "pointer" : "default", flex: "none", ...style }}>
      {conClip && <div style={{ position: "absolute", top: -13, left: "50%", width: 12, height: 24, marginLeft: -6, background: "#c9a06a", borderRadius: 3, boxShadow: "inset -3px 0 0 #a77f4b", zIndex: 1 }} />}
      <div ref={marco} style={{ position: "relative", overflow: "hidden", height: foto && completa ? "auto" : grande ? ancho * 0.72 : ancho * 0.74, borderRadius: 4, backgroundColor: st.bg, backgroundImage: "repeating-linear-gradient(45deg,rgba(255,255,255,0.28) 0 8px,transparent 8px 16px)", display: "grid", placeItems: "center", fontSize: grande ? "3.6rem" : "2.5rem" }}>
        {foto ? (
          <>
            <img src={foto} alt={m?.title ? `Foto de ${m.title}` : "Foto del momento"} style={completa
              ? { display: "block", width: "100%", height: "auto", maxHeight: "52vh", objectFit: "contain" }
              : { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <span style={{ position: "absolute", right: 5, bottom: 5, width: grande ? 32 : 25, height: grande ? 32 : 25, borderRadius: "50%", background: st.bg, border: "2px solid #fff", display: "grid", placeItems: "center", fontSize: grande ? "1rem" : "0.78rem" }}>{st.emoji}</span>
          </>
        ) : st.emoji}
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: grande ? "1rem" : "0.8rem", lineHeight: 1.12, marginTop: 6, color: C.dark, overflowWrap: "anywhere", display: grande ? "block" : "-webkit-box", WebkitLineClamp: grande ? "none" : 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {m?.title || "Ponle nombre…"}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 5, fontSize: "0.62rem", fontWeight: 800, color: C.inkL, gap: 4 }}>
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{autor ? `${fechaCorta(m) || "Hoy"} · ${autor}` : (fechaCorta(m) || "Hoy")}</span>
        {corazones > 0
          ? <span style={{ background: "#ffe0ea", color: ROSA, borderRadius: 50, padding: "1px 6px", fontWeight: 900, flex: "none" }}>💗 {corazones}</span>
          : sentimientos.length > 0 && <span style={{ flex: "none" }}>{sentimientos.join(" ")}</span>}
      </div>
    </div>
  );
}

// ── Un mes del tendedero: hilo + polaroids que se deslizan de lado ──
function Tendedero({ grupo, offset, autorDe, onAbrir }) {
  const PASO = 116;
  const ancho = Math.max(grupo.items.length * PASO + 40, 360);
  const ondas = Math.max(1, Math.round(ancho / 240));
  const seg = ancho / ondas;
  let d = "M0 10";
  for (let k = 0; k < ondas; k++) d += ` Q${seg * k + seg / 2} 46 ${seg * (k + 1)} 10`;
  // Altura del hilo en x, para colgar cada foto justo de él
  const yHilo = (x) => {
    const t = (x % seg) / seg;
    return 10 + 2 * t * (1 - t) * 36;
  };
  return (
    <div className="mom-scroll" style={{ overflowX: "auto", overflowY: "hidden", margin: "0 -14px", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
      <div style={{ position: "relative", width: ancho, height: 262 }}>
        <svg width={ancho} height={60} style={{ position: "absolute", left: 0, top: 4 }} aria-hidden="true">
          <path d={d} stroke="#b58a5a" strokeWidth="2.5" fill="none" />
        </svg>
        {grupo.items.map((m, j) => {
          const i = offset + j;
          const x = 18 + j * PASO;
          const giro = GIROS[i % GIROS.length];
          return (
            <div key={m.id || i} style={{ position: "absolute", left: x, top: yHilo(x + 66) + 6, zIndex: j % 2 ? 2 : 1, transformOrigin: "50% 0", "--giro": `${giro}deg`, transform: `rotate(${giro}deg)`, animation: `momMecer ${5 + (i % 3)}s ease-in-out ${(i % 4) * 0.4}s infinite` }}>
              <Polaroid m={m} i={i} autor={autorDe(m)} corazones={contarCorazones(m)} onClick={() => onAbrir(m, i)} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Hoja para guardar un momento: la polaroid se arma mientras escribes ──
function HojaNuevo({ inicial, onCerrar, onGuardar }) {
  const [sticker, setSticker] = useState(inicial?.sticker || null);
  const [titulo, setTitulo] = useState("");
  const [texto, setTexto] = useState("");
  const [moods, setMoods] = useState([]);
  const [foto, setFoto] = useState(null);
  const [preparando, setPreparando] = useState(false);
  const [errorFoto, setErrorFoto] = useState(false);
  const inputFoto = useRef(null);
  const inputCamara = useRef(null);
  // En iPhone y en la web, el selector ya ofrece la cámara; en Android hay que pedirla aparte
  const camaraAparte = Capacitor.getPlatform() === "android";
  const elegirFoto = async (e) => {
    const archivo = e.target.files?.[0];
    e.target.value = "";
    if (!archivo) return;
    setErrorFoto(false);
    setPreparando(true);
    try {
      setFoto(await reducirFoto(archivo));
    } catch {
      setErrorFoto(true);
    } finally {
      setPreparando(false);
    }
  };
  const listo = Boolean(sticker && titulo.trim() && !preparando);
  const toggleMood = (id) => setMoods(ms => ms.includes(id) ? ms.filter(x => x !== id) : ms.length >= SENTIMIENTOS_MAX ? ms : [...ms, id]);
  const guardar = () => {
    if (!listo) return;
    onGuardar({ title: titulo.trim(), text: texto.trim(), sticker, moods, ...(foto ? { foto } : {}) });
  };
  const preguntaStyle = { fontFamily: FONT, fontWeight: 800, fontSize: "0.9rem", color: C.dark, margin: "16px 0 8px" };
  const botonFoto = { background: "#fff", border: `2px solid ${ROSA}`, color: ROSA_INK, borderRadius: 50, padding: "8px 15px", fontFamily: FONT, fontWeight: 800, fontSize: "0.88rem", cursor: "pointer" };
  const campo = { width: "100%", boxSizing: "border-box", background: "#fff", border: `2px solid ${C.border}`, borderRadius: 14, padding: "11px 13px", fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: "16px", color: C.ink, outline: "none" };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 6000, background: "rgba(40,25,60,0.45)", display: "flex", alignItems: "flex-end", animation: "fadeInOverlay 0.2s ease" }} onClick={onCerrar}>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxHeight: "calc(100% - var(--margen-arriba, 0px) - 24px)", overflowY: "auto", background: C.white, borderRadius: "28px 28px 0 0", padding: "12px 16px calc(env(safe-area-inset-bottom, 0px) + 20px)", animation: "momSheet 0.28s cubic-bezier(.2,.9,.3,1.1)", boxSizing: "border-box" }}>
        <div style={{ width: 38, height: 5, background: "#d8cde6", borderRadius: 5, margin: "0 auto 10px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ width: 36 }} />
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.3rem", color: C.dark }}>Nuevo momento ✨</div>
          <button onClick={onCerrar} aria-label="Cerrar" style={{ width: 36, height: 36, borderRadius: "50%", border: "none", background: C.sandL, color: C.inkM, fontWeight: 900, fontSize: "1rem", cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ textAlign: "center", fontSize: "0.76rem", fontWeight: 800, color: C.inkL }}>Se arma solito mientras escribes</div>

        <div style={{ display: "flex", justifyContent: "center", margin: "14px 0 4px" }}>
          <Polaroid m={{ title: titulo.trim(), sticker: sticker || "primera", moods, foto, time: new Date().toISOString() }} ancho={176} grande conClip={false} autor="por ti" style={{ transform: "rotate(-3deg)", opacity: sticker || foto ? 1 : 0.55, transition: "opacity .2s" }} />
        </div>

        <input ref={inputFoto} type="file" accept="image/*" onChange={elegirFoto} aria-label="Elegir foto" style={{ display: "none" }} />
        <input ref={inputCamara} type="file" accept="image/*" capture="environment" onChange={elegirFoto} aria-label="Tomar foto" style={{ display: "none" }} />
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
          {camaraAparte && <button onClick={() => inputCamara.current?.click()} disabled={preparando} style={botonFoto}>Tomar foto 📷</button>}
          <button onClick={() => inputFoto.current?.click()} disabled={preparando} style={botonFoto}>
            {preparando ? "Preparando foto…" : foto ? "Cambiar foto" : camaraAparte ? "Elegir foto 🖼️" : "Agregar foto 📷"}
          </button>
          {foto && !preparando && <button onClick={() => setFoto(null)} style={{ ...botonFoto, borderColor: C.border, color: C.inkM }}>Quitar foto</button>}
        </div>
        {errorFoto && <div role="alert" style={{ textAlign: "center", fontSize: "0.78rem", fontWeight: 800, color: ROSA_INK, marginTop: 8 }}>No pudimos abrir esa foto. Prueba con otra.</div>}

        <div style={preguntaStyle}>¿Qué tipo de momento fue?</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6, paddingBottom: 14 }}>
          {STICKERS_MOMENTO.map(s => {
            const on = sticker === s.id;
            return (
              <button key={s.id} onClick={() => setSticker(s.id)} aria-label={s.label} aria-pressed={on} style={{ position: "relative", height: 48, borderRadius: 14, border: `2px solid ${on ? ROSA : C.border}`, background: on ? "#ffe8ef" : "#fff", fontSize: "1.45rem", cursor: "pointer", transform: on ? "translateY(-2px) scale(1.06)" : "none", boxShadow: on ? "0 3px 0 rgba(232,96,140,0.35)" : "none", transition: "transform .15s", padding: 0 }}>
                {s.emoji}
                {on && <span style={{ position: "absolute", left: "50%", bottom: -16, transform: "translateX(-50%)", fontSize: "0.56rem", fontWeight: 900, color: ROSA_INK, whiteSpace: "nowrap" }}>{s.label}</span>}
              </button>
            );
          })}
        </div>

        <div style={preguntaStyle}>Ponle nombre</div>
        <input value={titulo} onChange={e => setTitulo(e.target.value.slice(0, TITULO_MAX))} placeholder={inicial?.placeholder || "Ej. Los tacos de las 2am"} style={campo} />
        <textarea value={texto} onChange={e => setTexto(e.target.value.slice(0, TEXTO_MAX))} placeholder="¿Qué pasó? ¿Qué no quieres olvidar?" rows={3} style={{ ...campo, marginTop: 8, resize: "none", lineHeight: 1.5 }} />

        <div style={preguntaStyle}>¿Cómo se sintieron?</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {SENTIMIENTOS_MOMENTO.map(s => {
            const on = moods.includes(s.id);
            return (
              <button key={s.id} onClick={() => toggleMood(s.id)} aria-pressed={on} style={{ borderRadius: 50, padding: "7px 11px", fontFamily: "'Nunito',sans-serif", fontSize: "0.76rem", fontWeight: 900, cursor: "pointer", background: on ? "#D9C8F0" : "#fff", border: `2px solid ${on ? C.olive : C.border}`, color: on ? "#4b3680" : C.inkM }}>
                {s.emoji} {s.label}
              </button>
            );
          })}
        </div>

        <button onClick={guardar} disabled={!listo} style={{ width: "100%", marginTop: 18, border: "none", borderRadius: 18, padding: "14px", fontFamily: FONT, fontWeight: 800, fontSize: "1.1rem", cursor: listo ? "pointer" : "default", color: "#fff", background: listo ? "linear-gradient(180deg,#f07aa0,#e8608c)" : "#d9c9e6", boxShadow: listo ? `0 5px 0 ${ROSA_SOMBRA}` : "none", transition: "background .2s" }}>
          {listo ? "Agregar momento 📌" : preparando ? "Preparando foto…" : !sticker ? "Elige un sticker 👆" : "Ponle nombre ✍️"}
        </button>
      </div>
    </div>
  );
}

// ── La recompensa: la polaroid cae al hilo entre confeti ──
function Celebracion({ momento, total, pareja, onCerrar }) {
  const confeti = useMemo(() => Array.from({ length: 26 }, (_, k) => ({
    left: `${(k * 37) % 100}%`,
    color: ["#e8608c", "#d9a441", "#8b6fc9", "#A8CF8E", "#8b9fe0", "#f6c6d4"][k % 6],
    delay: `${(k % 9) * 0.12}s`,
    dur: `${2.4 + (k % 5) * 0.35}s`,
    rot: `${(k * 47) % 180}deg`,
  })), []);
  return (
    <div onClick={onCerrar} style={{ position: "fixed", inset: 0, zIndex: 6100, overflow: "hidden", background: "radial-gradient(circle at 50% 38%,#ffe3ec 0,#f6c6d4 45%,#e9b0c6 100%)", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "calc(var(--margen-arriba, 0px) + 40px)", animation: "fadeInOverlay 0.2s ease" }}>
      {confeti.map((c, k) => (
        <span key={k} style={{ position: "absolute", top: 0, left: c.left, width: 9, height: 14, borderRadius: 2, background: c.color, transform: `rotate(${c.rot})`, animation: `momConfeti ${c.dur} ease-in ${c.delay} 2 both`, pointerEvents: "none" }} />
      ))}
      <div style={{ position: "relative", width: "100%", height: 280, flex: "none" }}>
        <svg width="100%" height="80" viewBox="0 0 375 80" preserveAspectRatio="none" style={{ position: "absolute", top: 10, left: 0 }} aria-hidden="true">
          <path d="M-5 12 Q187 70 380 12" stroke="#b58a5a" strokeWidth="2.5" fill="none" />
        </svg>
        <div style={{ position: "absolute", left: "50%", marginLeft: -88, top: 38, animation: "momDrop 0.9s cubic-bezier(.3,.7,.4,1) both", transformOrigin: "50% 0" }}>
          <Polaroid m={momento} ancho={176} grande />
        </div>
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.8rem", color: C.dark, marginTop: 6, animation: "momPop .45s ease .7s both" }}>¡Momento agregado!</div>
      <div style={{ fontWeight: 800, color: ROSA_INK, fontSize: "0.92rem", textAlign: "center", padding: "0 34px", lineHeight: 1.4, animation: "momPop .45s ease .85s both" }}>
        {total === 1 ? "¡Su primer recuerdo juntos!" : `Ya van ${total} recuerdos juntos.`}<br />Este se queda para siempre 💗
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14, animation: "momPop .45s ease 1s both" }}>
        <div style={{ background: "#fff", borderRadius: 50, padding: "7px 13px", fontWeight: 900, fontSize: "0.84rem", boxShadow: "0 3px 0 #d996ae", color: C.dark }}>+5 🌿 bambú</div>
      </div>
      {pareja && (
        <div style={{ margin: "14px 22px 0", background: "rgba(255,255,255,0.85)", borderRadius: 16, padding: "10px 14px", fontSize: "0.78rem", fontWeight: 800, color: C.inkM, animation: "momPop .45s ease 1.15s both" }}>
          🔔 Le avisamos a {pareja} para que le ponga su 💗
        </div>
      )}
      <button onClick={onCerrar} style={{ marginTop: 16, zIndex: 2, background: ROSA, color: "#fff", border: "none", borderRadius: 50, padding: "11px 26px", fontFamily: FONT, fontWeight: 800, fontSize: "1rem", boxShadow: `0 4px 0 ${ROSA_SOMBRA}`, cursor: "pointer", animation: "momPop .45s ease 1.3s both" }}>
        ¡Qué bonito!
      </button>
      <img src="/lessons/lenguajes/pandas_abrazo.png" alt="" style={{ position: "absolute", bottom: 0, width: 240, maxWidth: "65%", pointerEvents: "none" }} />
    </div>
  );
}

const botonConfirmar = { flex: 1, border: "none", borderRadius: 14, padding: "10px", fontFamily: FONT, fontWeight: 800, fontSize: "0.92rem", cursor: "pointer" };

// ── Detalle: la polaroid en grande y el 💗 de la pareja ──
function Detalle({ m, i, autor, uid, onCerrar, onCorazon, onQuitarFoto }) {
  const [confirmar, setConfirmar] = useState(false);
  const [quitando, setQuitando] = useState(false);
  const quitar = async () => { setQuitando(true); await onQuitarFoto(m); setQuitando(false); setConfirmar(false); };
  const [latido, setLatido] = useState(0);
  const mio = leDiCorazon(m, uid);
  const sentimientos = (m.moods || []).map(id => SENTIMIENTOS_MOMENTO.find(s => s.id === id)).filter(Boolean);
  const dar = () => { setLatido(x => x + 1); onCorazon(m); };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 6000, background: "rgba(40,25,60,0.5)", display: "flex", alignItems: "flex-end", animation: "fadeInOverlay 0.2s ease" }} onClick={onCerrar}>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxHeight: "calc(100% - var(--margen-arriba, 0px) - 24px)", overflowY: "auto", background: C.sandL, borderRadius: "28px 28px 0 0", padding: "12px 18px calc(env(safe-area-inset-bottom, 0px) + 22px)", animation: "momSheet 0.28s cubic-bezier(.2,.9,.3,1.1)", boxSizing: "border-box" }}>
        <div style={{ width: 38, height: 5, background: "#d8cde6", borderRadius: 5, margin: "0 auto 18px" }} />
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Polaroid m={m} i={i} ancho={m.tieneFoto ? 270 : 210} grande completa conClip={false} autor={autor} style={{ transform: "rotate(-2deg)" }} />
        </div>
        {m.text && <div style={{ marginTop: 18, background: "#fff", borderRadius: 16, padding: "12px 14px", fontSize: "0.92rem", lineHeight: 1.6, color: C.inkM, fontWeight: 700, border: `1.5px solid ${C.border}`, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{m.text}</div>}
        {sentimientos.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
            {sentimientos.map(s => <span key={s.id} style={{ background: "#D9C8F0", color: "#4b3680", borderRadius: 50, padding: "5px 10px", fontSize: "0.74rem", fontWeight: 900 }}>{s.emoji} {s.label}</span>)}
          </div>
        )}
        <button onClick={dar} aria-pressed={mio} style={{ width: "100%", marginTop: 16, border: mio ? "none" : `2px solid ${ROSA}`, borderRadius: 18, padding: "13px", fontFamily: FONT, fontWeight: 800, fontSize: "1.05rem", cursor: "pointer", color: mio ? "#fff" : ROSA, background: mio ? "linear-gradient(180deg,#f07aa0,#e8608c)" : "#fff", boxShadow: mio ? `0 5px 0 ${ROSA_SOMBRA}` : "0 4px 0 rgba(232,96,140,0.25)" }}>
          <span key={latido} style={{ display: "inline-block", animation: latido ? "momLatido .45s ease" : "none" }}>💗</span> {mio ? "Me acuerdo y me encanta" : "Me acuerdo"}
          {contarCorazones(m) > 0 && <span style={{ marginLeft: 6, opacity: 0.85 }}>· {contarCorazones(m)}</span>}
        </button>
        {m.tieneFoto && (confirmar ? (
          <div style={{ marginTop: 12, background: "#fff", border: `1.5px solid ${C.border}`, borderRadius: 16, padding: "11px 13px", textAlign: "center" }}>
            <div style={{ fontWeight: 800, fontSize: "0.84rem", color: C.inkM }}>La foto se borra para ti y tu pareja. El momento se queda.</div>
            <div style={{ display: "flex", gap: 8, marginTop: 9 }}>
              <button onClick={() => setConfirmar(false)} disabled={quitando} style={{ ...botonConfirmar, background: C.sandL, color: C.inkM }}>Dejarla</button>
              <button onClick={quitar} disabled={quitando} style={{ ...botonConfirmar, background: ROSA, color: "#fff" }}>{quitando ? "Quitando…" : "Quitar foto"}</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setConfirmar(true)} style={{ width: "100%", marginTop: 10, padding: "9px", background: "transparent", border: "none", fontFamily: FONT, fontWeight: 800, fontSize: "0.88rem", color: ROSA_INK, cursor: "pointer" }}>Quitar foto</button>
        ))}
        <button onClick={onCerrar} style={{ width: "100%", marginTop: 10, padding: "11px", background: "transparent", border: "none", fontFamily: FONT, fontWeight: 800, fontSize: "0.95rem", color: C.inkM, cursor: "pointer" }}>Cerrar</button>
      </div>
    </div>
  );
}

export default function MomentosSection({ user, momentos = [], onAddMomento, onToggleHeart, onQuitarFoto }) {
  const [hoja, setHoja] = useState(null);       // { sticker?, placeholder? } cuando está abierta
  const [abierto, setAbierto] = useState(null); // { id, i } del momento en detalle
  const [celebrando, setCelebrando] = useState(null);

  const parts = String(user?.names || "").split("&").map(s => s.trim()).filter(Boolean);
  const yoEsA = user?.isOwner !== false;
  const pareja = (yoEsA ? parts[1] : parts[0]) || "";
  const autorDe = (m) => {
    if (m?.authorUid && user?.uid) return m.authorUid === user.uid ? "tú" : (pareja || m.authorName || "");
    return m?.authorName && m.authorName !== "Tú" ? m.authorName : "";
  };

  const grupos = useMemo(() => agruparPorMes(momentos), [momentos]);
  const revivir = useMemo(() => momentoParaRevivir(momentos), [momentos]);
  const momentoAbierto = abierto && momentos.find(m => m.id === abierto.id);

  const guardar = (entry) => {
    setHoja(null);
    onAddMomento(entry, { quiet: true });
    setCelebrando({ momento: { ...entry, time: new Date().toISOString() }, total: momentos.length + 1 });
  };

  let offset = 0;
  return (
    <div>
      <style>{CSS}</style>

      {/* Botón principal */}
      <button onClick={() => setHoja({})} aria-label="Agregar un momento" style={{ position: "relative", width: "100%", marginTop: 0, border: "none", textAlign: "left", background: "linear-gradient(180deg,#f07aa0,#e8608c)", borderRadius: 22, padding: "16px 16px 16px 18px", color: "#fff", boxShadow: `0 5px 0 ${ROSA_SOMBRA}`, display: "flex", alignItems: "center", cursor: "pointer", minHeight: 84 }}>
        <span style={{ width: 40, height: 40, borderRadius: "50%", background: "#fff", color: ROSA, fontFamily: FONT, fontWeight: 800, fontSize: "1.7rem", display: "grid", placeItems: "center", marginRight: 12, flex: "none", lineHeight: 1 }}>+</span>
        <span style={{ position: "relative", zIndex: 1 }}>
          <span style={{ display: "block", fontFamily: FONT, fontWeight: 800, fontSize: "1.25rem", lineHeight: 1.05 }}>Agregar un<br />momento</span>
          <span style={{ display: "block", fontSize: "0.74rem", fontWeight: 800, marginTop: 4 }}>Que no se les olvide <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 50, padding: "1px 7px", marginLeft: 3 }}>+5 🌿</span></span>
        </span>
        <img src="/lessons/lenguajes/pandas_corazon.png" alt="" style={{ position: "absolute", right: -2, bottom: -2, width: 128, pointerEvents: "none" }} />
      </button>

      {/* El tendedero */}
      {grupos.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: 18, background: "#fff", borderRadius: 22, padding: "18px 18px 0", border: `1.5px solid ${C.border}`, overflow: "hidden" }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.1rem", color: C.dark }}>Su tendedero está vacío</div>
          <div style={{ fontSize: "0.84rem", fontWeight: 700, color: C.inkM, lineHeight: 1.5, marginTop: 4 }}>Agreguen su primer recuerdo: los tacos de anoche, una risa, una primera vez. Lo pequeño también cuenta.</div>
          <img src="/lessons/lenguajes/pandas_sentados.png" alt="" style={{ width: 200, marginTop: 8, display: "block", marginLeft: "auto", marginRight: "auto" }} />
        </div>
      ) : grupos.map(g => {
        const bloque = (
          <div key={g.clave} style={{ marginTop: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: FONT, fontWeight: 800, color: ROSA_INK, fontSize: "0.92rem", margin: "0 2px 4px" }}>
              <span>{g.titulo}</span>
              <span style={{ flex: 1, height: 2, background: "repeating-linear-gradient(90deg,#e7a9bc 0 6px,transparent 6px 11px)" }} />
              <span style={{ fontFamily: "'Nunito',sans-serif", fontSize: "0.7rem", color: C.inkL }}>{g.items.length > 3 ? "Desliza →" : `${g.items.length} 📸`}</span>
            </div>
            <Tendedero grupo={g} offset={offset} autorDe={autorDe} onAbrir={(m, i) => setAbierto({ id: m.id, i })} />
          </div>
        );
        offset += g.items.length;
        return bloque;
      })}

      {/* Revivir un recuerdo */}
      {revivir && (
        <button onClick={() => setAbierto({ id: revivir.momento.id, i: 0 })} style={{ width: "100%", marginTop: 14, textAlign: "left", background: "#fff6d9", border: "2px dashed #e5c46a", borderRadius: 18, padding: "11px 12px", display: "flex", gap: 10, alignItems: "center", cursor: "pointer" }}>
          <span style={{ fontSize: "1.9rem" }}>💌</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontSize: "0.64rem", fontWeight: 900, color: "#b08420", letterSpacing: "0.06em" }}>{revivir.etiqueta}</span>
            <span style={{ display: "block", fontFamily: FONT, fontWeight: 800, fontSize: "0.94rem", color: C.dark, lineHeight: 1.15, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>“{revivir.momento.title}”</span>
          </span>
          <span style={{ background: C.gold, color: "#fff", fontWeight: 900, fontSize: "0.72rem", borderRadius: 50, padding: "6px 11px", boxShadow: "0 3px 0 #a87b25", flex: "none" }}>Revivir 💗</span>
        </button>
      )}

      {/* Ideas para empezar */}
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "0.95rem", color: C.dark, margin: "16px 2px 8px" }}>¿No se les ocurre? 💡</div>
      <div className="mom-scroll" style={{ display: "flex", gap: 7, overflowX: "auto", margin: "0 -14px", padding: "0 14px 4px", scrollbarWidth: "none" }}>
        {IDEAS_MOMENTO.map(idea => {
          const st = STICKERS_MOMENTO.find(s => s.id === idea.sticker);
          return (
            <button key={idea.texto} onClick={() => setHoja({ sticker: idea.sticker, placeholder: idea.texto })} style={{ flex: "none", background: "#fff", border: `2px solid ${C.border}`, borderRadius: 50, padding: "7px 12px", fontFamily: "'Nunito',sans-serif", fontSize: "0.76rem", fontWeight: 800, color: C.inkM, cursor: "pointer", whiteSpace: "nowrap" }}>
              {st?.emoji} {idea.texto}
            </button>
          );
        })}
      </div>

      {hoja && <HojaNuevo inicial={hoja} onCerrar={() => setHoja(null)} onGuardar={guardar} />}
      {momentoAbierto && (
        <Detalle m={momentoAbierto} i={abierto.i} autor={autorDe(momentoAbierto)} uid={user?.uid || "yo"} onCerrar={() => setAbierto(null)} onCorazon={onToggleHeart} onQuitarFoto={onQuitarFoto} />
      )}
      {celebrando && (
        <Celebracion momento={celebrando.momento} total={celebrando.total} pareja={!user?.isGuest && user?.code ? pareja : ""} onCerrar={() => setCelebrando(null)} />
      )}
    </div>
  );
}
