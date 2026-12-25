// "Mi frasquito": un frasco con una estrellita de papel por cada cosa bonita que la persona escribió.
// Privado, solo lo ve quien lo escribió. Diseño aprobado el 22 dic 2026 (Canva DAHehSHV90g).
import React, { useEffect, useRef, useState } from "react";
import { T, LESSON_CSS, LockIcon, PhraseCard } from "./ui";
import { RetoCard } from "./LessonFlow";
import { PALABRAS_ANTERIOR as LECCION_PALABRAS } from "./leccion1Anterior.config"; // sus textos y los retos que ya estaban en curso
import { estrellitas, sacarEstrellita, colorDeFrase } from "../logic/frasquito";
import { usePantallaVisible } from "../usePantallaVisible";
import { Pasos } from "./componentes/PortadaGuia";

// La guía se abre sola la primera vez; después queda en el botón "?"
const CLAVE_GUIA = "mochi_frasquito_guia";
const guiaVista = () => { try { return localStorage.getItem(CLAVE_GUIA) === "1"; } catch { return true; } };
const marcarGuia = () => { try { localStorage.setItem(CLAVE_GUIA, "1"); } catch { /* sin guardado */ } };

const C = { pared: "#CBC0EB", bajo: "#B2A0DD", madera: "#E8C59D", linea: "#3E3C3E", tinta: "#3E2C63", tinta2: "#5A4585", rosa: "#E8608C", rosa2: "#B8406A" };
const PAPEL = { rosa: "#FDEAF0", amarilla: "#FFF6D9", verde: "#EAF6E7", azul: "#E6F2FD", lila: "#F1EAFD", durazno: "#FEEFE6" };
const dibujo = color => `/frasquito/${color}.webp`;

// Medidas del dibujo de la repisa (1080 x 737): el hueco del vidrio y las estrellitas
const W = 1080, H = 737, ESTRELLA = 92, IZQ = 318, ANCHO = 446, FONDO = 600, FILA = 56;
const EN_LA_PARED = [[92, 60], [196, 190], [968, 250]]; // adorno, como en la muestra
const pct = (n, de) => `${(n / de) * 100}%`;

const CSS = `
.frasquito button:focus-visible { outline: 3px solid ${C.tinta}; outline-offset: 3px; }
.fq-frasco:active .fq-monton { transform: translateY(-1.2%); }
.fq-monton { transition: transform 140ms ease-out; }
.fq-principal:active { transform: translateY(3px); box-shadow: 0 2px 0 ${C.rosa2} !important; }
@keyframes fqCae { from { opacity: 0; transform: translateY(-160%) rotate(var(--giro)); } 75% { opacity: 1; transform: translateY(6%) rotate(var(--giro)); } to { opacity: 1; transform: rotate(var(--giro)); } }
@keyframes fqSale { from { opacity: 0; transform: translateY(70px) scale(.5) rotate(-40deg); } 70% { transform: translateY(-6px) scale(1.06) rotate(6deg); } to { opacity: 1; transform: none; } }
@keyframes fqAbre { from { opacity: 0; transform: scale(.85, .4); } to { opacity: 1; transform: none; } }
@keyframes fqFlota { 0%, 100% { transform: none; } 50% { transform: translateY(-5px) rotate(5deg); } }
@media (prefers-reduced-motion: reduce) { .frasquito *, .frasquito *::before { animation: none !important; transition: none !important; } }
`;

const Estrella = ({ color, style, className }) => <img src={dibujo(color)} alt="" draggable={false} className={className} style={{ display: "block", ...style }} />;

const Principal = ({ children, ...props }) => (
  <button type="button" className="fq-principal" {...props} style={{ width: "100%", minHeight: 56, flexShrink: 0, borderRadius: 999, border: "none", background: C.rosa, boxShadow: `0 5px 0 ${C.rosa2}`,
    color: "#fff", fontFamily: T.fontTitle, fontSize: 21, fontWeight: 800, cursor: "pointer" }}>{children}</button>
);
const Texto = ({ children, ...props }) => (
  <button type="button" {...props} style={{ width: "100%", minHeight: 44, flexShrink: 0, marginTop: 12, border: "none", background: "transparent", color: C.tinta, fontFamily: T.fontTitle, fontSize: 17, fontWeight: 800, cursor: "pointer" }}>{children}</button>
);

// Ventana sobre el frasco: Escape o tocar afuera la cierra, y el foco se queda adentro
function Ventana({ titulo, fondo = "#fff", onCerrar, children }) {
  const caja = useRef(null);
  const [antes] = useState(() => document.activeElement); // antes de que el fondo quede inactivo
  useEffect(() => {
    caja.current?.focus();
    return () => antes?.focus?.();
  }, []);
  const tecla = e => {
    if (e.key === "Escape") { e.stopPropagation(); onCerrar(); }
    if (e.key !== "Tab") return;
    const b = [...caja.current.querySelectorAll("button:not(:disabled)")];
    if (!b.length) return;
    const primero = b[0], ultimo = b[b.length - 1], aqui = document.activeElement;
    if (e.shiftKey && (aqui === primero || aqui === caja.current)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && aqui === ultimo) { e.preventDefault(); primero.focus(); }
  };
  return (
    <div onClick={e => e.target === e.currentTarget && onCerrar()} style={{ position: "absolute", inset: 0, zIndex: 5, background: "rgba(62,44,99,.55)", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "calc(var(--margen-arriba, 0px) + 20px) 24px calc(env(safe-area-inset-bottom, 0px) + 20px)" }}>
      <div ref={caja} role="dialog" aria-modal="true" aria-label={titulo} tabIndex={-1} onKeyDown={tecla}
        style={{ width: "100%", maxWidth: 400, maxHeight: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", background: fondo, border: `2.5px solid ${C.linea}`, borderRadius: 28, padding: 22, outline: "none" }}>
        {children}
      </div>
    </div>
  );
}

export default function Frasquito({ frasquito = [], retos = [], onBack }) {
  const L = LECCION_PALABRAS;
  const F = L.frasquito;
  const visible = usePantallaVisible();
  const [abierta, setAbierta] = useState(null); // la frase que salió
  const [ventana, setVentana] = useState(() => (guiaVista() ? null : "guia")); // "frase" | "todas" | "reto" | "guia"
  const canalLabel = id => L.pantallas.elige_una.canales.find(c => c.id === id)?.label || id;
  const pendientes = retos.filter(r => r.estado === "pendiente");
  const sacar = () => {
    const f = sacarEstrellita(frasquito, abierta?.id);
    if (f) { setAbierta(f); setVentana("frase"); }
  };
  const cerrar = () => { if (ventana === "guia") marcarGuia(); setVentana(null); };
  const colorAbierta = abierta && colorDeFrase(abierta.id);

  return (
    <div className="mochi-lesson frasquito" style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 6000, background: `linear-gradient(${C.pared} 50%, ${C.bajo} 50%)`, fontFamily: T.font, color: C.tinta, overflow: "hidden" }}>
      <style>{LESSON_CSS + CSS}</style>
      <div inert={ventana ? "" : undefined} style={{ height: "100%", overflowX: "hidden", overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ flex: "1 1 auto", background: C.pared, display: "flex", flexDirection: "column", alignItems: "center", padding: "calc(var(--margen-arriba, 0px) + 10px) 14px 0" }}>
          <div style={{ width: "100%", maxWidth: 452, display: "flex", justifyContent: "space-between" }}>
            <button type="button" onClick={onBack} aria-label="Regresar" className="ml-press"
              style={{ width: 44, height: 44, borderRadius: "50%", border: "none", background: "#fff", padding: 0, display: "grid", placeItems: "center", cursor: "pointer" }}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M11.5 3L5.5 9l6 6" stroke={C.tinta} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" onClick={() => setVentana("guia")} aria-label={F.guia.abrir} className="ml-press"
              style={{ width: 44, height: 44, borderRadius: "50%", border: "none", background: "#fff", padding: 0, color: C.tinta, fontFamily: T.fontTitle, fontSize: 23, fontWeight: 800, lineHeight: 1, cursor: "pointer" }}>?</button>
          </div>
          <div style={{ margin: "auto 0", padding: "8px 0 20px", textAlign: "center" }}>
            <h1 style={{ margin: 0, fontFamily: T.fontTitle, fontWeight: 800, fontSize: "clamp(34px, 11.5vw, 48px)", lineHeight: 1.05, color: C.tinta }}>{L.checkin.frasquitoTitulo}</h1>
            <p style={{ margin: "8px auto 0", maxWidth: 300, color: C.tinta, fontSize: 17, fontWeight: 700, lineHeight: 1.35 }}>{F.contexto}</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 8, color: C.tinta2, fontSize: 16, fontWeight: 800 }}><LockIcon color={C.tinta2} /> {F.privado}</div>
          </div>
        </div>

        {/* La repisa sigue hasta las orillas en pantallas anchas */}
        <div style={{ flexShrink: 0, position: "relative", background: C.pared }}>
          <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `calc(min(100vw, 480px) * ${123 / W})`, boxSizing: "border-box", background: C.madera, borderTop: `2px solid ${C.linea}`, borderBottom: `2px solid ${C.linea}` }} />
          <div style={{ position: "relative", width: "100%", maxWidth: 480, margin: "0 auto", aspectRatio: `${W} / ${H}` }}>
            <img src="/frasquito/repisa.webp" alt="" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
            {EN_LA_PARED.map(([x, y]) => <Estrella key={x} color="amarilla" style={{ position: "absolute", left: pct(x, W), top: pct(y, H), width: pct(46, W) }} />)}
            <button type="button" className="fq-frasco" onClick={sacar} disabled={!frasquito.length} aria-label={F.sacar}
              style={{ position: "absolute", left: pct(290, W), top: pct(20, H), width: pct(500, W), height: pct(640, H), border: "none", background: "transparent", padding: 0, cursor: "pointer", borderRadius: 40 }}>
              <span aria-hidden="true" className="fq-monton" style={{ position: "absolute", inset: 0 }}>
                {estrellitas(frasquito).map((e, i) => (
                  <Estrella key={e.id} color={e.color} style={{ position: "absolute", width: pct(ESTRELLA, 500), left: pct(IZQ + e.x * ANCHO - ESTRELLA / 2 - 290, 500), top: pct(FONDO - e.fila * FILA - ESTRELLA / 2 - 20, 640),
                    "--giro": `${e.giro}deg`, transform: `rotate(${e.giro}deg)`, animation: `fqCae 420ms ease-out ${i * 22}ms backwards` }} />
                ))}
              </span>
            </button>
            {pendientes.length > 0 && (
              <button type="button" onClick={() => setVentana("reto")} aria-label={L.pantallas.listo.retoTitulo} className="ml-press"
                style={{ position: "absolute", left: pct(800, W), bottom: pct(78, H), width: pct(250, W), border: "none", background: "transparent", padding: 0, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <span style={{ background: "#fff", color: C.rosa2, border: `2px solid ${C.linea}`, borderRadius: 999, padding: "2px 11px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14, whiteSpace: "nowrap" }}>{F.reto}</span>
                <Estrella color="amarilla" style={{ width: "56%", animation: "fqFlota 2.6s ease-in-out infinite" }} />
              </button>
            )}
          </div>
        </div>

        <div style={{ flex: "1 1 auto", background: C.bajo, display: "flex", justifyContent: "center", padding: "26px 32px calc(env(safe-area-inset-bottom, 0px) + 16px)" }}>
          <div style={{ width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Principal onClick={sacar} disabled={!frasquito.length}>{F.sacar}</Principal>
            <Texto onClick={() => setVentana("todas")}>{F.todas}</Texto>
          </div>
        </div>
      </div>

      {ventana === "guia" && (
        <Ventana titulo={F.guia.titulo} onCerrar={cerrar}>
          <div style={{ minHeight: 0, overflowY: "auto", marginBottom: 18 }}>
            <h2 style={{ margin: 0, textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 25, lineHeight: 1.15, color: C.tinta }}>{F.guia.titulo}</h2>
            <p style={{ margin: "10px 0 18px", textAlign: "center", color: C.tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.4 }}>{F.guia.texto}</p>
            <Pasos p={F.guia} tinta={C.tinta} fondo={PAPEL.amarilla} orilla={C.linea} />
            <p style={{ margin: "18px 0 0", textAlign: "center", color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>{F.guia.mas}</p>
          </div>
          <Principal onClick={cerrar}>{F.guia.boton}</Principal>
        </Ventana>
      )}
      {ventana === "frase" && abierta && (
        <Ventana titulo={F.salio} fondo={PAPEL[colorAbierta]} onCerrar={cerrar}>
          <div key={abierta.id} style={{ minHeight: 0, overflowY: "auto", overflowX: "hidden", textAlign: "center" }}>
            <Estrella color={colorAbierta} style={{ width: 104, margin: "4px auto 0", animation: "fqSale 460ms ease-out" }} />
            <div style={{ marginTop: 12, color: C.tinta2, fontSize: 15, fontWeight: 800 }}>{F.salioContexto}</div>
            <p aria-live="polite" style={{ margin: "6px 0 14px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: abierta.texto.length > 110 ? 20 : 25, lineHeight: 1.3, color: C.tinta, overflowWrap: "anywhere", animation: "fqAbre 300ms ease-out 180ms backwards" }}>{abierta.texto}</p>
            <p style={{ margin: "0 0 22px", color: C.tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.4 }}>{F.salioIdea}</p>
          </div>
          {frasquito.length > 1 && <Principal onClick={sacar}>{F.otra}</Principal>}
          <Texto onClick={cerrar}>{F.guardar}</Texto>
        </Ventana>
      )}
      {ventana === "todas" && (
        <Ventana titulo={F.todasTitulo} fondo={T.bg} onCerrar={cerrar}>
          <h2 style={{ margin: "0 0 14px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 24, color: C.tinta }}>{F.todasTitulo}</h2>
          <div style={{ minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {[...frasquito].reverse().map(f => <div key={f.id} style={{ flexShrink: 0 }}><PhraseCard texto={f.texto} /></div>)}
          </div>
          <Texto onClick={cerrar}>{F.cerrar}</Texto>
        </Ventana>
      )}
      {ventana === "reto" && (
        <Ventana titulo={L.pantallas.listo.retoTitulo} fondo={PAPEL.amarilla} onCerrar={cerrar}>
          <Estrella color="amarilla" style={{ width: 84, margin: "0 auto 10px", animation: "fqSale 460ms ease-out" }} />
          <p style={{ margin: "0 0 14px", textAlign: "center", color: C.tinta, fontSize: 16, fontWeight: 700, lineHeight: 1.4 }}>{F.retoContexto}</p>
          <div style={{ minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
            {pendientes.map(r => <div key={r.id} style={{ flexShrink: 0 }}><RetoCard titulo={L.pantallas.listo.retoTitulo} frase={r.frase} canal={canalLabel(r.canal)} /></div>)}
          </div>
          <Texto onClick={cerrar}>{F.cerrar}</Texto>
        </Ventana>
      )}
    </div>
  );
}
