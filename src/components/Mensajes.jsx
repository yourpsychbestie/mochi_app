import React, { useEffect, useRef, useState } from "react";
import { BuzonSVG } from "./BuzonSVG";
import { usePantallaVisible } from "../usePantallaVisible";
import {
  INTENCIONES, MENSAJE_MAX, POR_CUERDA, intencionDe, ofreceInicios, mensajeListo, esSoloInicio,
  tamanoLetra, cuerdas, fechaMensaje,
} from "../logic/mensajes";

// ═══════════════════════════════════════════════
// MENSAJES DE AMOR — el tendedero de la kermés
// El mensaje elegido cuelga enorme; los demás, en tarjetas chicas.
// ═══════════════════════════════════════════════

const FONT = "'Baloo 2',sans-serif";
const NUNITO = "'Nunito',sans-serif";
const LINEA = "#3e3c3e";
const TINTA = "#3f2f5a";
const CIELO = "#bfe3f2";
const PASTO = "#a9d68c";
const ROSA = "#F29AB5";

const CSS = `
@keyframes msjLlega { 0% { transform: translate(110%, -60px) rotate(12deg); } 55% { transform: translate(0, 0) rotate(-6deg); } 72% { transform: rotate(3deg); } 87% { transform: rotate(-4deg); } 100% { transform: rotate(-2deg); } }
@keyframes msjCambia { from { transform: rotate(-5deg) scale(0.94); } to { transform: rotate(-2deg) scale(1); } }
@keyframes msjPajaro { 0% { transform: translate(120px, -70px); } 55% { transform: translate(0, 0); } 70% { transform: translateY(-7px); } 100% { transform: translate(0, 0); } }
@keyframes msjSeVa { 0% { transform: none; } 22% { transform: translateY(10px) rotate(-3deg); } 100% { transform: translate(-60%, -130vh) rotate(-16deg); } }
.msj-tira::-webkit-scrollbar { display: none; }
.msj-hoja textarea::placeholder { color: ${TINTA}; opacity: 0.55; }
@media (prefers-reduced-motion: reduce) { .msj-anim { animation: none !important; } }
`;

const sinTope = { position: "absolute", pointerEvents: "none" };

const Cuerda = ({ alto = 34, top = 0 }) => (
  <svg aria-hidden="true" viewBox="0 0 100 34" preserveAspectRatio="none" style={{ ...sinTope, left: 0, top, width: "100%", height: alto }}>
    <path d="M0 6 Q50 42 100 6" fill="none" stroke={LINEA} strokeWidth="3" vectorEffect="non-scaling-stroke" />
  </svg>
);

const Pinza = ({ style }) => (
  <svg aria-hidden="true" viewBox="0 0 14 33" width="14" height="33" style={{ ...sinTope, zIndex: 1, ...style }}>
    <g stroke={LINEA} strokeWidth="2.2"><rect x="2" y="2" width="10" height="29" rx="3.5" fill="#e0b184" /><path d="M2 16H12" /></g>
  </svg>
);

const Encabezado = ({ volver, onVolver, titulo, sub, chico }) => (
  <div style={{ flex: "none", position: "relative", zIndex: 2, background: ROSA, padding: `calc(var(--margen-arriba, 0px) + ${chico ? 8 : 16}px) 18px ${chico ? 8 : 18}px`, borderRadius: "0 0 28px 28px" }}>
    <button onClick={onVolver} style={{ background: "rgba(255,255,255,0.78)", border: "none", borderRadius: 50, padding: "7px 14px", color: "#8f2c54", fontFamily: NUNITO, fontSize: "0.85rem", fontWeight: 800, cursor: "pointer", minHeight: 40 }}>← {volver}</button>
    {!chico && (
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 9 }}>
        <div style={{ width: 66, height: 66, borderRadius: "50%", background: "rgba(255,255,255,0.7)", display: "grid", placeItems: "center", flexShrink: 0 }}><BuzonSVG nuevo size={52} /></div>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0, fontFamily: FONT, fontWeight: 800, fontSize: "1.6rem", lineHeight: 1.05, color: TINTA, overflowWrap: "anywhere" }}>{titulo}</h1>
          <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: "0.84rem", color: "#6f1f40", marginTop: 3, overflowWrap: "anywhere" }}>{sub}</div>
        </div>
      </div>
    )}
  </div>
);

const boton = (listo = true) => ({
  position: "relative", display: "block", width: "100%", border: "none", borderRadius: 20, padding: "12px", fontFamily: FONT, fontWeight: 800, fontSize: "1.2rem", overflowWrap: "anywhere",
  background: listo ? "#e8608c" : "#e4daf0", color: listo ? "#fff" : "#6b5a87", boxShadow: listo ? "0 5px 0 #b8456c" : "none", cursor: listo ? "pointer" : "default",
});

const Colina = ({ children, abajo }) => (
  <div style={{ position: "relative", flex: "none", padding: `30px 18px ${abajo}` }}>
    <div aria-hidden="true" style={{ position: "absolute", left: "-12%", width: "124%", top: 0, bottom: -60, boxSizing: "border-box", background: PASTO, border: `2.5px solid ${LINEA}`, borderRadius: "50% 50% 0 0 / 60px 60px 0 0" }} />
    {children}
  </div>
);

// ── Escribir: la tarjeta se ve como le va a llegar ──
function Escribir({ pareja, borrador, setBorrador, onColgar, onCerrar }) {
  const visible = usePantallaVisible();
  const [seVa, setSeVa] = useState(false);
  const campo = useRef(null);
  const mandado = useRef(false);
  const { texto, intencion } = borrador;
  const tipo = intencionDe(intencion);
  const listo = mensajeListo(texto);
  const letra = tamanoLetra(texto);
  const conTeclado = Boolean(visible.height) && visible.height < 560;
  const chica = Boolean(visible.height) && visible.height < 680; // en celulares chicos la tarjeta importa más que el paisaje

  const cerrar = useRef(onCerrar);
  cerrar.current = onCerrar;
  useEffect(() => {
    if (!seVa) return undefined;
    const t = setTimeout(() => cerrar.current(), 1100);
    return () => clearTimeout(t);
  }, [seVa]);

  // La tarjeta crece con el texto
  useEffect(() => {
    const el = campo.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [texto, letra]);

  const elegir = (id) => setBorrador({ texto: esSoloInicio(texto) ? "" : texto, intencion: intencion === id ? null : id });
  const colgar = () => {
    if (!listo || mandado.current) return;
    mandado.current = true; // un doble toque no lo manda dos veces
    setSeVa(true);
    onColgar(texto.trim(), intencion);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={`Mensaje para ${pareja}`} style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 4000, background: CIELO, overflow: "hidden", display: "flex", justifyContent: "center", fontFamily: NUNITO }}>
      <div style={{ width: "100%", maxWidth: 480, height: "100%", display: "flex", flexDirection: "column" }}>
        <Encabezado volver="Tendedero" onVolver={onCerrar} titulo={`Para ${pareja}`} sub={`Solo ${pareja} lo va a ver`} chico={chica} />
        <div style={{ flex: 1, minHeight: 0, overflowY: seVa ? "visible" : "auto", overflowX: seVa ? "visible" : "hidden", padding: "12px 18px 14px" }}>
          {!conTeclado && <div id="msj-que" style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.2rem", lineHeight: 1.1, color: TINTA, marginBottom: 9 }}>¿Qué le quieres decir?</div>}
          <div className="msj-tira" role="group" aria-label="¿Qué le quieres decir?" style={{ display: "flex", flexWrap: conTeclado ? "nowrap" : "wrap", overflowX: conTeclado ? "auto" : "visible", gap: 8, padding: 4, margin: "0 -4px", scrollbarWidth: "none" }}>
            {INTENCIONES.map(i => {
              const on = i.id === intencion;
              return <button key={i.id} aria-pressed={on} onClick={() => elegir(i.id)} style={{ flex: "none", minHeight: 40, background: i.bg, border: `2.5px solid ${LINEA}`, borderRadius: 50, padding: "4px 12px", fontFamily: FONT, fontWeight: 800, fontSize: "0.95rem", color: TINTA, cursor: "pointer", boxShadow: on ? `0 0 0 2px #fff, 0 0 0 4.5px ${TINTA}` : "none" }}>{i.label}</button>;
            })}
          </div>

          <div className="msj-anim" style={{ position: "relative", marginTop: 12, animation: seVa ? "msjSeVa 1.1s ease-in both" : "none" }}>
            {!chica && (
              <div aria-hidden="true" style={{ position: "relative", height: 82 }}>
                {!seVa && <img src="/jardin/obj/clouds.webp" alt="" style={{ ...sinTope, width: 106, left: -46, top: 4 }} />}
                {!seVa && <img src="/raices/panda-asomado.webp" alt="" style={{ ...sinTope, width: 150, left: "50%", marginLeft: -75, bottom: -4, zIndex: 1 }} />}
                <img src="/jardin/obj/swallow1.webp" alt="" style={{ ...sinTope, width: 68, right: 4, top: seVa ? 30 : 8, zIndex: 2 }} />
              </div>
            )}
            <div className="msj-hoja" onClick={() => campo.current?.focus()} style={{ background: tipo.bg, border: `3px solid ${LINEA}`, borderRadius: 22, padding: "20px 18px 12px", boxShadow: "0 6px 0 rgba(62,60,62,0.18)", cursor: "text", transition: "background 0.2s" }}>
              <textarea ref={campo} value={texto} readOnly={seVa} rows={1} maxLength={MENSAJE_MAX} aria-label="Tu mensaje" placeholder="Escribe aquí…"
                onChange={e => { const t = e.target.value.slice(0, MENSAJE_MAX); setBorrador(b => ({ ...b, texto: t })); }}
                style={{ display: "block", width: "100%", boxSizing: "border-box", minHeight: conTeclado ? 62 : 118, border: "none", outline: "none", resize: "none", overflow: "hidden", padding: 0, background: "transparent", fontFamily: FONT, fontWeight: 800, fontSize: letra, lineHeight: 1.12, color: TINTA, overflowWrap: "anywhere" }} />
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 8, fontWeight: 800, fontSize: "0.86rem", color: tipo.ink }}>
                <span style={{ overflowWrap: "anywhere" }}>Para {pareja}</span><span>{texto.length}/{MENSAJE_MAX}</span>
              </div>
            </div>
          </div>

          {ofreceInicios(texto) && !seVa && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1rem", color: TINTA, marginBottom: 7 }}>{texto.trim() ? "¿Otro inicio?" : "Empieza con…"}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {tipo.inicios.map(t => (
                  <button key={t} onClick={() => { setBorrador({ texto: `${t} `, intencion }); campo.current?.focus(); }} style={{ minHeight: 40, background: "#fff", border: `2px solid ${LINEA}`, borderRadius: 20, padding: "6px 12px", fontFamily: NUNITO, fontWeight: 800, fontSize: "0.88rem", lineHeight: 1.2, color: TINTA, textAlign: "left", cursor: "pointer" }}>{t.replace(/:$/, "")}…</button>
                ))}
              </div>
            </div>
          )}
        </div>
        {conTeclado
          ? <div style={{ flex: "none", padding: "4px 18px 12px" }}><button onClick={colgar} disabled={!listo || seVa} style={{ ...boton(listo), padding: "9px" }}>Colgar mi mensaje</button></div>
          : <Colina abajo="calc(env(safe-area-inset-bottom, 0px) + 24px)"><button onClick={colgar} disabled={!listo || seVa} style={boton(listo)}>{seVa ? "¡Ahí va!" : listo ? "Colgar mi mensaje" : texto.trim() ? "Completa la frase" : "Escribe tu mensaje"}</button></Colina>}
      </div>
    </div>
  );
}

// ── Tarjetas chicas: cuatro por cuerda, se deslizan de lado ──
const GIROS = [-3, 2, -2, 3];
const CAIDAS = [12, 20, 20, 12];

function Tira({ mensajes, elegidoId, sinAbrir, onElegir }) {
  const grupos = cuerdas(mensajes);
  const [hoja, setHoja] = useState(0);
  const alDeslizar = (e) => { const el = e.currentTarget; if (el.clientWidth) setHoja(Math.round(el.scrollLeft / el.clientWidth)); };
  return (
    <>
    <div className="msj-tira" onScroll={alDeslizar} role="group" aria-label="Todos los mensajes" style={{ position: "relative", display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
      {grupos.map((grupo, p) => (
        <div key={p} style={{ position: "relative", flex: "0 0 100%", boxSizing: "border-box", scrollSnapAlign: "start", display: "grid", gridTemplateColumns: `repeat(${POR_CUERDA}, minmax(0, 1fr))`, gap: 10, padding: "6px 14px 12px" }}>
          <Cuerda top={6} />
          {grupo.map((m, i) => {
            const tipo = intencionDe(m.intencion);
            const on = m.id === elegidoId;
            const nuevo = sinAbrir.has(String(m.id));
            const fecha = nuevo ? "Nuevo" : fechaMensaje(m.time);
            return (
              <div key={m.id} style={{ position: "relative", paddingTop: CAIDAS[i] }}>
                <Pinza style={{ left: "50%", marginLeft: -7, top: CAIDAS[i] - 14 }} />
                <button onClick={() => onElegir(m.id)} aria-pressed={on} aria-label={`${tipo.label || "Mensaje"}, ${fecha}`}
                  style={{ width: "100%", height: 84, boxSizing: "border-box", background: tipo.bg, border: `2.5px solid ${LINEA}`, borderRadius: 13, padding: "20px 3px 5px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, transform: `rotate(${GIROS[i]}deg)`, boxShadow: on ? "0 0 0 3px #fff" : "none", fontFamily: FONT, fontWeight: 800, fontSize: "clamp(0.72rem, 3.5vw, 0.86rem)", lineHeight: 1.02, color: TINTA, cursor: "pointer", overflow: "hidden" }}>
                  <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", maxWidth: "100%", overflowWrap: "anywhere" }}>{tipo.label || m.text}</span>
                  <span style={nuevo
                    ? { background: "#c05068", color: "#fff", borderRadius: 20, padding: "2px 7px", fontFamily: NUNITO, fontSize: "0.68rem" }
                    : { fontFamily: NUNITO, fontSize: "0.7rem", color: tipo.ink, whiteSpace: "nowrap" }}>{fecha}</span>
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
    {grupos.length > 1 && (
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", gap: 6 }}>
        {/* Con muchas cuerdas, los puntitos no caben: se dice en número */}
        {grupos.length <= 8
          ? grupos.map((_, p) => <span key={p} style={{ width: 8, height: 8, borderRadius: "50%", background: p === hoja ? TINTA : "#fff" }} />)
          : <span style={{ background: "#fff", borderRadius: 50, padding: "2px 10px", fontWeight: 800, fontSize: "0.76rem", color: TINTA }}>{hoja + 1} de {grupos.length}</span>}
      </div>
    )}
    </>
  );
}

// nuevos: ids sin leer al momento de abrir la pantalla
export default function Mensajes({ mensajes = [], nuevos = [], user, onEnviar, onVolver }) {
  const [elegidoId, setElegidoId] = useState(null);
  const [escribiendo, setEscribiendo] = useState(false);
  const [borrador, setBorrador] = useState({ texto: "", intencion: null });
  const enviado = useRef(false); // si solo se regresa, el borrador se conserva
  // Quien abre el buzón marca todo como visto; aquí se recuerda qué falta por leer en grande
  const [alAbrir] = useState(() => ({ nuevos: new Set(nuevos.map(String)), habia: new Set(mensajes.map(m => String(m.id))) }));
  const [abiertos, setAbiertos] = useState(() => new Set());

  const partes = String(user?.names || "").split("&").map(s => s.trim()).filter(Boolean);
  const otra = user?.isOwner !== false ? partes[1] : partes[0];
  const pareja = otra && otra !== "?" ? otra : "tu pareja";

  const grande = mensajes.find(m => m.id === elegidoId) || mensajes[0];
  const idGrande = grande ? String(grande.id) : null;
  const esNuevo = (id) => alAbrir.nuevos.has(id) || !alAbrir.habia.has(id);
  // Se queda en el que se está leyendo aunque llegue otro
  useEffect(() => {
    if (!idGrande) return;
    setElegidoId(grande.id);
    setAbiertos(s => (s.has(idGrande) ? s : new Set(s).add(idGrande)));
  }, [idGrande]); // eslint-disable-line react-hooks/exhaustive-deps
  const [llegadas] = useState(() => new Map());
  if (idGrande && !llegadas.has(idGrande)) llegadas.set(idGrande, esNuevo(idGrande) && !abiertos.has(idGrande));
  const sinAbrir = new Set(mensajes.map(m => String(m.id)).filter(id => esNuevo(id) && !abiertos.has(id) && id !== idGrande));

  const elegir = (id) => {
    if (idGrande) llegadas.set(idGrande, false); // la golondrina llega una sola vez
    setElegidoId(id);
  };
  const cerrarEscribir = () => {
    setEscribiendo(false);
    if (enviado.current) setBorrador({ texto: "", intencion: null });
    enviado.current = false;
  };
  const tipo = intencionDe(grande?.intencion);
  const llega = Boolean(idGrande && llegadas.get(idGrande));

  return (
    <div style={{ position: "relative", minHeight: "100vh", boxSizing: "border-box", overflow: "hidden", background: CIELO, display: "flex", flexDirection: "column", fontFamily: NUNITO }}>
      <style>{CSS}</style>
      <Encabezado volver="Nosotros" onVolver={onVolver} titulo="Mensajes de amor" sub={`El tendedero de ${pareja} para ti`} />

      <div style={{ position: "relative", flex: "none", paddingTop: 34, marginTop: 14 }}>
        <img src="/jardin/obj/clouds.webp" alt="" style={{ ...sinTope, width: 118, left: -40, top: -6 }} />
        <Cuerda alto={48} />
        <div key={idGrande || "vacio"} className="msj-anim" style={{ position: "relative", margin: "0 30px", transform: "rotate(-2deg)", transformOrigin: "50% 0", animation: !grande ? "none" : llega ? "msjLlega 1.3s ease-out both" : "msjCambia 0.25s ease-out both" }}>
          <Pinza style={{ left: "13%", top: -17 }} />
          <Pinza style={{ left: "70%", top: -17 }} />
          <div aria-live="polite" style={{ minHeight: 236, boxSizing: "border-box", background: grande ? tipo.bg : "#fffaf0", border: `3px solid ${LINEA}`, borderRadius: 22, padding: "26px 19px 14px", display: "flex", flexDirection: "column", boxShadow: "0 6px 0 rgba(62,60,62,0.18)" }}>
            {grande ? (
              <>
                {tipo.label && <span style={{ alignSelf: "flex-start", background: TINTA, color: "#fff", borderRadius: 50, padding: "3px 13px", fontFamily: FONT, fontWeight: 800, fontSize: "0.9rem" }}>{tipo.label}</span>}
                <div style={{ margin: "auto 0", padding: "12px 0", fontFamily: FONT, fontWeight: 800, fontSize: tamanoLetra(grande.text), lineHeight: 1.1, color: TINTA, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{grande.text}</div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontWeight: 800, fontSize: "0.86rem", color: tipo.ink }}>
                  <span style={{ overflowWrap: "anywhere" }}>De {grande.sender || pareja}</span><span style={{ whiteSpace: "nowrap" }}>{fechaMensaje(grande.time, { hora: true })}</span>
                </div>
              </>
            ) : (
              <div style={{ margin: "auto 0", fontFamily: FONT, fontWeight: 800, fontSize: 25, lineHeight: 1.15, color: TINTA, overflowWrap: "anywhere" }}>Aquí se va a colgar el primer mensaje de {pareja}.</div>
            )}
          </div>
        </div>
        <img key={`p${idGrande}`} className="msj-anim" src="/jardin/obj/swallow1.webp" alt="" style={{ ...sinTope, width: 72, right: 12, top: -8, zIndex: 2, animation: llega ? "msjPajaro 1.3s ease-out both" : "none" }} />
      </div>

      {mensajes.length > 1 && <div style={{ flex: "none", marginTop: 18 }}><Tira mensajes={mensajes} elegidoId={grande?.id} sinAbrir={sinAbrir} onElegir={elegir} /></div>}

      <div aria-hidden="true" style={{ flex: "1 0 84px", position: "relative", marginTop: 10 }}>
        <img src="/jardin/obj/clouds.webp" alt="" style={{ ...sinTope, width: 100, right: -28, bottom: 34 }} />
        <img src="/raices/panda-asomado.webp" alt="" style={{ ...sinTope, width: 146, left: "50%", marginLeft: -73, bottom: -4 }} />
      </div>
      <Colina abajo="calc(env(safe-area-inset-bottom, 0px) + 100px)">
        <button onClick={() => setEscribiendo(true)} style={boton()}>Colgarle un mensaje a {pareja}</button>
      </Colina>

      {escribiendo && <Escribir pareja={pareja} borrador={borrador} setBorrador={setBorrador}
        onColgar={(texto, intencion) => { enviado.current = true; onEnviar(texto, intencion); }}
        onCerrar={cerrarEscribir} />}
    </div>
  );
}
