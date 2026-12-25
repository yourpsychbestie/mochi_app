import React, { useEffect, useRef, useState } from "react";
import { PAGINAS, BAMBU_SI_YA_LO_TIENEN } from "../content/album";
import { nivelPegado, paginaLlena, pegadasDe, premioPorRecoger, sinVer, sobresPendientes, totalPegadas, TOTAL_ESTAMPAS, entregarPremio } from "../logic/album";

// ═══════════════════════════════════════════════
// LOGROS — álbum de estampas de la pareja
// Lo que hacen juntos da un sobre; se abre, se pega y la página llena da algo para el Jardín.
// ═══════════════════════════════════════════════

const FONT = "'Baloo 2',sans-serif";
const NUNITO = "'Nunito',sans-serif";
const LINEA = "#3e3c3e";
const TINTA = "#3f2f5a";

export const CSS = `
.alb button { font-family: ${FONT}; font-weight: 800; border: 0; background: none; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.alb button:focus-visible { outline: 3px solid #8b6fc9; outline-offset: 2px; }
.alb-borde { filter: drop-shadow(2.5px 0 #fff) drop-shadow(-2.5px 0 #fff) drop-shadow(0 2.5px #fff) drop-shadow(0 -2.5px #fff) drop-shadow(0 2px 2px #3f2f5a55); }
.alb-borde-g { filter: drop-shadow(6px 0 #fff) drop-shadow(-6px 0 #fff) drop-shadow(0 6px #fff) drop-shadow(0 -6px #fff); }
.alb-sombra { filter: brightness(0); opacity: 0.13; }
.alb-oro { background: linear-gradient(115deg, #ffd75e 0 38%, #fff3b8 46%, #ffd75e 54%) 120% 0 / 260% 100%; border: 2.5px solid ${LINEA}; animation: albBrilla 3.2s infinite linear; }
@keyframes albBrilla { 0% { background-position: 120% 0; } 60%, 100% { background-position: -40% 0; } }
@keyframes albPega { 0% { transform: scale(1.25); } 45% { transform: scale(0.9); } 75% { transform: scale(1.05); } 100% { transform: none; } }
@keyframes albSalta { 0%, 62%, 100% { transform: none; } 70% { transform: translateY(-13px) rotate(-5deg); } 78% { transform: rotate(5deg) scale(1.03, 0.95); } 86% { transform: rotate(-3deg); } 93% { transform: rotate(1.5deg); } }
@keyframes albGira { to { transform: rotate(1turn); } }
@keyframes albLate { 50% { transform: scale(1.045) rotate(1deg); } }
@keyframes albTiembla { 25% { transform: translate(-6px, 2px) rotate(-3deg); } 75% { transform: translate(6px, -2px) rotate(3deg); } }
@keyframes albSale { 0% { transform: translateY(50px) scale(0.2) rotate(-25deg); opacity: 0; } 60% { opacity: 1; } }
@keyframes albEntra { from { opacity: 0; } }
@keyframes albSube { from { transform: translateY(100%); } }
.alb-tapa, .alb-cuerpo { transition: transform 0.55s, opacity 0.5s; }
.alb-roto .alb-tapa { transform: translate(70px, -130px) rotate(50deg); opacity: 0; }
.alb-roto .alb-cuerpo { transform: translateY(300px); opacity: 0; transition-delay: 0.15s; }
@media (prefers-reduced-motion: reduce) { .alb *, .alb { animation: none !important; transition: none !important; } }
`;

const quieto = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const esperar = ms => new Promise(r => setTimeout(r, ms));
export const vibrar = v => { try { navigator.vibrate?.(v); } catch { /* sin vibración */ } };

const COLORES = ["#ffd75e", "#e8608c", "#a9dbe3", "#bfe3c4", "#fff", "#b8a0e8"];
export function confeti(x, y, n, fuerza) {
  if (quieto()) return;
  for (let i = 0; i < n; i++) {
    const d = document.createElement("i");
    d.style.cssText = `position:fixed;z-index:5700;width:11px;height:11px;border-radius:3px;pointer-events:none;left:${x}px;top:${y}px;background:${COLORES[i % COLORES.length]}`;
    document.body.append(d);
    const a = Math.random() * Math.PI * 2, v = fuerza * (0.4 + Math.random() * 0.7), dx = Math.cos(a) * v, dy = Math.sin(a) * v;
    d.animate([{ transform: "none" }, { transform: `translate(${dx}px,${dy - 40}px) rotate(300deg)`, offset: 0.45, easing: "ease-in" },
      { transform: `translate(${dx * 1.25}px,${dy + 260}px) rotate(700deg)`, opacity: 0 }], { duration: 1100 + Math.random() * 700, easing: "ease-out" }).onfinish = () => d.remove();
  }
}

const Sobre = ({ dorado }) => (
  <svg viewBox="0 0 124 146" aria-hidden="true" style={{ width: "100%", height: "100%", overflow: "visible", display: "block" }}>
    <g stroke={LINEA} strokeWidth="2.6" strokeLinejoin="round">
      <g className="alb-cuerpo">
        <path d="M7 26H117V136l-9.2 6-9.2-6-9.2 6-9.2-6-9.2 6-9.2-6-9.2 6-9.2-6-9.2 6-9.2-6-9.2 6-9-6Z" fill={dorado ? "#ffd75e" : "#f49ab8"} />
        <path d="M7 104H117V122H7Z" fill={dorado ? "#fff3b8" : "#ffd75e"} />
        <path d="M62 42c25 0 40 20 41 39 1 13-10 19-41 19S20 94 21 81C22 62 37 42 62 42Z" fill="#fffaf0" />
        <g fill="#3d2a55" stroke="none"><circle cx="49" cy="77" r="3.6" /><circle cx="75" cy="77" r="3.6" /></g>
        <path d="M56 83q6 7 12 0" fill="none" strokeLinecap="round" />
        <g fill="#f4a9b8" stroke="none"><ellipse cx="40" cy="85" rx="5" ry="3" /><ellipse cx="84" cy="85" rx="5" ry="3" /></g>
      </g>
      <g className="alb-tapa"><path d="M7 28V10l9.2-6 9.2 6 9.2-6 9.2 6 9.2-6 9.2 6 9.2-6 9.2 6 9.2-6 9.2 6 9.2-6 9 6V28Z" fill={dorado ? "#e0a92e" : "#e8608c"} /></g>
    </g>
  </svg>
);

const boton = { display: "block", width: "100%", minHeight: 54, padding: "8px 14px", borderRadius: 20, background: "#e8608c", color: "#fff", fontSize: "1.3rem", boxShadow: "0 5px 0 #b8456c" };
export const Boton = ({ children, ...p }) => <button type="button" {...p} style={{ ...boton, opacity: p.disabled ? 0.6 : 1 }}>{children}</button>;

const Globito = ({ children, style }) => (
  <span style={{ position: "absolute", zIndex: 4, minWidth: 32, height: 32, padding: "0 6px", boxSizing: "border-box", borderRadius: 30, background: "#e8608c", color: "#fff", border: `2.5px solid ${LINEA}`, fontFamily: FONT, fontWeight: 800, fontSize: "1.1rem", lineHeight: "29px", textAlign: "center", ...style }}>{children}</span>
);

// Fondo de fiesta a pantalla completa. `encima` = también tapa las hojas del Camino
export function Capa({ etiqueta, onCerrar, encima = false, children }) {
  const caja = useRef(null);
  useEffect(() => { caja.current?.focus({ preventScroll: true }); }, []);
  return (
    <div ref={caja} tabIndex={-1} role="dialog" aria-modal="true" aria-label={etiqueta} onKeyDown={e => { if (e.key === "Escape") onCerrar?.(); }}
      style={{ position: "fixed", inset: 0, zIndex: encima ? 5600 : 3000, background: "#5d4390", overflow: "hidden", color: "#fff", textAlign: "center", animation: "albEntra 0.22s", outline: "none" }}>
      <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "42%", width: 1700, height: 1700, margin: -850, borderRadius: "50%", background: "repeating-conic-gradient(#6f53a6 0 10deg, transparent 10deg 20deg)", animation: "albGira 40s linear infinite" }} />
      <div style={{ position: "relative", height: "100%", maxWidth: 420, margin: "0 auto", boxSizing: "border-box", padding: "calc(max(var(--margen-arriba, 0px), 16px) + 48px) 22px calc(env(safe-area-inset-bottom, 0px) + 26px)", display: "flex", flexDirection: "column" }}>{children}</div>
      {onCerrar && <button type="button" onClick={onCerrar} aria-label="Cerrar" style={{ position: "absolute", right: 12, top: "calc(max(var(--margen-arriba, 0px), 16px) + 2px)", width: 44, height: 44, fontSize: "1.4rem", color: "#fff" }}>✕</button>}
    </div>
  );
}

export const Titulo = ({ children, grande }) => <h2 aria-live="polite" style={{ margin: 0, fontFamily: FONT, fontWeight: 800, fontSize: grande ? "2.4rem" : "1.95rem", lineHeight: 1.05 }}>{children}</h2>;

// Sobre a pantalla completa: tocar → tiembla → se rompe → estampa
function AbrirSobre({ sobre, onPegar, onCerrar }) {
  const [fase, setFase] = useState("cerrado"); // cerrado | tiembla | roto | listo
  const vivo = useRef(true);
  const img = useRef(null);
  useEffect(() => { vivo.current = true; return () => { vivo.current = false; }; }, []);
  const { estampa, nivel } = sobre;
  const romper = async () => {
    if (fase !== "cerrado") return;
    setFase("tiembla"); vibrar([30, 40, 30, 40, 60]);
    await esperar(quieto() ? 0 : 680);
    if (!vivo.current) return;
    setFase("roto"); vibrar(80); confeti(window.innerWidth / 2, window.innerHeight * 0.42, 46, 230);
    await esperar(quieto() ? 0 : 700);
    if (vivo.current) setFase("listo");
  };
  const fuera = fase === "roto" || fase === "listo";
  return (
    <Capa etiqueta="Abrir sobre" onCerrar={fase === "cerrado" ? onCerrar : null}>
      <Titulo>{fase === "listo" ? estampa.nombre : nivel === 2 ? "¡Sobre dorado!" : "¡Se lo ganaron!"}</Titulo>
      <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
        <button type="button" onClick={romper} disabled={fase !== "cerrado"} aria-label="Romper el sobre" className={fuera ? "alb-roto" : ""}
          style={{ position: "absolute", left: "50%", top: "50%", width: 210, height: 248, margin: "-124px -105px", padding: 0,
            animation: fase === "cerrado" ? "albLate 1.1s infinite" : fase === "tiembla" ? "albTiembla 0.11s 6" : "none" }}><Sobre dorado={nivel === 2} /></button>
        {fuera && <img ref={img} src={estampa.img} alt="" className="alb-borde-g" style={{ position: "absolute", left: "50%", top: "50%", width: 230, height: 230, margin: "-115px", objectFit: "contain", animation: "albSale 0.75s cubic-bezier(.2,1.5,.4,1)" }} />}
      </div>
      <div style={{ minHeight: 122, fontFamily: NUNITO, fontWeight: 800, fontSize: "1.1rem", lineHeight: 1.3 }}>
        {fase === "cerrado" && "Toca el sobre"}
        {fase === "listo" && <>
          <div style={{ minHeight: 48, marginBottom: 12, display: "grid", placeItems: "center" }}>{nivel === 2 ? `¡Dorada! ${estampa.gana.leccion ? "La terminaron los dos" : estampa.hechoOro}` : estampa.hecho}</div>
          <Boton autoFocus onClick={() => onPegar(img.current?.getBoundingClientRect())}>Pegar en el álbum</Boton>
        </>}
      </div>
    </Capa>
  );
}

function Fiesta({ pagina, enBambu, onRecoger, onCerrar }) {
  const [mandando, setMandando] = useState(false);
  useEffect(() => {
    vibrar([60, 60, 60, 60, 140]);
    const ts = [[0, 0.5], [350, 0.2], [750, 0.8]].map(([ms, x]) => setTimeout(() => confeti(window.innerWidth * x, window.innerHeight * 0.3, 50, 260), ms));
    return () => ts.forEach(clearTimeout);
  }, []);
  const recoger = async () => {
    setMandando(true);
    if (await onRecoger()) onCerrar(); else setMandando(false);
  };
  return (
    <Capa etiqueta="Página llena" onCerrar={mandando ? null : onCerrar}>
      <Titulo grande>¡Página llena!</Titulo>
      <div style={{ flex: 1, minHeight: 0, display: "grid", placeItems: "center", padding: "10px 0" }}>
        <img src="/lessons/dbt/dbt_celebrando.png" alt="Los dos pandas celebrando" style={{ width: "min(86%, 320px)", maxHeight: "100%", objectFit: "contain" }} />
      </div>
      <div style={{ background: "#fffaf0", color: TINTA, border: `2.5px solid ${LINEA}`, borderRadius: 24, padding: "12px 16px", marginBottom: 18, display: "flex", alignItems: "center", gap: 16, textAlign: "left", fontFamily: NUNITO, fontWeight: 800, fontSize: "1rem", lineHeight: 1.25 }}>
        <img src={enBambu ? "/jardin/obj/bamboo1.webp" : pagina.premio.img} alt="" style={{ width: 92, height: 76, objectFit: "contain", flexShrink: 0 }} />
        <div><b style={{ display: "block", fontFamily: FONT, fontWeight: 800, fontSize: "1.35rem", lineHeight: 1.1 }}>{enBambu ? `${BAMBU_SI_YA_LO_TIENEN} de bambú` : pagina.premio.nombre}</b>{enBambu ? "para lo que quieran" : "para su jardín"}</div>
      </div>
      <Boton onClick={recoger} disabled={mandando}>¡Lo queremos!</Boton>
    </Capa>
  );
}

function Ficha({ estampa, pegada, ganada, onCerrar }) {
  const cerrar = useRef(null);
  useEffect(() => { cerrar.current?.focus({ preventScroll: true }); }, [estampa.id]);
  const texto = pegada === 2 ? ["¡Dorada!", estampa.gana.leccion ? "La terminaron los dos." : `${estampa.hechoOro}.`]
    : ganada > pegada ? ["¡Ya la ganaron!", "Está en uno de sus sobres."]
    : pegada ? [`${estampa.hecho}.`, estampa.gana.leccion ? "Será dorada cuando la terminen los dos." : `Para que sea dorada: ${estampa.comoOro.toLowerCase()}.`]
    : ["Para ganarla:", `${estampa.como}.`];
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2500, background: "rgba(63,47,90,0.35)", display: "flex", alignItems: "flex-end", animation: "albEntra 0.2s" }} onClick={onCerrar}>
      <div role="dialog" aria-modal="true" aria-label={estampa.nombre} onClick={e => e.stopPropagation()} onKeyDown={e => { if (e.key === "Escape") onCerrar(); }}
        style={{ position: "relative", width: "100%", maxWidth: 480, margin: "0 auto", boxSizing: "border-box", background: "#fffaf0", border: `2.5px solid ${LINEA}`, borderBottom: 0, borderRadius: "28px 28px 0 0", padding: "20px 52px calc(env(safe-area-inset-bottom, 0px) + 26px) 20px", display: "flex", gap: 16, alignItems: "center", color: TINTA, animation: "albSube 0.28s ease-out" }}>
        <img src={estampa.img} alt="" className={pegada ? "" : "alb-sombra"} style={{ width: 92, height: 92, objectFit: "contain", flexShrink: 0 }} />
        <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: "1rem", lineHeight: 1.35, color: "#6b5a87" }}>
          <b style={{ display: "block", fontFamily: FONT, fontWeight: 800, fontSize: "1.45rem", lineHeight: 1.1, color: TINTA, marginBottom: 3 }}>{estampa.nombre}</b>
          {texto[0]}<br />{texto[1]}
        </div>
        <button ref={cerrar} type="button" onClick={onCerrar} aria-label="Cerrar" style={{ position: "absolute", right: 6, top: 6, width: 44, height: 44, fontSize: "1.3rem", color: TINTA }}>✕</button>
      </div>
    </div>
  );
}

export default function Album({ album, datos, garden, vistasIniciales, onVistas, onPegar, onPremio, onVolver }) {
  const sobres = sobresPendientes(album, datos);
  const [pag, setPag] = useState(sobres[0]?.pagina || 0);
  const [abierto, setAbierto] = useState(null);
  const [volando, setVolando] = useState(false);
  const [ficha, setFicha] = useState(null);
  const [fiesta, setFiesta] = useState(null);
  const [recien, setRecien] = useState(null); // la que se acaba de pegar: rebota
  const [vistas, setVistas] = useState(() => vistasIniciales || {});
  const [nuevas, setNuevas] = useState([]);   // las pegó la pareja: "Nueva" mientras siga abierto el álbum
  const casillas = useRef({});
  const vivo = useRef(true);
  useEffect(() => { vivo.current = true; return () => { vivo.current = false; }; }, []);
  const pagina = PAGINAS[pag];
  const verHasta = v => { setVistas(v); onVistas?.(v); };

  useEffect(() => {
    if (!album) return;
    const ids = sinVer(pagina, album, vistas);
    if (!ids.length) return;
    setNuevas(n => [...new Set([...n, ...ids])]);
    verHasta({ ...vistas, ...Object.fromEntries(ids.map(id => [id, nivelPegado(album, id)])) });
  }, [album, pag]); // eslint-disable-line react-hooks/exhaustive-deps

  const abrir = () => { if (!sobres.length || volando) return; setFicha(null); setRecien(null); setPag(sobres[0].pagina); setAbierto(sobres[0]); };

  const pegar = async desde => {
    const { estampa, nivel, pagina: p, antes } = abierto;
    setAbierto(null); setVolando(true);
    const marco = casillas.current[estampa.id];
    marco?.scrollIntoView({ block: "nearest" });
    const b = marco?.getBoundingClientRect();
    if (b && desde && !quieto()) {
      const lado = 78, x = b.left + (b.width - lado) / 2, y = b.top + (b.height - lado) / 2;
      const v = document.createElement("img");
      v.src = estampa.img; v.className = "alb-borde"; v.alt = "";
      v.style.cssText = `position:fixed;z-index:3100;pointer-events:none;object-fit:contain;left:${x}px;top:${y}px;width:${lado}px;height:${lado}px`;
      document.body.append(v);
      const dx = desde.left + desde.width / 2 - x - lado / 2, dy = desde.top + desde.height / 2 - y - lado / 2, k = desde.width / lado;
      await v.animate([{ transform: `translate(${dx}px,${dy}px) scale(${k})` }, { transform: `translate(${dx * 0.4}px,${dy * 0.4 - 60}px) scale(${k * 0.8}) rotate(12deg)`, offset: 0.5 }, { transform: "none" }], { duration: 620, easing: "ease-in" }).finished.catch(() => {});
      v.remove();
      if (vivo.current) confeti(x + lado / 2, y + lado / 2, 20, 90);
    }
    // Se guarda aunque hayan salido de la pantalla a medio vuelo
    const llenaAhora = !antes && pegadasDe(PAGINAS[p], album) === PAGINAS[p].estampas.length - 1;
    onPegar(estampa.id, nivel);
    vibrar(50);
    if (!vivo.current) return;
    verHasta({ ...vistas, [estampa.id]: nivel });
    setRecien(estampa.id);
    if (llenaAhora) await esperar(quieto() ? 0 : 1000);
    if (!vivo.current) return;
    setVolando(false);
    if (llenaAhora) setFiesta(PAGINAS[p]);
  };

  const premio = premioPorRecoger(pagina, album);
  const hechas = pegadasDe(pagina, album);

  return (
    <div className="alb" style={{ minHeight: "100vh", boxSizing: "border-box", paddingBottom: 72, background: "#cdb9ec", color: TINTA, display: "flex", flexDirection: "column", overflowX: "clip" }}>
      <style>{CSS}</style>
      <div style={{ padding: "calc(var(--margen-arriba, 0px) + 14px) 16px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button type="button" onClick={onVolver} aria-label="Volver a Nosotros" style={{ flex: "none", width: 44, height: 44, padding: 0, borderRadius: 50, background: "rgba(255,255,255,0.78)", fontSize: "1.3rem", lineHeight: 1 }}>←</button>
          <h1 style={{ margin: 0, fontFamily: FONT, fontWeight: 800, fontSize: "clamp(1.25rem, 6.6vw, 1.7rem)", lineHeight: 1, flex: 1, minWidth: 0 }}>Nuestro álbum</h1>
          <div style={{ background: "#fff", borderRadius: 50, padding: "4px 14px", fontFamily: FONT, fontWeight: 800, fontSize: "1.05rem", whiteSpace: "nowrap" }}>{totalPegadas(album)} de {TOTAL_ESTAMPAS}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, padding: "4px 28px 0" }}>
        {PAGINAS.map((p, i) => {
          const aviso = i !== pag && album && (sinVer(p, album, vistas).length > 0 || premioPorRecoger(p, album));
          return (
            <button key={p.id} type="button" aria-label={`${p.nombre}${aviso ? ", hay algo nuevo" : ""}`} aria-pressed={i === pag} disabled={volando} onClick={() => { setPag(i); setRecien(null); }}
              style={{ flex: 1, minWidth: 0, height: 48, padding: "5px 0 0", position: "relative", zIndex: i === pag ? 3 : 1, background: p.fondo, border: `2.5px solid ${LINEA}`, borderBottom: 0, borderRadius: "15px 15px 0 0", display: "flex", justifyContent: "center", alignItems: "flex-start", transform: `translateY(${i === pag ? 2.5 : 8}px)`, transition: "transform 0.2s" }}>
              <img src={p.estampas[0].img} alt="" style={{ height: 29, maxWidth: 40, objectFit: "contain" }} />
              {aviso && <span style={{ position: "absolute", right: -5, top: -7, width: 16, height: 16, borderRadius: 16, background: "#e8608c", border: `2.5px solid ${LINEA}`, boxSizing: "border-box" }} />}
            </button>
          );
        })}
      </div>

      <section aria-label={pagina.nombre} style={{ margin: "0 14px", background: "#fffaf0", border: `2.5px solid ${LINEA}`, borderRadius: 24, padding: "14px 12px 12px", position: "relative", zIndex: 2, boxShadow: "0 6px 0 #a990d2" }}>
        <h2 style={{ margin: 0, fontFamily: FONT, fontWeight: 800, fontSize: "1.4rem", lineHeight: 1, textAlign: "center" }}>{pagina.nombre}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "8px 4px 10px" }}>
          <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.05rem" }}>{hechas}/{pagina.estampas.length}</span>
          <div style={{ flex: 1, height: 18, boxSizing: "border-box", background: "#ece4f6", border: `2.5px solid ${LINEA}`, borderRadius: 20, overflow: "hidden" }}>
            <div key={pagina.id} style={{ height: "100%", width: `${(hechas / pagina.estampas.length) * 100}%`, background: pagina.barra, transition: "width 0.7s cubic-bezier(.3,1.6,.5,1)" }} />
          </div>
          {premio
            ? <button type="button" disabled={volando} onClick={() => setFiesta(pagina)} aria-label={`Recoger premio: ${pagina.premio.nombre}`} style={{ width: 54, height: 48, padding: 0, position: "relative", animation: "albSalta 2.4s infinite" }}>
                <img src={pagina.premio.img} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} /><Globito style={{ right: -8, top: -10, minWidth: 24, height: 24, fontSize: "0.9rem", lineHeight: "20px" }}>!</Globito></button>
            : <img src={pagina.premio.img} alt={paginaLlena(pagina, album) ? `Ya ganaron: ${pagina.premio.nombre}` : `Premio de la página: ${pagina.premio.nombre}`} style={{ width: 50, height: 42, objectFit: "contain" }} />}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "9px 8px", alignItems: "start" }}>
          {pagina.estampas.map((e, i) => {
            const nivel = nivelPegado(album, e.id), nueva = nuevas.includes(e.id);
            return (
              <button key={e.id} type="button" disabled={volando} onClick={() => setFicha(e)} aria-label={`${e.nombre}${nivel === 2 ? ", dorada" : nivel ? "" : ", falta"}${nueva ? ", nueva" : ""}`} style={{ position: "relative", padding: 0, textAlign: "center", color: nivel ? TINTA : "#77659a" }}>
                {nueva && <span style={{ position: "absolute", right: -4, top: -7, zIndex: 2, background: "#e8608c", color: "#fff", border: `2.5px solid ${LINEA}`, borderRadius: 20, padding: "0 8px", fontSize: "0.82rem", lineHeight: "20px" }}>Nueva</span>}
                <span ref={n => { casillas.current[e.id] = n; }} className={nivel === 2 ? "alb-oro" : ""}
                  style={{ display: "grid", placeItems: "center", height: 104, boxSizing: "border-box", borderRadius: 17, position: "relative",
                    ...(nivel === 2 ? {} : nivel ? { background: pagina.fondo } : { background: "#f6effc", border: "2.5px dashed #b9a9d3" }),
                    ...(recien === e.id || nueva ? { animation: `albPega 0.5s${nivel === 2 ? ", albBrilla 3.2s infinite linear" : ""}` } : {}) }}>
                  {!nivel && <span style={{ position: "absolute", left: 8, top: 4, fontSize: "0.92rem", color: "#77659a" }}>{PAGINAS.slice(0, pag).reduce((n, p) => n + p.estampas.length, 0) + i + 1}</span>}
                  <img src={e.img} alt="" className={nivel ? "alb-borde" : "alb-sombra"} style={{ width: 78, height: 78, maxWidth: "82%", objectFit: "contain", transform: `rotate(${[-5, 4, -3, 3, -4, 5][i % 6]}deg)` }} />
                </span>
                <span style={{ display: "block", fontSize: "0.9rem", lineHeight: 1.15, marginTop: 4, overflowWrap: "anywhere" }}>{e.nombre}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* La mesa: sobres por abrir */}
      <div style={{ flex: 1, marginTop: 22, minHeight: 210, position: "relative", borderTop: `2.5px solid ${LINEA}`, background: "repeating-linear-gradient(180deg, transparent 0 44px, #d9a96b 44px 46.5px) #e8bd83", padding: "0 18px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center" }}>
        {!album ? <div style={{ paddingTop: 30, fontFamily: FONT, fontWeight: 800, fontSize: "1.2rem" }}>Abriendo su álbum…</div>
          : sobres.length ? <>
            <div style={{ position: "relative", width: 116, height: 137, marginTop: 6 }}>
              {sobres.length > 1 && <div style={{ position: "absolute", inset: 0, transform: "rotate(11deg) translate(16px, 2px)" }}><Sobre dorado={sobres[1].nivel === 2} /></div>}
              <button type="button" tabIndex={-1} aria-hidden="true" disabled={volando} onClick={abrir} style={{ position: "absolute", inset: 0, padding: 0, animation: "albSalta 2.4s infinite", transformOrigin: "50% 100%" }}><Sobre dorado={sobres[0].nivel === 2} /></button>
              <Globito style={{ right: -20, top: -10 }}>{sobres.length}</Globito>
            </div>
            <Boton onClick={abrir} disabled={volando} aria-label={`Abrir sobre, ${sobres.length} por abrir`}>Abrir sobre</Boton>
          </> : <div style={{ textAlign: "center" }}>
            <img src="/raices/pandas-asomados.webp" alt="" style={{ width: 168, marginTop: -26, display: "block", marginInline: "auto" }} />
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.25rem", lineHeight: 1.2, marginTop: 10, maxWidth: 280 }}>{totalPegadas(album) === TOTAL_ESTAMPAS ? "¡Llenaron todo su álbum!" : "Toquen una estampa que falte para ver cómo ganarla"}</div>
          </div>}
      </div>

      {ficha && <Ficha estampa={ficha} pegada={nivelPegado(album, ficha.id)} ganada={sobres.find(s => s.estampa.id === ficha.id)?.nivel || 0} onCerrar={() => setFicha(null)} />}
      {abierto && <AbrirSobre key={abierto.estampa.id} sobre={abierto} onPegar={pegar} onCerrar={() => setAbierto(null)} />}
      {fiesta && <Fiesta pagina={fiesta} enBambu={!!entregarPremio({ album, garden }, fiesta.id)?.bambu} onRecoger={() => onPremio(fiesta.id)} onCerrar={() => setFiesta(null)} />}
    </div>
  );
}
