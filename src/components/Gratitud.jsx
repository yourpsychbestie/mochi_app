import React, { useEffect, useMemo, useRef, useState } from "react";
import { C } from "../constants/colors";
import { fechaMomento, ordenarMomentos } from "../logic/momentos";
import {
  CUALIDADES, IDEAS_GRACIAS, TEXTO_MAX, cualidadDe, florDe,
  textoGracias, esMia, campoPorMes, paginas,
} from "../logic/gratitud";

// ═══════════════════════════════════════════════
// GRATITUD — el campo de las gracias
// Reconocer a la persona y no solo el favor (Algoe) alimenta el cariño y la
// admiración (Gottman): por eso cada flor lleva una cualidad.
// ═══════════════════════════════════════════════

const FONT = "'Baloo 2',sans-serif";
const LINEA = "#3e3c3e";
const PASTO = "#a9d68c";
const CIELO = "#c2a8ea";
const ALTO_CAMPO = 278;

// Lugares de una página, en el orden en que se llenan: la más nueva va al centro
const LUGARES = [
  { x: 50, y: 20, h: 92, g: 0 },
  { x: 71, y: 26, h: 68, g: 4 },
  { x: 28, y: 24, h: 68, g: 3 },
  { x: 89, y: 18, h: 68, g: -3 },
  { x: 10, y: 16, h: 66, g: -5 },
  { x: 69, y: 101, h: 54, g: -3 },
  { x: 32, y: 101, h: 54, g: 3 },
  { x: 87, y: 91, h: 56, g: 4 },
  { x: 13, y: 92, h: 56, g: -4 },
];

const CSS = `
@keyframes gratBrote { 0% { transform: translateX(-50%) scale(0); } 65% { transform: translateX(-50%) scale(1.15); } 100% { transform: translateX(-50%) scale(1); } }
@keyframes gratHoja { from { transform: translateY(100%); } to { transform: translateY(0); } }
.grat-scroll::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { .grat-anim { animation: none !important; } }
`;

const florSrc = (color) => `/gratitud/flor-${color}.webp`;

const fechaNota = (g) => {
  const f = fechaMomento(g);
  if (!f) return g?.date || "";
  if (f.toDateString() === new Date().toDateString()) return "Hoy";
  return f.toLocaleDateString("es-MX", { day: "numeric", month: "short" });
};

const botonGrande = (listo = true) => ({
  width: "100%", border: "none", borderRadius: 20, padding: "13px", fontFamily: FONT, fontWeight: 800, fontSize: "1.2rem",
  color: listo ? "#fff" : C.inkM, background: listo ? "#e8608c" : "#e4daf0", boxShadow: listo ? "0 5px 0 #b8456c" : "none", cursor: listo ? "pointer" : "default",
});

// ── Hoja para dar las gracias. `diaria` es la que sale sola al abrir la app ──
export function HojaGracias({ pareja, onPlantar, onCerrar, diaria = false }) {
  const [texto, setTexto] = useState("");
  const [cualidad, setCualidad] = useState(null);
  const [plantada, setPlantada] = useState(false);
  const campo = useRef(null);
  const frase = textoGracias(texto);
  const elegida = cualidadDe(cualidad);
  const listo = Boolean(frase && elegida);
  const conIdeas = !texto.trim() || IDEAS_GRACIAS.includes(texto.trim());

  // La diaria se despide sola después de ver brotar la flor
  const cerrar = useRef(onCerrar);
  cerrar.current = onCerrar;
  useEffect(() => {
    if (!plantada) return;
    const t = setTimeout(() => cerrar.current(), 2200);
    return () => clearTimeout(t);
  }, [plantada]);

  const plantar = () => {
    if (!listo || plantada) return;
    if (diaria) setPlantada(true);
    onPlantar({ text: frase, cualidad });
  };
  const pregunta = { display: "block", fontFamily: FONT, fontWeight: 800, fontSize: "1.05rem", color: C.dark, margin: "13px 0 7px" };

  return (
    <div onClick={onCerrar} style={{ position: "fixed", inset: 0, zIndex: 6000, background: "rgba(40,25,60,0.45)", display: "flex", alignItems: "flex-end", animation: "fadeInOverlay 0.2s ease", fontFamily: "'Nunito',sans-serif" }}>
      <style>{CSS}</style>
      <div className="grat-anim" role="dialog" aria-modal="true" aria-label={`Una flor para ${pareja}`} onClick={e => e.stopPropagation()} style={{ width: "100%", maxHeight: "calc(100% - var(--margen-arriba, 0px) - 24px)", overflowY: "auto", boxSizing: "border-box", background: C.white, borderRadius: "28px 28px 0 0", padding: "12px 18px calc(env(safe-area-inset-bottom, 0px) + 22px)", animation: "gratHoja 0.3s ease" }}>
        <div style={{ width: 38, height: 5, background: "#d8cde6", borderRadius: 5, margin: "0 auto 8px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.3rem", lineHeight: 1.1, color: C.dark, overflowWrap: "anywhere" }}>{plantada ? "¡Flor plantada!" : `Una flor para ${pareja}`}</div>
          <button onClick={onCerrar} aria-label="Cerrar" style={{ width: 40, height: 40, flex: "none", borderRadius: "50%", border: "none", background: C.sandL, color: C.inkM, fontWeight: 900, fontSize: "1rem", cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ position: "relative", height: 128, marginTop: 8, borderRadius: 20, border: `2.5px solid ${LINEA}`, background: CIELO, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "-10%", width: "120%", height: 70, bottom: -26, boxSizing: "border-box", background: PASTO, border: `2.5px solid ${LINEA}`, borderRadius: "50% 50% 0 0 / 60% 60% 0 0" }} />
          {/* La flor está desde el inicio (rosa) y toma el color de la cualidad al elegirla */}
          <img key={`${cualidad}${plantada}`} className="grat-anim" src={florSrc(florDe({ cualidad }).color)} alt="" style={{ position: "absolute", left: "50%", bottom: 14, height: 98, transform: "translateX(-50%)", transformOrigin: "50% 100%", animation: "gratBrote 0.45s ease both" }} />
        </div>

        {plantada ? (
          <div role="status" style={{ textAlign: "center", padding: "18px 0 10px", fontWeight: 800, fontSize: "1rem", color: C.inkM }}>Ya está en el campo de {pareja}.</div>
        ) : (
          <>
            <label htmlFor="grat-texto" style={pregunta}>Gracias por…</label>
            <textarea id="grat-texto" ref={campo} value={texto} onChange={e => setTexto(e.target.value.slice(0, TEXTO_MAX))} autoCapitalize="none" placeholder="esperarme a cenar aunque salí tarde" rows={2}
              style={{ display: "block", width: "100%", boxSizing: "border-box", background: "#fff", border: `2px solid ${texto ? C.olive : C.border}`, borderRadius: 16, padding: "11px 13px", fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: "16px", lineHeight: 1.35, color: C.ink, outline: "none", resize: "none" }} />
            {conIdeas && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 8 }}>
                {IDEAS_GRACIAS.map(idea => (
                  <button key={idea} onClick={() => { setTexto(`${idea} `); campo.current?.focus(); }} style={{ background: "#fff", border: `2px solid ${C.border}`, borderRadius: 50, padding: "7px 10px", fontFamily: "'Nunito',sans-serif", fontSize: "0.82rem", fontWeight: 800, color: C.inkM, cursor: "pointer" }}>{idea}</button>
                ))}
              </div>
            )}
            <div id="grat-cualidad" style={pregunta}>¿Qué ves en {pareja}?</div>
            <div role="radiogroup" aria-labelledby="grat-cualidad" style={{ display: "grid", gridTemplateColumns: `repeat(${CUALIDADES.length}, minmax(0, 1fr))`, gap: 6 }}>
              {CUALIDADES.map(c => {
                const on = c.id === cualidad;
                return (
                  <button key={c.id} role="radio" aria-checked={on} onClick={() => setCualidad(c.id)} style={{ background: on ? c.bg : "#fff", border: `2.5px solid ${on ? LINEA : C.border}`, borderRadius: 16, padding: "7px 0 5px", fontFamily: "'Nunito',sans-serif", fontSize: "clamp(0.7rem, 3.5vw, 0.85rem)", fontWeight: 800, color: on ? c.ink : C.inkM, cursor: "pointer" }}>
                    <img src={florSrc(c.color)} alt="" style={{ display: "block", height: 42, margin: "0 auto 3px" }} />{c.label}
                  </button>
                );
              })}
            </div>
            <button onClick={plantar} disabled={!listo} style={{ ...botonGrande(listo), marginTop: 17 }}>{listo ? "Plantar la flor" : frase ? "Elige qué ves" : "Completa la frase"}</button>
            {diaria && <button onClick={onCerrar} style={{ display: "block", width: "100%", minHeight: 44, marginTop: 8, border: "none", background: "transparent", fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: "0.9rem", color: C.inkM, cursor: "pointer" }}>Hoy no, gracias</button>}
          </>
        )}
      </div>
    </div>
  );
}

// ── El campo de un mes: el pasto se queda quieto y las flores se deslizan ──
function Campo({ mes, elegidaId, brotaNueva, onElegir, onAntes, onDespues }) {
  const hojas = useMemo(() => paginas(mes.items), [mes]);
  const tira = useRef(null);
  const [hoja, setHoja] = useState(0);
  const alDeslizar = () => {
    const el = tira.current;
    if (!el?.clientWidth) return;
    const n = Math.min(hojas.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth)));
    if (n === hoja) return;
    setHoja(n);
    if (hojas[n][0]) onElegir(hojas[n][0].id);
  };
  const lugar = hojas[hoja]?.findIndex(g => g.id === elegidaId) ?? -1;
  const n = mes.items.length;
  const flecha = (accion, nombre, dibujo) => (
    <button onClick={accion || undefined} disabled={!accion} aria-label={nombre} style={{ width: 40, height: 40, borderRadius: "50%", border: "none", background: "#fff", color: C.dark, fontFamily: FONT, fontWeight: 800, fontSize: "1.3rem", lineHeight: 1, cursor: "pointer", visibility: accion ? "visible" : "hidden" }}>{dibujo}</button>
  );
  return (
    <div style={{ position: "relative", height: ALTO_CAMPO, borderRadius: 24, border: `2.5px solid ${LINEA}`, background: CIELO, marginBottom: 14 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 21, overflow: "hidden" }}>
        <img src="/raices/panda-asomado.webp" alt="" style={{ position: "absolute", width: 130, left: "50%", marginLeft: -65, top: 41 }} />
        <div style={{ position: "absolute", left: "-12%", width: "124%", height: 172, bottom: -14, boxSizing: "border-box", background: PASTO, border: `2.5px solid ${LINEA}`, borderRadius: "50% 50% 0 0 / 34% 34% 0 0" }} />
        <div ref={tira} onScroll={alDeslizar} className="grat-scroll" style={{ position: "absolute", inset: 0, display: "flex", overflowX: "auto", overflowY: "hidden", scrollSnapType: "x mandatory", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
          {hojas.map((items, p) => (
            <div key={p} style={{ position: "relative", flex: "0 0 100%", height: "100%", scrollSnapAlign: "start" }}>
              {items.map((g, i) => {
                const l = LUGARES[i];
                const { color } = florDe(g);
                const cualidad = cualidadDe(g.cualidad)?.label.toLowerCase();
                const sel = g.id === elegidaId;
                return (
                  <button key={g.id} onClick={() => onElegir(g.id)} aria-pressed={sel} aria-label={`Flor${cualidad ? ` de ${cualidad}` : ""}, ${fechaNota(g)}`}
                    className="grat-anim" style={{ position: "absolute", left: `${l.x}%`, bottom: l.y, padding: 0, border: "none", background: "none", cursor: "pointer", transform: "translateX(-50%)", transformOrigin: "50% 100%", animation: brotaNueva && p === 0 && i === 0 ? "gratBrote 0.7s ease 0.25s both" : "none", filter: sel ? "drop-shadow(0 0 6px #fff) drop-shadow(0 0 6px #fff)" : "none" }}>
                    <img src={florSrc(color)} alt="" draggable={false} style={{ display: "block", height: l.h, transform: `rotate(${l.g}deg)`, transformOrigin: "50% 100%" }} />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 8, right: 8, top: 8, display: "flex", alignItems: "center", justifyContent: "space-between", pointerEvents: "none" }}>
        <span style={{ pointerEvents: "auto" }}>{flecha(onAntes, "Mes anterior", "‹")}</span>
        <span aria-live="polite" style={{ background: "#fff", borderRadius: 50, padding: "4px 14px", fontFamily: FONT, fontWeight: 800, fontSize: "0.9rem", color: C.dark }}>{mes.titulo}{n > 0 && ` · ${n} ${n === 1 ? "flor" : "flores"}`}</span>
        <span style={{ pointerEvents: "auto" }}>{flecha(onDespues, "Mes siguiente", "›")}</span>
      </div>
      {hojas.length > 1 && (
        <div aria-hidden="true" style={{ position: "absolute", bottom: 7, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 5, pointerEvents: "none" }}>
          {hojas.map((_, p) => <span key={p} style={{ width: 7, height: 7, borderRadius: "50%", background: p === hoja ? LINEA : "rgba(255,255,255,0.8)" }} />)}
        </div>
      )}
      {/* La puntita de la nota señala la flor elegida */}
      {lugar >= 0 && <div aria-hidden="true" style={{ position: "absolute", zIndex: 1, left: `${LUGARES[lugar].x}%`, marginLeft: -9, bottom: -28, width: 18, height: 18, boxSizing: "border-box", background: "#fffaf0", border: `solid ${LINEA}`, borderWidth: "2.5px 0 0 2.5px", transform: "rotate(45deg)" }} />}
    </div>
  );
}

export default function GratitudSection({ user, gratitud = [], onAddGratitud }) {
  const [vista, setVista] = useState("mi"); // "mi" = las que recibí, "pareja" = las que di
  const [mesN, setMesN] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [hoja, setHoja] = useState(false);
  const [brota, setBrota] = useState(false);

  const partes = String(user?.names || "").split("&").map(s => s.trim()).filter(Boolean);
  const soyA = user?.isOwner !== false;
  const miNombre = (soyA ? partes[0] : partes[1]) || partes[0] || "";
  const otra = soyA ? partes[1] : partes[0];
  const pareja = otra && otra !== "?" ? otra : "tu pareja";

  const meses = useMemo(() => campoPorMes(
    ordenarMomentos(gratitud).filter(g => esMia(g, user, miNombre) === (vista === "pareja"))
  ), [gratitud, user, miNombre, vista]);
  const mes = meses[Math.min(mesN, meses.length - 1)];
  const nota = mes.items.find(g => g.id === elegida) || mes.items[0];
  const cualidad = cualidadDe(nota?.cualidad);

  const ir = (n) => { setMesN(n); setElegida(null); setBrota(false); };
  const cambiarVista = (v) => { setVista(v); ir(0); };
  const plantar = (entry) => {
    setHoja(false);
    cambiarVista("pareja");
    setBrota(true);
    onAddGratitud(entry);
  };

  return (
    <div>
      <style>{CSS}</style>
      <div role="group" aria-label="De quién es el campo" style={{ display: "flex", background: "#fff", borderRadius: 50, padding: 4, marginBottom: 10, border: `2px solid ${C.border}` }}>
        {[["mi", "Para mí"], ["pareja", `Para ${pareja}`]].map(([id, label]) => (
          <button key={id} aria-pressed={vista === id} onClick={() => cambiarVista(id)} style={{ flex: 1, minWidth: 0, minHeight: 40, border: "none", borderRadius: 50, padding: "6px 10px", fontFamily: FONT, fontWeight: 800, fontSize: "0.95rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", background: vista === id ? C.dark : "transparent", color: vista === id ? "#fff" : C.inkM, cursor: "pointer" }}>{label}</button>
        ))}
      </div>

      <Campo key={`${vista}-${mes.clave}`} mes={mes} elegidaId={nota?.id} brotaNueva={brota} onElegir={setElegida}
        onAntes={mesN < meses.length - 1 ? () => ir(mesN + 1) : null} onDespues={mesN > 0 ? () => ir(mesN - 1) : null} />

      <div style={{ background: "#fffaf0", border: `2.5px solid ${LINEA}`, borderRadius: 20, padding: "12px 14px" }}>
        {nota ? (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: "0.82rem", fontWeight: 800, color: C.inkM }}>
              <span>{vista === "mi" ? `De ${nota.authorName || pareja}` : "De ti"}</span><span>{fechaNota(nota)}</span>
            </div>
            <div style={{ fontSize: "1rem", fontWeight: 700, lineHeight: 1.4, color: C.ink, marginTop: 5, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{nota.text}</div>
            {cualidad && <span style={{ display: "inline-block", marginTop: 9, background: cualidad.bg, color: cualidad.ink, borderRadius: 50, padding: "5px 12px", fontSize: "0.82rem", fontWeight: 800 }}>{vista === "mi" ? "Ve en ti" : `Ves en ${pareja}`}: {cualidad.label.toLowerCase()}</span>}
          </>
        ) : (
          <div style={{ textAlign: "center", fontSize: "0.95rem", fontWeight: 700, lineHeight: 1.45, color: C.inkM }}>
            {vista === "mi" ? `Aquí van a florecer las gracias que te dé ${pareja}.` : `Planta la primera flor del mes para ${pareja}.`}
          </div>
        )}
      </div>

      <button onClick={() => setHoja(true)} style={{ ...botonGrande(), marginTop: 14 }}>Dar las gracias a {pareja}</button>

      {hoja && <HojaGracias pareja={pareja} onPlantar={plantar} onCerrar={() => setHoja(false)} />}
    </div>
  );
}
