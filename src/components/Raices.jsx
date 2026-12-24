import React, { useState } from "react";
import { C } from "../constants/colors";
import { RAICES_AREAS, RAICES_ICON, RAICES_CUSTOM_ICONS, RAICES_CUSTOM_COLORS, RAICES_MAX, RAICES_TEXTO_MAX } from "../content/raices";
import { catalogoRaices, rutinaRaices, marcadosRaices, diasCuidando, mensajeRaices, diasRestantes, habitoVencido } from "../logic/raices";
import { HeartIcon } from "../lessons/ui";

const FONT = "'Baloo 2',sans-serif";
const CARD_BG = "#fdfafc";

// Acento por modo: "yo" lila, "nosotros" rosa
const ACENTO = {
  yo: { fuerte: C.olive, suave: "#ece3fb", borde: C.oliveL },
  nosotros: { fuerte: C.salmon, suave: "#fbdde8", borde: "#f2a7c2" },
};

const CSS = `
@keyframes raizGota { 0% { opacity: 0; transform: translateY(0) scale(0.7); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(-34px) scale(1.1); } }
@keyframes raizPop { 0% { transform: scale(1); } 40% { transform: scale(1.22); } 100% { transform: scale(1); } }
@keyframes raizIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.raiz-scroll::-webkit-scrollbar { display: none; }
`;

const fechaBonita = (d = new Date()) => {
  const dia = d.toLocaleDateString("es", { weekday: "short" }).replace(".", "");
  const mes = d.toLocaleDateString("es", { month: "long" });
  return `${dia.charAt(0).toUpperCase()}${dia.slice(1)} ${d.getDate()} · ${mes}`;
};

function Icono({ h, size = 40 }) {
  if (h.propio) {
    return (
      <div style={{ width: size, height: size, borderRadius: "50%", background: h.color || RAICES_CUSTOM_COLORS[0], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <img src={RAICES_ICON(h.icon)} alt="" style={{ width: size * 0.74, height: size * 0.74 }} />
      </div>
    );
  }
  return <img src={RAICES_ICON(h.icon)} alt="" style={{ width: size, height: size, flexShrink: 0 }} />;
}

function BotonAtras({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Volver" style={{ width: 42, height: 42, borderRadius: "50%", border: `1.5px solid ${C.border}`, background: "rgba(255,255,255,0.75)", color: C.dark, fontSize: "1.25rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>←</button>
  );
}

function BotonGrande({ children, onClick, disabled, color = C.oliveL }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ width: "100%", border: "none", borderRadius: 999, padding: "14px 20px", background: disabled ? C.sand : color, color: "#fff", fontFamily: FONT, fontSize: "1.2rem", fontWeight: 700, cursor: disabled ? "default" : "pointer", boxShadow: disabled ? "none" : "0 4px 0 rgba(63,47,90,0.18)" }}>{children}</button>
  );
}

// Panda(s) asomados sobre el borde superior de la tarjeta
function PandasAsomados({ modo }) {
  const doble = modo === "nosotros";
  return (
    <div style={{ display: "flex", justifyContent: "center", position: "relative", zIndex: 2, marginBottom: doble ? -6 : -10 }}>
      <img src={doble ? "/raices/pandas-asomados.webp" : "/raices/panda-asomado.webp"} alt="" style={{ width: doble ? "min(64%, 270px)" : "min(48%, 200px)" }} />
    </div>
  );
}

function Tarjeta({ children, style }) {
  return (
    <div style={{ background: CARD_BG, borderRadius: 30, border: `1.5px solid ${C.border}`, boxShadow: "0 10px 30px rgba(63,47,90,0.12)", padding: "22px 16px 18px", position: "relative", zIndex: 1, ...style }}>{children}</div>
  );
}

// ─── INTRO ────────────────────────────────────────────
function Intro({ onEmpezar }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", padding: "14px 16px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "8px 0" }}>
        <img src="/raices/intro.webp" alt="" style={{ width: "min(96%, 400px)", animation: "raizIn 0.5s ease" }} />
      </div>
      <Tarjeta style={{ textAlign: "center", padding: "26px 22px 24px" }}>
        <div style={{ fontFamily: FONT, fontSize: "1.3rem", fontWeight: 800, color: C.dark, lineHeight: 1.25, margin: "0 0 20px" }}>Crea los hábitos que te cuidan a ti y a tu relación</div>
        <BotonGrande onClick={onEmpezar}>Empezar</BotonGrande>
      </Tarjeta>
    </div>
  );
}

// ─── NUEVO HÁBITO ─────────────────────────────────────
function NuevoHabito({ modo, onAgregar, onClose }) {
  const [texto, setTexto] = useState("");
  const [icon, setIcon] = useState(RAICES_CUSTOM_ICONS[0]);
  const [color, setColor] = useState(RAICES_CUSTOM_COLORS[0]);
  const [para, setPara] = useState("ti");
  const limpio = texto.trim();
  const agregar = () => {
    if (!limpio) return;
    onAgregar({ id: `c_${Date.now()}`, texto: limpio, icon, color, ...(modo === "nosotros" ? { para } : {}) });
  };
  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }} style={{ position: "fixed", inset: 0, background: "rgba(40,28,60,0.5)", zIndex: 10, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: 480, animation: "raizIn 0.25s ease" }}>
        <PandasAsomados modo="nosotros" />
        <div style={{ background: CARD_BG, borderRadius: "30px 30px 0 0", padding: "20px 18px calc(env(safe-area-inset-bottom) + 20px)", maxHeight: "78vh", overflowY: "auto" }}>
          <div style={{ fontFamily: FONT, fontSize: "1.6rem", fontWeight: 800, color: C.dark, textAlign: "center", marginBottom: 12 }}>Nuevo hábito</div>
          <input value={texto} maxLength={RAICES_TEXTO_MAX} onChange={e => setTexto(e.target.value)} placeholder={modo === "yo" ? "Ej. Tomar agua" : "Ej. Llamarle en la comida"} autoFocus
            style={{ width: "100%", boxSizing: "border-box", border: `1.5px solid ${C.inkL}`, borderRadius: 14, padding: "13px 14px", fontFamily: FONT, fontSize: "1.05rem", color: C.ink, background: "#fff", outline: "none" }} />

          {modo === "nosotros" && (
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              {[{ id: "ti", l: "💌 Para ti" }, { id: "juntos", l: "🐼🐼 Juntos" }].map(o => (
                <button key={o.id} onClick={() => setPara(o.id)} style={{ flex: 1, borderRadius: 999, padding: "9px 0", fontFamily: FONT, fontSize: "0.98rem", fontWeight: 700, cursor: "pointer", border: `1.5px solid ${para === o.id ? C.oliveL : C.border}`, background: para === o.id ? C.oliveL : "#fff", color: para === o.id ? "#fff" : C.inkM }}>{o.l}</button>
              ))}
            </div>
          )}

          <div style={{ fontFamily: FONT, fontSize: "1.05rem", fontWeight: 700, color: C.dark, margin: "16px 0 10px" }}>Elige un ícono</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
            {RAICES_CUSTOM_ICONS.map((ic, i) => (
              <button key={ic} onClick={() => setIcon(ic)} aria-label={ic} style={{ aspectRatio: "1", borderRadius: "50%", border: icon === ic ? `3px solid ${C.olive}` : "3px solid transparent", background: RAICES_CUSTOM_COLORS[i % RAICES_CUSTOM_COLORS.length], display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
                <img src={RAICES_ICON(ic)} alt="" style={{ width: "72%", height: "72%" }} />
              </button>
            ))}
          </div>

          <div style={{ fontFamily: FONT, fontSize: "1.05rem", fontWeight: 700, color: C.dark, margin: "16px 0 10px", textAlign: "center" }}>Color</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, marginBottom: 20 }}>
            {RAICES_CUSTOM_COLORS.map(c => (
              <button key={c} onClick={() => setColor(c)} aria-label="color" style={{ width: 40, height: 40, borderRadius: "50%", background: c, cursor: "pointer", border: color === c ? `3px solid ${C.olive}` : `1.5px solid ${C.border}` }} />
            ))}
          </div>
          <BotonGrande onClick={agregar} disabled={!limpio}>Agregar a mi rutina</BotonGrande>
        </div>
      </div>
    </div>
  );
}

// ─── CREAR RUTINA ─────────────────────────────────────
function CrearRutina({ modo, data, onGuardar, onBack, onToast }) {
  const [sel, setSel] = useState(data?.seleccion || []);
  const [custom, setCustom] = useState(data?.custom || []);
  const [area, setArea] = useState("todas");
  const [nuevo, setNuevo] = useState(false);
  const catalogo = catalogoRaices(modo, { custom });
  const areas = [{ id: "todas", label: "Todas" }, ...RAICES_AREAS[modo], ...(custom.length ? [{ id: "propio", label: "Míos" }] : [])];
  const visibles = area === "todas" ? catalogo : catalogo.filter(h => h.area === area);

  const toggle = id => {
    if (sel.includes(id)) return setSel(sel.filter(x => x !== id));
    if (sel.length >= RAICES_MAX) return onToast(`Máximo ${RAICES_MAX}: menos es más 🌱`);
    setSel([...sel, id]);
  };
  const borrar = id => {
    setCustom(custom.filter(c => c.id !== id));
    setSel(sel.filter(x => x !== id));
    onToast("Hábito borrado");
  };
  const agregar = h => {
    setCustom([...custom, h]);
    if (sel.length < RAICES_MAX) setSel([...sel, h.id]);
    setNuevo(false);
  };

  return (
    <div style={{ minHeight: "100%", padding: "calc(var(--margen-arriba, 0px) + 14px) 14px 0", display: "flex", flexDirection: "column" }}>
      <BotonAtras onClick={onBack} />
      <div style={{ marginTop: 2 }}><PandasAsomados modo={modo} /></div>
      <Tarjeta style={{ flex: 1, borderRadius: "30px 30px 0 0", padding: "20px 14px 0", borderBottom: "none" }}>
        <div style={{ fontFamily: FONT, fontSize: "1.9rem", fontWeight: 800, color: C.dark, textAlign: "center", lineHeight: 1.05 }}>Crea tu rutina</div>
        <div style={{ fontFamily: FONT, fontSize: "1.05rem", fontWeight: 600, color: C.dark, textAlign: "center", marginTop: 4 }}>
          {modo === "yo" ? "Elige lo que quieras cuidar" : "Elige qué harás tú por la relación"}
        </div>

        <div className="raiz-scroll" style={{ display: "flex", gap: 8, overflowX: "auto", padding: "14px 2px 12px", scrollbarWidth: "none" }}>
          {areas.map(a => (
            <button key={a.id} onClick={() => setArea(a.id)} style={{ flexShrink: 0, borderRadius: 999, padding: "7px 16px", fontFamily: FONT, fontSize: "0.98rem", fontWeight: 700, cursor: "pointer", border: `1.5px solid ${area === a.id ? C.oliveL : C.sand}`, background: area === a.id ? C.oliveL : "#fff", color: area === a.id ? "#fff" : C.ink }}>{a.label}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <button onClick={() => setNuevo(true)} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 72, borderRadius: 18, border: `2px dashed ${C.oliveL}`, background: "rgba(184,160,232,0.08)", fontFamily: FONT, fontSize: "0.95rem", fontWeight: 700, color: C.olive, cursor: "pointer" }}>
            <span style={{ fontSize: "1.4rem", lineHeight: 1 }}>＋</span> Crear el mío
          </button>
          {visibles.map(h => {
            const on = sel.includes(h.id);
            return (
              <button key={h.id} onClick={() => toggle(h.id)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, minHeight: 72, padding: "10px 8px", borderRadius: 18, background: "#fff", cursor: "pointer", textAlign: "left", border: on ? `2px solid ${C.oliveL}` : `1.5px solid ${C.line}`, boxShadow: on ? "0 3px 0 rgba(139,111,201,0.18)" : "none" }}>
                <Icono h={h} size={40} />
                <span style={{ fontFamily: FONT, fontSize: "0.86rem", fontWeight: 600, color: C.ink, lineHeight: 1.15 }}>{h.texto}</span>
                {h.propio && <span role="button" aria-label="Borrar hábito" onClick={e => { e.stopPropagation(); borrar(h.id); }} style={{ position: "absolute", bottom: 4, right: 6, fontSize: "0.75rem", fontWeight: 800, color: C.inkL, padding: 4 }}>✕</span>}
                {on && <span style={{ position: "absolute", top: -8, right: -8, width: 26, height: 26, borderRadius: "50%", background: C.oliveL, color: "#fff", fontSize: "0.85rem", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #fff" }}>✓</span>}
              </button>
            );
          })}
        </div>


        <div style={{ position: "sticky", bottom: 0, padding: "14px 0 calc(env(safe-area-inset-bottom) + 16px)", background: CARD_BG }}>
          <BotonGrande onClick={() => onGuardar(sel, custom)} disabled={sel.length === 0}>Guardar rutina{sel.length ? ` (${sel.length})` : ""}</BotonGrande>
        </div>
      </Tarjeta>
      {nuevo && <NuevoHabito modo={modo} onAgregar={agregar} onClose={() => setNuevo(false)} />}
    </div>
  );
}

// ─── RUTINA DE HOY ────────────────────────────────────
// Retos de las semillas en la rutina: solo en el teléfono de quien los creó (datos privados).
// Van con el rosa de las semillas para distinguirlos de los hábitos.
const ROSA_SEMILLA = { fuerte: "#F28DA8", suave: "#FDEFF3" };
function FilaRetoSemilla({ r, onHecho }) {
  const on = r.estado === "hecho";
  const linea = (r.detalles || []).filter(Boolean).join(" · ");
  return (
    <button onClick={() => !on && onHecho(r)} disabled={on} aria-label={`${r.titulo ? r.titulo + ": " : ""}${r.texto}${linea ? ". " + linea : ""}${r.idea ? ". " + r.idea : ""}`} aria-pressed={on}
      style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 66, padding: "8px 12px 8px 14px", borderRadius: r.idea ? 30 : 999, cursor: on ? "default" : "pointer", textAlign: "left",
        background: ROSA_SEMILLA.suave, border: `1.5px solid ${ROSA_SEMILLA.fuerte}`, transition: "background 0.15s" }}>
      <span aria-hidden="true" style={{ width: 42, height: 42, borderRadius: "50%", flexShrink: 0, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.35rem" }}>{r.corazon ? <HeartIcon size={24} color="#E8608C" /> : "🌱"}</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: "block", fontFamily: FONT, fontSize: "1.08rem", fontWeight: 700, color: C.ink, lineHeight: 1.15 }}>{r.texto}</span>
        {linea && <span style={{ display: "block", fontFamily: FONT, fontSize: "0.88rem", fontWeight: 600, color: C.inkM, marginTop: 2 }}>{linea}</span>}
        {r.idea && <span style={{ display: "block", fontFamily: FONT, fontSize: "0.88rem", fontWeight: 700, color: "#9A3057", marginTop: 2, overflowWrap: "anywhere" }}>{r.idea}</span>}
      </span>
      <span key={on ? "on" : "off"} style={{ width: 38, height: 38, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: on ? ROSA_SEMILLA.fuerte : "#fff", border: on ? "none" : `2px solid ${ROSA_SEMILLA.fuerte}`, color: "#fff", fontSize: "1.15rem", fontWeight: 800, animation: on ? "raizPop 0.35s ease" : "none" }}>{on ? "✓" : ""}</span>
    </button>
  );
}

// Hábito que vino de una semilla y ya cumplió sus días: cada quien decide qué hacer con él
function CheckinHabitoSemilla({ h, modo, onDecidir }) {
  const opcion = (id, label, primario) => (
    <button onClick={() => onDecidir(h, id)} style={{ width: "100%", borderRadius: 999, padding: "11px 14px", fontFamily: FONT, fontSize: "1rem", fontWeight: 700, cursor: "pointer",
      border: primario ? "none" : `1.5px solid ${ROSA_SEMILLA.fuerte}`, background: primario ? ROSA_SEMILLA.fuerte : "#fff", color: primario ? "#fff" : C.ink }}>{label}</button>
  );
  return (
    <div style={{ borderRadius: 26, padding: "16px 14px 14px", background: ROSA_SEMILLA.suave, border: `1.5px solid ${ROSA_SEMILLA.fuerte}`, animation: "raizIn 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Icono h={{ ...h, propio: true }} size={42} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: "block", fontFamily: FONT, fontSize: "0.85rem", fontWeight: 700, color: ROSA_SEMILLA.fuerte }}>🌱 {h.semilla?.etiqueta}</span>
          <span style={{ display: "block", fontFamily: FONT, fontSize: "1.05rem", fontWeight: 700, color: C.ink, lineHeight: 1.15 }}>{h.texto}</span>
        </span>
      </div>
      <div style={{ fontFamily: FONT, fontSize: "1.12rem", fontWeight: 800, color: C.dark, textAlign: "center", margin: "12px 0 10px" }}>Ya pasaron sus días de prueba. {modo === "yo" ? "¿Le sigues?" : "¿Lo siguen?"}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {opcion("seguir", modo === "yo" ? "Se queda en mi rutina" : "Se queda en nuestra rutina", true)}
        {opcion("soltar", "Ya cumplió su función")}
        {h.semilla?.id && !h.sinAcuerdo && opcion("acuerdo", "Volverlo acuerdo en Burbuja")}
      </div>
    </div>
  );
}

function RutinaHoy({ modo, data, partnerData, partnerName, fecha, onToggle, onNotar, onEditar, retosSemilla = [], onRetoSemilla, renderCheckin, onDecidirSemilla }) {
  const [gotas, setGotas] = useState({}); // id → timestamp de la animación "+💧"
  const ac = ACENTO[modo];
  // Los hábitos de semilla vencidos no cuentan en el progreso: se muestran como pregunta
  const todos = rutinaRaices(modo, data);
  const porRevisar = todos.filter(h => habitoVencido(h, fecha));
  const rutina = todos.filter(h => !habitoVencido(h, fecha));
  const hechos = marcadosRaices(data, fecha);
  const hechosEnRutina = rutina.filter(h => hechos.includes(h.id)).length;
  const notadosPorPareja = data?.notados?.[fecha] || [];
  const dias = diasCuidando(data, fecha);

  // Lo que mi pareja marcó hoy en su "Nosotros" (nunca su "Yo")
  const dePareja = modo === "nosotros"
    ? rutinaRaices("nosotros", partnerData).filter(h => marcadosRaices(partnerData, fecha).includes(h.id))
    : [];
  // Los "Lo noté" se guardan en el documento de quien hizo el hábito
  const notadosHoy = partnerData?.notados?.[fecha] || [];

  const tocar = h => {
    const marcando = !hechos.includes(h.id);
    if (marcando) setGotas(g => ({ ...g, [h.id]: Date.now() }));
    onToggle(h);
  };

  return (
    <div style={{ padding: "18px 14px 24px" }}>
      <PandasAsomados modo={modo} />
      <Tarjeta>
        <div style={{ fontFamily: FONT, fontSize: "1.55rem", fontWeight: 700, color: C.dark, textAlign: "center" }}>{fechaBonita()}</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, margin: "8px 0 14px", flexWrap: "wrap" }}>
          <span style={{ background: "#fbdde8", borderRadius: 999, padding: "5px 14px", fontFamily: FONT, fontSize: "1rem", fontWeight: 700, color: C.dark }}>💧 {dias} {dias === 1 ? "día" : "días"} {modo === "yo" ? "cuidándote" : "cuidándonos"}</span>
        </div>

        <div style={{ position: "relative", height: 30, borderRadius: 999, background: C.sandL, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, width: `${rutina.length ? (hechosEnRutina / rutina.length) * 100 : 0}%`, background: C.oliveL, borderRadius: 999, transition: "width 0.5s ease" }} />
          <div style={{ position: "relative", textAlign: "center", lineHeight: "30px", fontFamily: FONT, fontSize: "1.05rem", fontWeight: 800, color: hechosEnRutina ? "#fff" : C.inkM, textShadow: hechosEnRutina ? "0 1px 2px rgba(63,47,90,0.35)" : "none" }}>{hechosEnRutina} / {rutina.length}</div>
        </div>
        <div style={{ fontFamily: FONT, fontSize: "1.08rem", fontWeight: 700, color: C.dark, textAlign: "center", margin: "10px 0 14px" }}>{mensajeRaices(hechosEnRutina, rutina.length)}</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {retosSemilla.map(r => (r.vencido && renderCheckin
            ? <div key={r.id}>{renderCheckin(r)}</div>
            : <FilaRetoSemilla key={r.id} r={r} onHecho={x => onRetoSemilla?.(x.id, "hecho")} />))}
          {porRevisar.map(h => <CheckinHabitoSemilla key={h.id} h={h} modo={modo} onDecidir={(x, d) => onDecidirSemilla?.(x, d)} />)}
          {rutina.map(h => {
            const on = hechos.includes(h.id);
            const notado = notadosPorPareja.includes(h.id);
            // Hábito de semilla: rosa de las semillas, etiqueta y días que le quedan
            const sem = h.semilla && h.hasta;
            const quedan = sem ? diasRestantes(h, fecha) : null;
            return (
              <button key={h.id} onClick={() => tocar(h)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, minHeight: 66, padding: "8px 12px 8px 14px", borderRadius: 999, cursor: "pointer", textAlign: "left", transition: "background 0.2s",
                background: sem ? ROSA_SEMILLA.suave : on ? ac.suave : "#fff", border: `1.5px solid ${sem ? ROSA_SEMILLA.fuerte : on ? "transparent" : C.line}` }}>
                <Icono h={h} size={42} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  {sem && <span style={{ display: "block", fontFamily: FONT, fontSize: "0.8rem", fontWeight: 700, color: ROSA_SEMILLA.fuerte, lineHeight: 1.2 }}>🌱 {h.semilla.etiqueta} · {quedan === 1 ? "queda 1 día" : `quedan ${quedan} días`}</span>}
                  <span style={{ display: "block", fontFamily: FONT, fontSize: "1.08rem", fontWeight: 600, color: C.ink, lineHeight: 1.15 }}>{h.texto}</span>
                  {h.detalle && <span style={{ display: "block", fontFamily: FONT, fontSize: "0.9rem", fontWeight: 600, color: C.ink, opacity: 0.8, lineHeight: 1.2 }}>{h.detalle}</span>}
                </span>
                {notado && <span title="Tu pareja lo notó" style={{ fontSize: "1.1rem" }}>💗</span>}
                <span key={on ? "on" : "off"} style={{ width: 38, height: 38, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: on ? (sem ? ROSA_SEMILLA.fuerte : ac.fuerte) : "#fff", border: on ? "none" : `2px solid ${sem ? ROSA_SEMILLA.fuerte : C.oliveL}`, color: "#fff", fontSize: "1.15rem", fontWeight: 800, animation: on ? "raizPop 0.35s ease" : "none" }}>{on ? "✓" : ""}</span>
                {gotas[h.id] && <span key={gotas[h.id]} style={{ position: "absolute", right: 18, top: -4, fontFamily: FONT, fontWeight: 800, color: C.sky, fontSize: "0.95rem", animation: "raizGota 0.9s ease forwards", pointerEvents: "none" }}>+💧</span>}
              </button>
            );
          })}
        </div>

        {modo === "nosotros" && (
          <div style={{ marginTop: 18, borderTop: `1.5px dashed ${C.sand}`, paddingTop: 14 }}>
            <div style={{ fontFamily: FONT, fontSize: "1.15rem", fontWeight: 800, color: C.dark, marginBottom: 8 }}>💌 Hoy {partnerName} te dedicó</div>
            {dePareja.length === 0 ? (
              <div style={{ fontFamily: FONT, fontSize: "0.98rem", color: C.inkM, fontWeight: 600 }}>Cuando {partnerName} marque algo para ti, aparecerá aquí.</div>
            ) : dePareja.map(h => {
              const yaNotado = notadosHoy.includes(h.id);
              return (
                <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 4px" }}>
                  <Icono h={h} size={34} />
                  <span style={{ flex: 1, fontFamily: FONT, fontSize: "1rem", fontWeight: 600, color: C.ink, lineHeight: 1.15 }}>{h.texto}</span>
                  <button onClick={() => !yaNotado && onNotar(h)} disabled={yaNotado} style={{ flexShrink: 0, borderRadius: 999, padding: "6px 12px", fontFamily: FONT, fontSize: "0.92rem", fontWeight: 700, border: "none", cursor: yaNotado ? "default" : "pointer", background: yaNotado ? "#fbdde8" : C.salmon, color: yaNotado ? C.salmon : "#fff" }}>{yaNotado ? "💗 Notado" : "Lo noté 💗"}</button>
                </div>
              );
            })}
          </div>
        )}

        <button onClick={onEditar} style={{ display: "block", margin: "16px auto 2px", background: "none", border: "none", fontFamily: FONT, fontSize: "1.08rem", fontWeight: 700, color: C.oliveL, cursor: "pointer" }}>✏️ Cambiar mi rutina</button>
      </Tarjeta>
    </div>
  );
}

// ─── PESTAÑA ──────────────────────────────────────────
// Aún sin hábitos elegidos: invitación a armar la rutina
function SinRutina({ modo, onCrear }) {
  return (
    <div style={{ padding: "26px 14px 24px" }}>
      <PandasAsomados modo={modo} />
      <Tarjeta style={{ textAlign: "center", padding: "26px 22px 24px" }}>
        <div style={{ fontFamily: FONT, fontSize: "1.6rem", fontWeight: 800, color: C.dark, lineHeight: 1.1 }}>{modo === "yo" ? "Tu rutina" : "Tu rutina para cuidar la relación"}</div>
        <div style={{ fontFamily: FONT, fontSize: "1.08rem", fontWeight: 600, color: C.dark, lineHeight: 1.3, margin: "10px 0 20px" }}>
          {modo === "yo" ? "Elige los hábitos que te cuidan a ti. Solo tú los ves 🔒" : "Son acciones que haces tú y les hacen bien a los dos"}
        </div>
        <BotonGrande onClick={onCrear} color={ACENTO[modo].fuerte}>Crear rutina</BotonGrande>
      </Tarjeta>
    </div>
  );
}

// progreso: { yo: { total, hechos }, nosotros: { total, hechos } }
export default function Raices({ modo, onModo, progreso, data, partnerData, partnerName, bamboo, fecha, introVisto, onIntroVisto, onGuardarRutina, onToggle, onNotar, onToast, retosSemilla = [], onRetoSemilla, renderCheckin, onDecidirSemilla }) {
  // Con un reto de semilla pendiente, la rutina de hoy se muestra aunque aún no haya hábitos elegidos
  const tieneRutina = (data?.seleccion || []).length > 0 || retosSemilla.length > 0;
  const [creando, setCreando] = useState(false);

  return (
    <div style={{ position: "relative", minHeight: "100vh", paddingBottom: 90, background: C.cream }}>
      <style>{CSS}</style>
      <div aria-hidden="true" style={{ position: "fixed", top: 0, bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "url(/raices/fondo.webp) center bottom / cover no-repeat", pointerEvents: "none" }} />
      <div style={{ position: "relative" }}>
        {/* Encabezado igual que Camino y Nosotros */}
        <div style={{ background: C.dark, padding: "max(44px, calc(var(--margen-arriba, 0px) + 12px)) 18px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.6rem", color: C.cream2 }}>Raíces</div>
          <div style={{ background: C.olive, borderRadius: 20, padding: "5px 12px", fontFamily: FONT, fontSize: "0.85rem", color: C.cream2 }}>{bamboo} 🌿</div>
        </div>

        {!introVisto ? <Intro onEmpezar={onIntroVisto} /> : (
          <>
            <div style={{ display: "flex", gap: 10, padding: "16px 14px 0" }}>
              {[{ id: "yo", label: "Yo" }, { id: "nosotros", label: "Nosotros" }].map(m => {
                const activo = modo === m.id;
                const p = progreso[m.id];
                return (
                  <button key={m.id} onClick={() => onModo(m.id)} aria-pressed={activo} style={{ flex: 1, minHeight: 52, borderRadius: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    fontFamily: FONT, fontSize: "1.1rem", fontWeight: 700, background: activo ? ACENTO[m.id].fuerte : C.white, color: activo ? "#fff" : C.inkM,
                    border: `1.5px solid ${activo ? ACENTO[m.id].fuerte : C.border}`, boxShadow: activo ? "0 4px 0 rgba(0,0,0,0.18)" : `0 3px 0 ${C.border}` }}>
                    {m.label}
                    {p?.total > 0 && <span style={{ fontSize: "0.85rem", fontWeight: 800, opacity: 0.9 }}>{p.hechos >= p.total ? "🌸" : `${p.hechos}/${p.total}`}</span>}
                  </button>
                );
              })}
            </div>
            {tieneRutina
              ? <RutinaHoy key={modo} modo={modo} data={data} partnerData={partnerData} partnerName={partnerName} fecha={fecha}
                  onToggle={onToggle} onNotar={onNotar} onEditar={() => setCreando(true)}
                  retosSemilla={retosSemilla} onRetoSemilla={onRetoSemilla} renderCheckin={renderCheckin} onDecidirSemilla={onDecidirSemilla} />
              : <SinRutina modo={modo} onCrear={() => setCreando(true)} />}
          </>
        )}
      </div>

      {/* Elegir hábitos ocupa toda la pantalla, encima del menú */}
      {creando && (
        <div className="raiz-scroll" style={{ position: "fixed", inset: 0, zIndex: 5500, overflowY: "auto", background: `${C.cream} url(/raices/fondo.webp) center bottom / cover no-repeat fixed` }}>
          <div style={{ maxWidth: 480, margin: "0 auto", minHeight: "100%", display: "flex", flexDirection: "column" }}>
            <CrearRutina modo={modo} data={data} onToast={onToast} onBack={() => setCreando(false)}
              onGuardar={(sel, custom) => { onGuardarRutina(sel, custom); setCreando(false); window.scrollTo(0, 0); }} />
          </div>
        </div>
      )}
    </div>
  );
}
