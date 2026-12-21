// Componentes compartidos por las 5 lecciones de "Los 5 Lenguajes del Amor".
import React, { useEffect, useRef, useState } from "react";
import { usePantallaVisible } from "../usePantallaVisible";

export const T = {
  bg: "#F4EEFA",
  text: "#44365F",
  text2: "#725C9D",
  purple: "#8B72CC",
  pink: "#F28DA8",
  border: "#E2D5F2",
  selBg: "#EFE8FA",
  track: "#E6DCF4",
  placeholder: "#A99BC2",
  white: "#FFFFFF",
  // Juego de las gafas (semilla TCC): respuesta correcta en verde, la elegida por error en rosa suave
  ok: "#5FB98A",
  okBg: "#E6F5EC",
  pinkBg: "#FDEFF3",
  // Rosa para TEXTO con contraste AA (5.3:1 sobre blanco, 4.6:1 sobre el fondo). T.pink queda para fondos y adornos.
  pinkTexto: "#B8406A",
  okTexto: "#2F7D55",
  font: "'Nunito', system-ui, -apple-system, sans-serif",
  // Todas las semillas usan la misma letra en los títulos: la más gruesa de la app
  fontTitle: "'Baloo 2', 'Nunito', system-ui, sans-serif",
  side: 32,
  radius: 18,
  anim: "140ms ease-out",
};

export const LESSON_CSS = `
.mochi-lesson input::placeholder { color: ${T.placeholder}; opacity: 1; }
.mochi-lesson button { -webkit-tap-highlight-color: transparent; font-family: ${T.font}; }
.mochi-lesson button:disabled { cursor: default; }
.mochi-lesson .ml-press:active:not(:disabled) { transform: scale(0.98); }
.mochi-lesson .ml-snap::-webkit-scrollbar { display: none; }
@keyframes mlIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes mlTiembla { 0%, 100% { transform: none; } 20% { transform: translateX(-5px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(3px); } }
@media (prefers-reduced-motion: reduce) {
  .mochi-lesson *, .mochi-lesson *::before, .mochi-lesson *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
}
`;

export const titleStyle = { fontFamily: T.fontTitle, fontWeight: 800, fontStyle: "normal", color: T.text, textAlign: "center", margin: 0, lineHeight: 1.2 };

// ── Íconos ──
export const HeartIcon = ({ size = 16, color = T.pink }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill={color} d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2 0 3.4 1.1 4.2 2.3h2.4C14 6.1 15.4 5 17.4 5 21 5 23.1 8.6 21.6 11.9 19.5 16.4 12 21 12 21z"/></svg>
);
export const LockIcon = ({ size = 14, color = T.text2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill={color}/><path d="M8 10V7a4 4 0 018 0v3" stroke={color} strokeWidth="2.6" fill="none"/></svg>
);
const CheckMark = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

// ── ProgressBar ──
export function ProgressBar({ paso, total }) {
  const pct = Math.max(0, Math.min(1, paso / total)) * 100;
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={paso} aria-label={`Paso ${paso} de ${total}`}
      style={{ flex: 1, height: 7, borderRadius: 99, background: T.track, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 99, background: T.purple, transition: `width ${T.anim}` }} />
    </div>
  );
}

// ── ProgressDots ── un punto por paso
export function ProgressDots({ paso, total }) {
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={paso} aria-label={`Paso ${paso} de ${total}`}
      style={{ flex: 1, display: "flex", justifyContent: "center", gap: 8 }}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: i < paso ? T.purple : T.track, transition: `background ${T.anim}` }} />
      ))}
    </div>
  );
}

// ── PrimaryButton ── ancho completo, 56 px, píldora
export function PrimaryButton({ children, onClick, disabled, ariaLabel }) {
  return (
    <button type="button" className="ml-press" onClick={disabled ? undefined : onClick} disabled={disabled}
      aria-label={ariaLabel || (typeof children === "string" ? children : undefined)} aria-disabled={disabled}
      style={{ width: "100%", height: 56, borderRadius: 999, border: "none", background: T.purple, color: T.white,
        fontSize: 17, fontWeight: 800, opacity: disabled ? 0.45 : 1, cursor: "pointer",
        transition: `opacity ${T.anim}, transform ${T.anim}` }}>
      {children}
    </button>
  );
}

// ── SecondaryButton ── píldora blanca con borde, misma medida que el principal (no se encoge dentro de una columna flex)
// `disabled` (Semilla no.14): se ve apagado y no responde
export function SecondaryButton({ children, onClick, ariaLabel, style, disabled = false }) {
  return (
    <button type="button" className="ml-press" onClick={disabled ? undefined : onClick} disabled={disabled} aria-disabled={disabled}
      aria-label={ariaLabel || (typeof children === "string" ? children : undefined)}
      style={{ width: "100%", height: 56, flexShrink: 0, borderRadius: 999, border: `1.5px solid ${T.border}`, background: T.white, color: T.text,
        fontSize: 17, fontWeight: 800, cursor: "pointer", opacity: disabled ? 0.45 : 1, transition: `opacity ${T.anim}, transform ${T.anim}`, ...style }}>
      {children}
    </button>
  );
}

// ── Chip ── variante "pista" (borde rosa) y "canal" (seleccionado = relleno rosa)
// `estirar` reparte el ancho entre los chips de la fila (¿Cuándo?); con "texto", según lo largo de cada uno
// `disabled`: se ve apagado y no responde (Semilla no.10: "¿Cuándo?" fijo)
export function Chip({ label, selected, onClick, ariaLabel, role = "button", estirar = false, disabled = false }) {
  return (
    <button type="button" className="ml-press" onClick={disabled ? undefined : onClick} disabled={disabled} aria-disabled={disabled || undefined} aria-label={ariaLabel || label}
      role={role} {...(role === "radio" ? { "aria-checked": !!selected } : { "aria-pressed": !!selected })}
      style={{ minHeight: 44, padding: "0 12px", borderRadius: 999, ...(estirar ? { flex: estirar === "texto" ? "1 1 auto" : "1 1 0", minWidth: 0, padding: "0 6px" } : {}), border: `1.5px solid ${T.pink}`,
        background: selected ? T.pink : T.white, color: selected ? T.white : T.text,
        fontSize: 13.5, fontWeight: selected ? 800 : 600, cursor: disabled ? "default" : "pointer", whiteSpace: "nowrap", opacity: disabled ? 0.45 : 1,
        transition: `background ${T.anim}, color ${T.anim}, opacity ${T.anim}, transform ${T.anim}` }}>
      {label}
    </button>
  );
}

// ── OptionRow ── modo "checkbox" | "radio" | "grande" (botón centrado, pantalla 04)
// `detalle`: ejemplo en letra pequeña debajo del texto · `etiqueta`: píldora rosa arriba a la derecha ("Sugerido para ti")
// `nota`: aclaración más chica debajo del ejemplo · `imagen`: dibujo pequeño junto al texto (Semilla no.9)
// `tono` ("ok" | "suave"): colorea la opción al comprobar una respuesta (juego de las gafas de la semilla TCC)
export function OptionRow({ label, modo = "radio", selected, onClick, disabled = false, detalle, nota, imagen, etiqueta, tono }) {
  const borde = tono === "ok" ? T.ok : tono === "suave" ? T.pink : selected ? T.purple : T.border;
  const fondo = tono === "ok" ? T.okBg : tono === "suave" ? T.pinkBg : selected ? T.selBg : T.white;
  const grande = modo === "grande";
  const role = modo === "checkbox" ? "checkbox" : modo === "radio" ? "radio" : "button";
  const mark = modo === "checkbox" ? (
    <span style={{ width: 22, height: 22, flexShrink: 0, borderRadius: 6, border: `1.5px solid ${selected ? T.purple : T.border}`,
      background: selected ? T.purple : T.white, display: "flex", alignItems: "center", justifyContent: "center", transition: `all ${T.anim}` }}>
      {selected && <CheckMark />}
    </span>
  ) : modo === "radio" ? (
    <span style={{ width: 22, height: 22, flexShrink: 0, borderRadius: "50%", border: `1.5px solid ${selected ? T.purple : T.border}`,
      background: T.white, display: "flex", alignItems: "center", justifyContent: "center", transition: `all ${T.anim}` }}>
      <span style={{ width: 11, height: 11, borderRadius: "50%", background: T.purple, transform: `scale(${selected ? 1 : 0})`, transition: `transform ${T.anim}` }} />
    </span>
  ) : null;
  return (
    <button type="button" className="ml-press" onClick={disabled ? undefined : onClick} role={role} disabled={disabled} aria-disabled={disabled || undefined}
      {...(role !== "button" ? { "aria-checked": !!selected } : {})}
      aria-label={[etiqueta, label, detalle, nota].filter(Boolean).join(". ")}
      style={{ position: "relative", width: "100%", minHeight: grande ? 58 : 54, padding: grande ? "0 18px" : detalle ? "16px 16px" : "12px 16px", borderRadius: T.radius,
        border: `1.5px solid ${borde}`, background: fondo,
        display: "flex", alignItems: detalle ? "flex-start" : "center", justifyContent: grande ? "center" : "flex-start", gap: 14,
        color: T.text, fontSize: grande ? 17 : 15, fontWeight: selected || grande || detalle ? 800 : 600, textAlign: "left",
        cursor: "pointer", opacity: disabled ? 0.45 : 1, transition: `background ${T.anim}, border-color ${T.anim}, opacity ${T.anim}, transform ${T.anim}` }}>
      {etiqueta && (
        <span aria-hidden="true" style={{ position: "absolute", top: -11, right: 12, padding: "3px 14px", borderRadius: 999, background: T.pink,
          color: T.white, fontSize: 12, fontWeight: 800, lineHeight: 1.3 }}>{etiqueta}</span>
      )}
      {mark}
      {imagen && <span style={{ width: 40, flexShrink: 0 }}><PandaArt img={imagen} letra={6} /></span>}
      <span style={{ flex: grande ? "0 1 auto" : 1, lineHeight: 1.3 }}>
        {label}
        {detalle && <span style={{ display: "block", marginTop: 4, color: T.text2, fontSize: 13, fontWeight: 600, lineHeight: 1.35 }}>{detalle}</span>}
        {nota && <span style={{ display: "block", marginTop: 4, color: T.text2, fontSize: 12, fontWeight: 600, lineHeight: 1.35 }}>{nota}</span>}
      </span>
    </button>
  );
}

// ── PhraseCard ── frase con corazón rosa; editable y borrable si se pasan los handlers
export function PhraseCard({ texto, onEdit, onDelete }) {
  const [editando, setEditando] = useState(false);
  const [val, setVal] = useState(texto);
  useEffect(() => setVal(texto), [texto]);
  const guardar = () => {
    setEditando(false);
    const t = val.trim();
    if (!t) setVal(texto);
    else if (t !== texto) onEdit?.(t);
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 54, padding: "6px 4px 6px 16px", background: T.white,
      border: `1.5px solid ${T.border}`, borderRadius: T.radius, animation: `mlIn ${T.anim}` }}>
      <HeartIcon size={15} />
      {editando ? (
        <input autoFocus value={val} onChange={e => setVal(e.target.value)} onBlur={guardar}
          onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); if (e.key === "Escape") { setVal(texto); setEditando(false); } }}
          aria-label="Editar frase"
          style={{ flex: 1, minWidth: 0, border: "none", outline: "none", background: "transparent", color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, padding: "10px 0" }} />
      ) : (
        <button type="button" onClick={onEdit ? () => setEditando(true) : undefined} disabled={!onEdit}
          aria-label={onEdit ? `Editar: ${texto}` : texto}
          style={{ flex: 1, minHeight: 44, border: "none", background: "transparent", color: T.text, fontSize: 15, fontWeight: 600,
            textAlign: "left", padding: "4px 0", lineHeight: 1.3, cursor: onEdit ? "text" : "default" }}>
          {texto}
        </button>
      )}
      {onDelete && !editando && (
        <button type="button" onClick={onDelete} aria-label={`Borrar: ${texto}`}
          style={{ width: 44, height: 44, flexShrink: 0, border: "none", background: "transparent", color: T.placeholder, fontSize: 20, cursor: "pointer" }}>
          ×
        </button>
      )}
    </div>
  );
}

// ── Toggle ── interruptor; `label` es la etiqueta accesible
export function Toggle({ checked, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={!!checked} aria-label={label} onClick={() => onChange(!checked)}
      style={{ width: 56, height: 44, flexShrink: 0, border: "none", background: "transparent", padding: 0, display: "flex", alignItems: "center", justifyContent: "flex-end", cursor: "pointer" }}>
      <span style={{ width: 50, height: 30, borderRadius: 99, background: checked ? T.purple : T.track, position: "relative", transition: `background ${T.anim}` }}>
        <span style={{ position: "absolute", top: 3, left: 3, width: 24, height: 24, borderRadius: "50%", background: T.white,
          boxShadow: "0 1px 3px rgba(68,54,95,0.25)", transform: `translateX(${checked ? 20 : 0}px)`, transition: `transform ${T.anim}` }} />
      </span>
    </button>
  );
}

// ── ToggleCard ── tarjeta blanca con texto en bold y un Toggle ("Sin celulares")
export function ToggleCard({ label, checked, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 64, padding: "6px 16px 6px 20px", background: T.white,
      border: `1.5px solid ${T.border}`, borderRadius: T.radius }}>
      <span style={{ flex: 1, fontSize: 16, fontWeight: 800, color: T.text }}>{label}</span>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </div>
  );
}

// ── PlanCard ── "Plan de la semana" / "Reto de la semana": etiqueta rosa, título y detalles separados por " · "
export function PlanCard({ titulo, texto, detalles = [] }) {
  const linea = detalles.filter(Boolean).join(" · ");
  return (
    <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "16px 18px", textAlign: "left" }}>
      <div style={{ color: T.pink, fontSize: 12.5, fontWeight: 800 }}>{titulo}</div>
      <div style={{ color: T.text, fontSize: 17, fontWeight: 800, marginTop: 4, lineHeight: 1.3 }}>{texto}</div>
      {linea && <div style={{ color: T.text2, fontSize: 12.5, fontWeight: 600, marginTop: 8, lineHeight: 1.4 }}>{linea}</div>}
    </div>
  );
}

// ── ReasonCard ── una tarjeta por motivo; varias se deslizan en horizontal
export function ReasonCard({ texto }) {
  return (
    <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "22px 20px",
      color: T.text, fontSize: 16, fontWeight: 600, lineHeight: 1.5, whiteSpace: "pre-line" }}>
      {texto}
    </div>
  );
}

export function ReasonCarousel({ textos }) {
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  const onScroll = () => {
    const el = ref.current;
    if (el) setIdx(Math.round(el.scrollLeft / el.clientWidth));
  };
  if (textos.length === 1) return <ReasonCard texto={textos[0]} />;
  return (
    <div>
      <div ref={ref} onScroll={onScroll} className="ml-snap" aria-roledescription="carrusel"
        style={{ display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", gap: 0, scrollbarWidth: "none" }}>
        {textos.map((t, i) => (
          <div key={i} aria-label={`Tarjeta ${i + 1} de ${textos.length}`} style={{ flex: "0 0 100%", scrollSnapAlign: "center", padding: "0 2px", boxSizing: "border-box" }}>
            <ReasonCard texto={t} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14 }} aria-hidden="true">
        {textos.map((_, i) => (
          <span key={i} style={{ width: i === idx ? 18 : 7, height: 7, borderRadius: 99, background: i === idx ? T.purple : T.track, transition: `all ${T.anim}` }} />
        ))}
      </div>
    </div>
  );
}

// ── PandaArt ── ilustración; si falta el archivo muestra un placeholder del mismo tamaño
// `letra`: tamaño del nombre del archivo que falta, para dibujos pequeños
export function PandaArt({ img, maxH, letra = 12 }) {
  const [falla, setFalla] = useState(false);
  if (!img) return null;
  const box = { width: "100%", maxWidth: img.w, aspectRatio: `${img.w} / ${img.h}`, margin: "0 auto", maxHeight: maxH };
  if (falla) {
    return (
      <div style={{ ...box, border: `1.5px dashed ${T.placeholder}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", color: T.placeholder, fontSize: letra, lineHeight: 1.2, textAlign: "center", overflowWrap: "anywhere", boxSizing: "border-box", fontWeight: 700 }}>
        Falta {img.src.split("/").pop()}
      </div>
    );
  }
  return <img src={img.src} alt="" onError={() => setFalla(true)} style={{ ...box, display: "block", objectFit: "contain" }} />;
}

// ── LessonScreen ── fondo, safe areas reales, márgenes de 32 px y botón fijo abajo
// `onAtras`: flecha para regresar (solo el test de la Semilla no.6)
export function LessonScreen({ paso, total, puntos = false, onCerrar, onAtras, boton, children, centrado = false }) {
  const scrollRef = useRef(null);
  const visible = usePantallaVisible();
  useEffect(() => { scrollRef.current?.scrollTo?.(0, 0); }, [children?.key]);
  return (
    <div className="mochi-lesson" style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 6000, background: T.bg, fontFamily: T.font, color: T.text, display: "flex", justifyContent: "center" }}>
      <style>{LESSON_CSS}</style>
      <div style={{ width: "100%", maxWidth: 480, height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={{ paddingTop: "calc(var(--margen-arriba, 0px) + 12px)", paddingLeft: T.side - 12, paddingRight: T.side, display: "flex", alignItems: "center", gap: 4, minHeight: 44 }}>
          {onCerrar ? (
            <button type="button" onClick={onCerrar} aria-label="Salir de la semilla (tu avance se guarda)"
              style={{ width: 44, height: 44, flexShrink: 0, border: "none", background: "transparent", color: T.placeholder, fontSize: 22, cursor: "pointer" }}>
              ×
            </button>
          ) : <span style={{ width: 44 }} />}
          {onAtras && (
            <button type="button" onClick={onAtras} aria-label="Regresar a la pregunta anterior"
              style={{ width: 44, height: 44, flexShrink: 0, border: "none", background: "transparent", color: T.text2, fontSize: 28, lineHeight: 1, cursor: "pointer" }}>
              ‹
            </button>
          )}
          {paso ? (puntos ? <ProgressDots paso={paso} total={total} /> : <ProgressBar paso={paso} total={total} />) : <span style={{ flex: 1 }} />}
        </div>
        <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: `20px ${T.side}px 16px`, display: "flex", flexDirection: "column", justifyContent: centrado ? "center" : "flex-start" }}>
          {children}
        </div>
        {boton && (
          <div style={{ padding: `12px ${T.side}px calc(env(safe-area-inset-bottom, 0px) + 16px)` }}>
            {boton}
          </div>
        )}
      </div>
    </div>
  );
}
