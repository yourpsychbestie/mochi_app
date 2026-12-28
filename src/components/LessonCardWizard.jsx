import React, { useState, useRef, useEffect } from "react";
import { InicioLeccion } from "../lessons/componentes/Objetivo";
import { OBJETIVOS, LETRERO_LECCION } from "../content/objetivos";

const C = {
  cream: "#ded0f2", cream2: "#f8f3fc", dark: "#3f2f5a",
  olive: "#8b6fc9", oliveL: "#b8a0e8", gold: "#d9a441",
  salmon: "#e8608c", sky: "#8b9fe0", sand: "#ddc9f0", sandL: "#f3ecfb",
  white: "#faf7fc", ink: "#3a2a52", inkM: "#6b5a87", inkL: "#9c8cb5",
  border: "rgba(58,42,82,0.16)", line: "rgba(58,42,82,0.09)",
  pink: "#e8c4f0", rose: "#c77fc2",
  mint: "#c8e8c0", teal: "#4f8a6e",
};

const buildSlides = (lesson) => [
  {
    type: "intro",
    title: `${lesson.emoji} Introducción`,
    body: lesson.intro,
    image: lesson.illustrations?.[0],
    emoji: lesson.emoji,
  },
  ...lesson.sections.map((s, i) => ({
    type: "section",
    title: `${s.icon || "🐼"} ${s.title}`,
    body: s.body,
    image: lesson.illustrations?.[i + 1],
    emoji: s.icon || "🐼",
  })),
  {
    type: "reflect",
    title: "🤔 Reflexionen juntos",
    body: lesson.reflect,
    image: lesson.illustrations?.[lesson.sections.length + 1],
    emoji: "🤔",
  },
];

// Todas las lecciones se deslizan en un carrusel horizontal.
// Con fullCardImages cada tarjeta es una imagen; sin ellas, cada tarjeta es texto.
// Si las tarjetas traen sus propios puntitos (cardsHaveDots), no se dibujan aquí.
export default function LessonCardWizard({ lesson, onComplete, onClose, completed, partnerStatus, nameA = "Persona A", nameB = "Persona B" }) {
  const slides = buildSlides(lesson);
  const conImagenes = !!lesson.fullCardImages;
  const objetivo = OBJETIVOS[lesson.id];
  const [presentada, setPresentada] = useState(!objetivo);
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState({});
  const containerRef = useRef(null);

  const isFirst = idx === 0;
  const isLast = idx === slides.length - 1;

  const go = (delta) => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTo({ left: (idx + delta) * el.clientWidth, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const newIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (newIdx !== idx) setIdx(newIdx);
  };

  // Primero su nombre y su objetivo, como las semillas
  if (!presentada) return <InicioLeccion nombre={LETRERO_LECCION[lesson.id] || lesson.title} objetivo={objetivo}
    imagen={{ src: `/lessons/inicio/${lesson.id}.webp`, w: 300, h: 180 }} onEmpezar={() => setPresentada(true)} onCerrar={onClose} />;

  return (
    <div style={fullStyles.wrap}>
      <button onClick={onClose} style={fullStyles.closeBtn}>✕</button>

      <div ref={containerRef} style={fullStyles.scroller} onScroll={handleScroll}>
        {slides.map((slide, i) => (
          <div key={i} style={fullStyles.slide}>
            {conImagenes && slide.image && !failed[i] ? (
              <img
                src={slide.image}
                alt={slide.title}
                draggable={false}
                style={fullStyles.cardImage}
                onError={() => setFailed((f) => ({ ...f, [i]: true }))}
              />
            ) : (
              <div style={fullStyles.fallbackCard}>
                {i === 0 && (
                  <>
                    <div style={fullStyles.lessonTitle}>{lesson.title}</div>
                    {lesson.tag && <div style={fullStyles.lessonTag}>{lesson.tag}</div>}
                  </>
                )}
                <div style={fullStyles.fallbackEmoji}>{slide.emoji}</div>
                <div style={fullStyles.fallbackTitle}>{slide.title.replace(slide.emoji, "").trim()}</div>
                <div style={fullStyles.fallbackBody}>{slide.body}</div>
                {i === slides.length - 1 && partnerStatus && (
                  <div style={fullStyles.partnerRow}>
                    <span style={{ ...fullStyles.partnerBadge, color: partnerStatus.owner ? C.olive : C.inkL }}>
                      🐼 {nameA} {partnerStatus.owner ? "✓" : "pendiente"}
                    </span>
                    <span style={{ ...fullStyles.partnerBadge, color: partnerStatus.partner ? C.teal : C.inkL }}>
                      🐾 {nameB} {partnerStatus.partner ? "✓" : "pendiente"}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {!(conImagenes && lesson.cardsHaveDots) && (
        <div style={fullStyles.dotsRow}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i - idx)}
              style={{
                ...fullStyles.dot,
                background: i === idx ? C.olive : C.sand,
                transform: i === idx ? "scale(1.25)" : "scale(1)",
              }}
              aria-label={`Ir a tarjeta ${i + 1}`}
            />
          ))}
        </div>
      )}

      <div style={fullStyles.footer}>
        <button
          onClick={() => go(-1)}
          disabled={isFirst}
          style={isFirst ? { ...fullStyles.navBtn, ...fullStyles.navBtnDisabled } : fullStyles.navBtn}
        >
          ← Anterior
        </button>

        {isLast ? (
          completed ? (
            <div style={fullStyles.completedMini}>✓ Completada</div>
          ) : (
            <button onClick={onComplete} style={{ ...fullStyles.navBtn, ...fullStyles.navBtnPrimary }}>
              ✓ Completar · +10 🌿
            </button>
          )
        ) : (
          <button onClick={() => go(1)} style={{ ...fullStyles.navBtn, ...fullStyles.navBtnPrimary }}>
            Siguiente →
          </button>
        )}
      </div>
    </div>
  );
}

const fullStyles = {
  wrap: {
    position: "relative",
    width: "100%",
    height: "100%",
    background: "#efe9f8",
    display: "flex",
    flexDirection: "column",
  },
  closeBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
    background: "rgba(255,255,255,0.85)",
    border: "none",
    borderRadius: 999,
    width: 38,
    height: 38,
    fontSize: "1.1rem",
    cursor: "pointer",
    color: C.inkM,
    boxShadow: "0 2px 8px rgba(58,42,82,0.12)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  scroller: {
    flex: 1,
    minHeight: 0,
    display: "flex",
    overflowX: "auto",
    overflowY: "hidden",
    scrollSnapType: "x mandatory",
    WebkitOverflowScrolling: "touch",
    overscrollBehaviorX: "contain",
    scrollbarWidth: "none",
  },
  slide: {
    flex: "0 0 100%",
    scrollSnapAlign: "center",
    scrollSnapStop: "always",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    boxSizing: "border-box",
    position: "relative",
  },
  cardImage: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    userSelect: "none",
  },
  fallbackCard: {
    width: "100%",
    maxWidth: 420,
    maxHeight: "100%",
    overflowY: "auto",
    boxSizing: "border-box",
    background: C.white,
    borderRadius: 24,
    padding: "56px 22px 28px",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(58,42,82,0.10)",
  },
  fallbackEmoji: { fontSize: "3rem", marginBottom: 10 },
  fallbackTitle: {
    fontFamily: "'Baloo 2', sans-serif",
    fontSize: "1.1rem",
    color: C.dark,
    fontWeight: 800,
    marginBottom: 8,
  },
  fallbackBody: {
    fontSize: "1rem",
    color: C.inkM,
    lineHeight: 1.6,
    whiteSpace: "pre-line",
  },
  lessonTitle: {
    fontFamily: "'Baloo 2', sans-serif",
    fontSize: "1.35rem",
    fontWeight: 800,
    color: C.dark,
    lineHeight: 1.2,
  },
  lessonTag: {
    display: "inline-block",
    marginTop: 8,
    marginBottom: 18,
    background: C.olive,
    color: C.cream2,
    borderRadius: 6,
    padding: "3px 10px",
    fontSize: "0.68rem",
    fontWeight: 800,
  },
  partnerRow: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 22,
  },
  partnerBadge: {
    fontSize: "0.78rem",
    fontWeight: 800,
    background: C.cream2,
    padding: "6px 12px",
    borderRadius: 999,
    border: `1.5px solid ${C.border}`,
  },
  dotsRow: {
    display: "flex",
    justifyContent: "center",
    gap: 7,
    paddingTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    border: "none",
    padding: 0,
    transition: "all 0.2s ease",
    cursor: "pointer",
  },
  footer: {
    display: "flex",
    gap: 10,
    width: "100%",
    maxWidth: 452,
    margin: "0 auto",
    padding: "10px 16px calc(14px + env(safe-area-inset-bottom))",
    boxSizing: "border-box",
  },
  navBtn: {
    flex: 1,
    border: "none",
    borderRadius: 14,
    padding: "12px 10px",
    fontFamily: "'Baloo 2', sans-serif",
    fontSize: "0.9rem",
    fontWeight: 700,
    cursor: "pointer",
    background: "rgba(255,255,255,0.95)",
    color: C.ink,
    boxShadow: "0 2px 8px rgba(58,42,82,0.15)",
  },
  navBtnPrimary: {
    background: C.olive,
    color: C.cream2,
  },
  navBtnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  completedMini: {
    flex: 1,
    textAlign: "center",
    borderRadius: 14,
    padding: "13px 10px",
    background: C.mint,
    color: C.dark,
    fontFamily: "'Baloo 2', sans-serif",
    fontSize: "0.95rem",
    fontWeight: 700,
  },
};

