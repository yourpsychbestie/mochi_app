import React, { useEffect, useState } from "react";
import { RAICES_AREAS, RAICES_ICON, RAICES_CUSTOM_ICONS, RAICES_CUSTOM_COLORS, RAICES_MAX, RAICES_TEXTO_MAX } from "../content/raices";
import { catalogoRaices, rutinaRaices, marcadosRaices, diasCuidando, mensajeRaices, diasRestantes, habitoVencido } from "../logic/raices";
import { etiquetaSemilla } from "../content/ordenSemillas";
import { HeartIcon } from "../lessons/ui";
import { P, RAICES_CSS, tonoDe, Escena, Tierra, Orilla, Palomita, Gota } from "./raices/dibujos";

const FONT = "'Baloo 2',sans-serif";
const NUNITO = "'Nunito',sans-serif";
const BORDE = `2.4px solid ${P.linea}`;

// Cada espacio tiene su cielo y su acento: "yo" lila, "nosotros" menta y rosa
const MODO = {
  yo: { cielo: "#E6DCFA", fondo: "#CFECDD", fuerte: "#7F5FC2" },
  nosotros: { cielo: "#BFE8E0", fondo: "#DCCFF5", fuerte: P.fuerte },
};

const letra = (fontSize, x) => ({ fontFamily: FONT, fontWeight: 800, fontSize, lineHeight: 1.15, color: P.tinta, ...x });
const chica = (fontSize = "0.95rem", x) => ({ fontFamily: NUNITO, fontWeight: 700, fontSize, lineHeight: 1.35, color: P.tinta2, ...x });

const fechaBonita = (d = new Date()) => {
  const t = d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" }).replace(",", "");
  return t.charAt(0).toUpperCase() + t.slice(1);
};

const Circulo = ({ icon, color, size = 46 }) => (
  <span aria-hidden="true" style={{ width: size, height: size, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.2px solid ${P.linea}`, background: color, display: "grid", placeItems: "center" }}>
    <img src={RAICES_ICON(icon)} alt="" style={{ width: "88%", height: "88%" }} />
  </span>
);

function BotonAtras({ onClick }) {
  return (
    <button type="button" onClick={onClick} aria-label="Volver" style={{ width: 44, height: 44, borderRadius: "50%", border: "none", background: "#fff", padding: 0, display: "grid", placeItems: "center", cursor: "pointer", flexShrink: 0 }}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M12 2.5L5.5 9l6.5 6.5" stroke={P.tinta} strokeWidth="3.6" fill="none" /></svg>
    </button>
  );
}

const BotonGrande = ({ children, onClick, disabled }) => (
  <button type="button" onClick={onClick} disabled={disabled} style={{ width: "100%", minHeight: 56, border: "none", borderRadius: 20, padding: "10px 20px", background: disabled ? "#E6DDF0" : P.fuerte, color: disabled ? P.tinta2 : "#fff", fontSize: "1.3rem", cursor: disabled ? "default" : "pointer", boxShadow: `0 5px 0 ${disabled ? "#C9BCDC" : P.fuerteSombra}` }}>{children}</button>
);

const Tarjeta = ({ children, color = P.papel, style }) => (
  <div style={{ boxSizing: "border-box", background: color, borderRadius: 20, border: BORDE, padding: "20px 18px 22px", ...style }}>{children}</div>
);

// ─── INTRO Y RUTINA VACÍA ─────────────────────────────
const EJEMPLO = [0, 1, 2, 3, 4].map(i => ({ id: `e${i}`, on: true, tono: tonoDe(null, i) }));
const VACIA = [{ id: "v", on: false, tono: tonoDe(null, 0) }];

function Invitacion({ modo, flores, titulo, children, boton, onClick }) {
  return (
    <>
      <div style={{ height: 22 }} />
      <Escena flores={flores} modo={modo} />
      <Tierra raices={[]}>
        <Tarjeta style={{ textAlign: "center" }}>
          <div style={letra("1.45rem")}>{titulo}</div>
          <div style={chica("1rem", { margin: "8px 0 18px" })}>{children}</div>
          <BotonGrande onClick={onClick}>{boton}</BotonGrande>
        </Tarjeta>
      </Tierra>
      <Orilla color={MODO[modo].fondo} />
    </>
  );
}

// ─── NUEVO HÁBITO ─────────────────────────────────────
function NuevoHabito({ modo, onAgregar, onClose }) {
  const [texto, setTexto] = useState("");
  const [icon, setIcon] = useState(RAICES_CUSTOM_ICONS[0]);
  const [color, setColor] = useState(RAICES_CUSTOM_COLORS[0]);
  const [para, setPara] = useState("ti");
  const limpio = texto.trim();
  const tono = c => tonoDe({ propio: true, color: c }, 0);
  const agregar = () => {
    if (!limpio) return;
    onAgregar({ id: `c_${Date.now()}`, texto: limpio, icon, color, ...(modo === "nosotros" ? { para } : {}) });
  };
  useEffect(() => {
    const tecla = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [onClose]);
  const subtitulo = letra("1.1rem", { margin: "18px 0 10px" });
  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }} style={{ position: "fixed", inset: 0, background: "rgba(63,47,90,0.55)", zIndex: 10, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div role="dialog" aria-modal="true" aria-label="Nuevo hábito" style={{ width: "100%", maxWidth: 480, animation: "raizIn 0.25s ease" }}>
        <div style={{ boxSizing: "border-box", background: P.papel, border: BORDE, borderBottom: "none", borderRadius: "26px 26px 0 0", padding: "14px 18px calc(env(safe-area-inset-bottom) + 24px)", maxHeight: "86vh", overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ width: 44 }} />
            <span style={letra("1.6rem")}>Nuevo hábito</span>
            <button type="button" onClick={onClose} aria-label="Cerrar" style={{ width: 44, height: 44, borderRadius: "50%", border: "none", background: "#EFE6FB", padding: 0, display: "grid", placeItems: "center", cursor: "pointer" }}>
              <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke={P.tinta} strokeWidth="3.6" /></svg>
            </button>
          </div>
          <input value={texto} maxLength={RAICES_TEXTO_MAX} onChange={e => setTexto(e.target.value)} placeholder={modo === "yo" ? "Ej. Tomar agua" : "Ej. Llamarle en la comida"} aria-label="¿Qué quieres hacer?" autoFocus
            style={{ width: "100%", boxSizing: "border-box", minHeight: 52, border: BORDE, borderRadius: 16, padding: "10px 14px", fontFamily: NUNITO, fontWeight: 700, fontSize: "1.05rem", color: P.tinta, background: "#fff" }} />

          {modo === "nosotros" && (
            <div style={{ display: "flex", gap: 9, marginTop: 14 }}>
              {[{ id: "ti", l: "Para mi pareja" }, { id: "juntos", l: "Para los dos" }].map(o => (
                <button type="button" key={o.id} onClick={() => setPara(o.id)} aria-pressed={para === o.id} style={{ flex: 1, minHeight: 46, borderRadius: 16, fontSize: "1rem", cursor: "pointer", border: BORDE, background: para === o.id ? P.amarillo : "#fff", color: P.tinta }}>{o.l}</button>
              ))}
            </div>
          )}

          <div style={subtitulo}>Elige un color</div>
          <div style={{ display: "flex", gap: 14 }}>
            {RAICES_CUSTOM_COLORS.map((c, i) => (
              <button type="button" key={c} onClick={() => setColor(c)} aria-label={`Color ${["lila", "verde", "rosa", "durazno"][i]}`} aria-pressed={color === c} style={{ width: 46, height: 46, borderRadius: "50%", background: tono(c).vivo, cursor: "pointer", border: BORDE, padding: 0, display: "grid", placeItems: "center" }}>{color === c && <Palomita ancho={20} />}</button>
            ))}
          </div>
          <div style={subtitulo}>Elige un dibujo</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8, marginBottom: 22 }}>
            {RAICES_CUSTOM_ICONS.map(ic => (
              <button type="button" key={ic} onClick={() => setIcon(ic)} aria-label={ic.replace("-", " ")} aria-pressed={icon === ic} style={{ aspectRatio: "1", borderRadius: "50%", border: icon === ic ? `4px solid ${P.fuerte}` : `2.2px solid ${P.linea}`, background: icon === ic ? tono(color).claro : "#fff", display: "grid", placeItems: "center", cursor: "pointer", padding: 0 }}>
                <img src={RAICES_ICON(ic)} alt="" style={{ width: "82%", height: "82%" }} />
              </button>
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
  const visibles = catalogo.map((h, i) => ({ h, tono: tonoDe(h, i) })).filter(({ h }) => area === "todas" || h.area === area);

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
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "calc(var(--margen-arriba, 0px) + 12px) 14px 12px" }}>
        <BotonAtras onClick={onBack} />
        <h1 style={letra("1.85rem", { margin: "2px 0 0", textAlign: "center" })}>Crea tu rutina</h1>
        <div style={chica("1rem", { textAlign: "center", marginTop: 4 })}>{modo === "yo" ? "Elige lo que quieras cuidar de ti" : "Elige qué harás tú por la relación"}</div>
        <div style={chica("0.95rem", { textAlign: "center" })}>Con dos o tres basta para empezar</div>
      </div>
      <div style={{ flex: 1, background: P.papel, borderTop: BORDE, padding: "0 14px", display: "flex", flexDirection: "column" }}>
        <div className="raiz-scroll" style={{ display: "flex", gap: 8, overflowX: "auto", padding: "14px 2px 14px", margin: "0 -2px", scrollbarWidth: "none" }}>
          {areas.map(a => (
            <button type="button" key={a.id} onClick={() => setArea(a.id)} aria-pressed={area === a.id} style={{ flexShrink: 0, minHeight: 44, borderRadius: 16, padding: "4px 16px", fontSize: "1rem", cursor: "pointer", border: BORDE, background: area === a.id ? P.amarillo : "#fff", color: P.tinta }}>{a.label}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 11 }}>
          <button type="button" onClick={() => setNuevo(true)} style={{ minHeight: 78, borderRadius: 18, border: `2.4px dashed ${P.linea}`, background: "transparent", fontSize: "1rem", color: P.tinta, cursor: "pointer" }}>+ Crear el mío</button>
          {visibles.map(({ h, tono }) => {
            const on = sel.includes(h.id);
            return (
              <div key={h.id} style={{ position: "relative", display: "flex" }}>
                <button type="button" onClick={() => toggle(h.id)} aria-pressed={on} style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 8, minHeight: 78, padding: h.propio ? "8px 26px 8px 8px" : 8, borderRadius: 18, background: on ? tono.claro : "#fff", cursor: "pointer", textAlign: "left", border: BORDE, color: P.tinta, fontSize: "0.93rem", lineHeight: 1.15, transition: "background .2s" }}>
                  <Circulo icon={h.icon} color={on ? P.papel : tono.claro} size={42} />
                  <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{h.texto}</span>
                </button>
                {h.propio && (
                  <button type="button" aria-label={`Borrar hábito: ${h.texto}`} onClick={() => borrar(h.id)} style={{ position: "absolute", bottom: 0, right: 0, width: 36, height: 36, border: "none", background: "none", padding: 0, display: "grid", placeItems: "center", cursor: "pointer" }}>
                    <svg width="11" height="11" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke={P.tinta} strokeWidth="4" /></svg>
                  </button>
                )}
                {on && <span aria-hidden="true" style={{ position: "absolute", top: -7, right: -6, width: 28, height: 28, borderRadius: "50%", background: P.fuerte, display: "grid", placeItems: "center", border: `2.2px solid ${P.linea}`, boxSizing: "border-box", pointerEvents: "none", animation: "raizPop .3s ease-out" }}><Palomita ancho={13} /></span>}
              </div>
            );
          })}
        </div>

        <div style={{ position: "sticky", bottom: 0, marginTop: "auto", padding: "14px 0 calc(env(safe-area-inset-bottom) + 20px)", background: P.papel }}>
          <BotonGrande onClick={() => onGuardar(sel, custom)} disabled={sel.length === 0}>{sel.length ? `Guardar rutina (${sel.length})` : "Elige al menos un hábito"}</BotonGrande>
        </div>
      </div>
      {nuevo && <NuevoHabito modo={modo} onAgregar={agregar} onClose={() => setNuevo(false)} />}
    </div>
  );
}

// ─── RUTINA DE HOY ────────────────────────────────────
// Una tarjeta de la rutina: hábito normal, hábito de semilla o reto de semilla
function Fila({ f, onTocar, gota }) {
  return (
    <button type="button" onClick={onTocar} disabled={f.fijo} aria-pressed={f.on} aria-label={f.lectura} style={{ position: "relative", width: "100%", minHeight: 68, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 10, padding: "8px 10px 8px 9px", borderRadius: 18, border: BORDE, background: f.on ? f.tono.claro : P.papel, color: P.tinta, textAlign: "left", cursor: f.fijo ? "default" : "pointer", boxShadow: "0 4px 0 rgba(94,54,34,.28)", transition: "background .25s" }}>
      {f.corazon
        ? <span aria-hidden="true" style={{ width: 46, height: 46, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.2px solid ${P.linea}`, background: f.on ? P.papel : f.tono.claro, display: "grid", placeItems: "center" }}><HeartIcon size={26} color={P.fuerte} /></span>
        : <Circulo icon={f.icon} color={f.on ? P.papel : f.tono.claro} />}
      <span style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>
        <span style={{ display: "block", fontSize: "1.04rem", lineHeight: 1.15 }}>{f.texto}</span>
        {f.detalle && <span style={{ ...chica("0.85rem", { color: P.tinta, lineHeight: 1.25, marginTop: 2 }), display: "block" }}>{f.detalle}</span>}
        {f.idea && <span style={{ ...chica("0.85rem", { color: P.fuerteTexto, lineHeight: 1.25, marginTop: 2 }), display: "block" }}>{f.idea}</span>}
        {f.semilla && <span style={{ ...chica("0.83rem", { color: P.fuerteTexto, lineHeight: 1.25, marginTop: 2 }), display: "block" }}>{f.semilla}</span>}
      </span>
      {f.notado && <span role="img" aria-label="Tu pareja lo notó" title="Tu pareja lo notó" style={{ display: "flex" }}><HeartIcon size={20} color={P.fuerte} /></span>}
      <span key={f.on ? "on" : "off"} aria-hidden="true" style={{ width: 36, height: 36, boxSizing: "border-box", borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", background: f.on ? P.fuerte : "#fff", border: BORDE, animation: f.on ? "raizPop .35s ease" : "none" }}>{f.on && <Palomita />}</span>
      {gota && <span key={gota} aria-hidden="true" style={{ position: "absolute", right: 14, top: -8, display: "flex", alignItems: "center", gap: 2, fontSize: "1.05rem", animation: "raizGota .9s ease forwards", pointerEvents: "none" }}>+<Gota /></span>}
    </button>
  );
}

// Hábito que vino de una semilla y ya cumplió sus días: cada quien decide qué hacer con él
function CheckinHabitoSemilla({ h, modo, onDecidir }) {
  const opcion = (id, label, primario) => (
    <button type="button" onClick={() => onDecidir(h, id)} style={{ width: "100%", minHeight: 48, borderRadius: 16, padding: "8px 14px", fontSize: "1.05rem", cursor: "pointer", border: BORDE, background: primario ? P.amarillo : "#fff", color: P.tinta }}>{label}</button>
  );
  return (
    <Tarjeta color="#FDE3EA" style={{ padding: "16px 14px", animation: "raizIn 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Circulo icon={h.icon} color="#fff" />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ ...chica("0.88rem", { color: P.fuerteTexto }), display: "block" }}>{etiquetaSemilla(h.semilla)}</span>
          <span style={{ ...letra("1.1rem"), display: "block" }}>{h.texto}</span>
        </span>
      </div>
      <div style={letra("1.12rem", { textAlign: "center", margin: "14px 0 12px" })}>Ya pasaron sus días de prueba. {modo === "yo" ? "¿Le sigues?" : "¿Lo siguen?"}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {opcion("seguir", modo === "yo" ? "Se queda en mi rutina" : "Se queda en nuestra rutina", true)}
        {opcion("soltar", "Ya cumplió su función")}
        {h.semilla?.id && !h.sinAcuerdo && opcion("acuerdo", "Volverlo acuerdo en Burbuja")}
      </div>
    </Tarjeta>
  );
}

function RutinaHoy({ modo, data, partnerData, partnerName, fecha, onToggle, onNotar, onEditar, retosSemilla = [], onRetoSemilla, renderCheckin, onDecidirSemilla }) {
  const [gotas, setGotas] = useState({}); // id → momento de la animación de la gota
  // Los hábitos de semilla vencidos no cuentan en el progreso: se muestran como pregunta
  const todos = rutinaRaices(modo, data);
  const porRevisar = todos.filter(h => habitoVencido(h, fecha));
  const rutina = todos.filter(h => !habitoVencido(h, fecha));
  const hechos = marcadosRaices(data, fecha);
  const notadosPorPareja = data?.notados?.[fecha] || [];
  const dias = diasCuidando(data, fecha);

  // Lo que mi pareja marcó hoy en su "Nosotros" (nunca su "Yo")
  const dePareja = modo === "nosotros"
    ? rutinaRaices("nosotros", partnerData).filter(h => marcadosRaices(partnerData, fecha).includes(h.id))
    : [];
  // Los "Lo noté" se guardan en el documento de quien hizo el hábito
  const notadosHoy = partnerData?.notados?.[fecha] || [];

  const conCheckin = retosSemilla.filter(r => r.vencido && renderCheckin);
  // Retos de las semillas: solo en el teléfono de quien los creó (datos privados)
  const filas = [
    ...retosSemilla.filter(r => !conCheckin.includes(r)).map(r => {
      const detalle = (r.detalles || []).filter(Boolean).join(" · ");
      const on = r.estado === "hecho";
      return { id: `r_${r.id}`, on, fijo: on, corazon: r.corazon, icon: "maceta", texto: r.texto, detalle, idea: r.idea,
        lectura: [r.titulo ? `${r.titulo}: ${r.texto}` : r.texto, detalle, r.idea].filter(Boolean).join(". "),
        tocar: () => onRetoSemilla?.(r.id, "hecho") };
    }),
    ...rutina.map(h => {
      const quedan = h.semilla && h.hasta ? diasRestantes(h, fecha) : null;
      const on = hechos.includes(h.id);
      return { id: h.id, h, on, icon: h.icon, texto: h.texto, detalle: h.detalle, notado: notadosPorPareja.includes(h.id),
        semilla: quedan === null ? null : `${etiquetaSemilla(h.semilla)} · ${quedan === 1 ? "queda 1 día" : `quedan ${quedan} días`}`,
        tocar: () => { if (!on) setGotas(g => ({ ...g, [h.id]: Date.now() })); onToggle(h); } };
    }),
  ].map((f, i) => ({ ...f, tono: tonoDe(f.h, i) }));
  const listos = filas.filter(f => f.on).length;

  return (
    <>
      <div style={{ textAlign: "center", padding: "14px 14px 0" }}>
        <div style={letra("1.12rem")}>{fechaBonita()}</div>
        <span style={{ ...letra("1rem"), display: "inline-block", background: P.amarillo, border: `2.2px solid ${P.linea}`, borderRadius: 14, padding: "5px 14px", marginTop: 7 }}>
          {filas.length > 0 && listos === filas.length ? mensajeRaices(listos, filas.length)
            : dias === 0 ? mensajeRaices(0, filas.length)
            : `${dias} ${dias === 1 ? "día" : "días"} ${modo === "yo" ? "cuidándote" : "cuidándonos"} este mes`}
        </span>
        <span role="status" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{listos} de {filas.length} hábitos de hoy</span>
      </div>
      <Escena flores={filas} modo={modo} />
      <Tierra raices={filas} abajo={(conCheckin.length > 0 || porRevisar.length > 0) && (
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12, marginTop: filas.length ? 20 : 0 }}>
          {conCheckin.map(r => <div key={r.id}>{renderCheckin(r)}</div>)}
          {porRevisar.map(h => <CheckinHabitoSemilla key={h.id} h={h} modo={modo} onDecidir={(x, d) => onDecidirSemilla?.(x, d)} />)}
        </div>
      )}>
        {filas.map(f => <Fila key={f.id} f={f} onTocar={f.tocar} gota={gotas[f.id]} />)}
      </Tierra>
      <Orilla color={MODO[modo].fondo} />
      <div style={{ background: MODO[modo].fondo, padding: "12px 14px 20px" }}>
        {modo === "nosotros" && (
          <div style={{ marginBottom: 18 }}>
            <h2 style={letra("1.25rem", { textAlign: "center", margin: "0 0 10px" })}>Hoy {partnerName} te dedicó</h2>
            {dePareja.length === 0 ? (
              <div style={chica("1rem", { textAlign: "center" })}>Cuando {partnerName} marque algo para ti, aparecerá aquí.</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {dePareja.map((h, i) => {
                  const yaNotado = notadosHoy.includes(h.id);
                  return (
                    <div key={h.id} style={{ boxSizing: "border-box", minHeight: 68, display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 18, border: BORDE, background: "#fff" }}>
                      <Circulo icon={h.icon} color={tonoDe(h, i + 5).claro} />
                      <span style={letra("1.02rem", { flex: 1, minWidth: 0, overflowWrap: "anywhere" })}>{h.recibes || h.texto}</span>
                      <button type="button" onClick={() => !yaNotado && onNotar(h)} disabled={yaNotado} aria-label={`${yaNotado ? "Notado" : "Lo noté"}: ${h.recibes || h.texto}`} style={{ flexShrink: 0, minHeight: 44, display: "flex", alignItems: "center", gap: 6, borderRadius: 14, padding: "4px 14px", fontSize: "1rem", border: "none", cursor: yaNotado ? "default" : "pointer", background: yaNotado ? "#FDE3EA" : P.fuerte, color: yaNotado ? P.fuerteTexto : "#fff", boxShadow: yaNotado ? "none" : `0 4px 0 ${P.fuerteSombra}` }}>{yaNotado && <HeartIcon size={17} color={P.fuerte} />}{yaNotado ? "Notado" : "Lo noté"}</button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
        <button type="button" onClick={onEditar} style={{ width: "100%", minHeight: 50, borderRadius: 18, border: BORDE, background: P.amarillo, color: P.tinta, fontSize: "1.12rem", cursor: "pointer" }}>Cambiar mi rutina</button>
      </div>
    </>
  );
}

// ─── PESTAÑA ──────────────────────────────────────────
// progreso: { yo: { total, hechos }, nosotros: { total, hechos } }
export default function Raices({ modo, onModo, progreso, data, partnerData, partnerName, bamboo, fecha, introVisto, onIntroVisto, onGuardarRutina, onToggle, onNotar, onToast, retosSemilla = [], onRetoSemilla, renderCheckin, onDecidirSemilla }) {
  // Con un reto de semilla pendiente, la rutina de hoy se muestra aunque aún no haya hábitos elegidos
  const tieneRutina = (data?.seleccion || []).length > 0 || retosSemilla.length > 0;
  const [creando, setCreando] = useState(false);
  const vista = introVisto ? modo : "nosotros"; // la bienvenida siempre sale con los dos pandas
  const m = MODO[vista];

  return (
    <div className="raices" style={{ position: "relative", minHeight: "100vh", boxSizing: "border-box", paddingBottom: 24, color: P.tinta, fontFamily: NUNITO, background: m.fondo }}>
      <style>{RAICES_CSS}</style>
      <div style={{ background: m.cielo, transition: "background .3s" }}>
        <div style={{ position: "relative", padding: "max(40px, calc(var(--margen-arriba, 0px) + 12px)) 14px 0", textAlign: "center" }}>
          <div style={{ position: "relative" }}>
            <h1 style={letra("1.95rem", { margin: 0 })}>Raíces</h1>
            <span aria-label={`Tienes ${bamboo} de bambú`} style={{ ...letra("0.98rem"), position: "absolute", right: 0, top: 2, display: "flex", alignItems: "center", gap: 4, background: "#fff", borderRadius: 20, padding: "5px 11px" }}>{bamboo} <img src="/jardin/obj/bamboo1.webp" alt="" style={{ height: 20 }} /></span>
          </div>
          {introVisto && <div style={chica("0.98rem", { marginTop: 3 })}>{!tieneRutina ? (modo === "yo" ? "Los hábitos que te cuidan a ti" : "Lo que haces tú por su relación") : modo === "yo" ? "Toca lo que ya hiciste hoy por ti" : "Toca lo que ya hiciste hoy por su relación"}</div>}
        </div>

        {!introVisto
          ? <Invitacion modo="nosotros" flores={EJEMPLO} titulo="Hábitos chiquitos que los hacen crecer" boton="Empezar" onClick={onIntroVisto}>Aquí eliges qué hacer cada día para cuidarte y cuidar su relación. Cada hábito que marcas pinta una raíz y abre una flor.</Invitacion>
          : (
            <>
              <div style={{ margin: "12px 14px 0", display: "flex", border: BORDE, borderRadius: 18, background: "#fff", overflow: "hidden" }}>
                {[{ id: "yo", label: "Yo" }, { id: "nosotros", label: "Nosotros" }].map((o, i) => {
                  const activo = modo === o.id, p = progreso[o.id];
                  return (
                    <button type="button" key={o.id} onClick={() => onModo(o.id)} aria-pressed={activo} style={{ flex: 1, minHeight: 50, border: "none", borderLeft: i ? BORDE : "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: "1.15rem", background: activo ? MODO[o.id].fuerte : "#fff", color: activo ? "#fff" : P.tinta }}>
                      {o.label}{p?.total > 0 && <span style={{ fontSize: "0.95rem" }}>{p.hechos}/{p.total}</span>}
                    </button>
                  );
                })}
              </div>
              {tieneRutina
                ? <RutinaHoy key={modo} modo={modo} data={data} partnerData={partnerData} partnerName={partnerName} fecha={fecha}
                    onToggle={onToggle} onNotar={onNotar} onEditar={() => setCreando(true)}
                    retosSemilla={retosSemilla} onRetoSemilla={onRetoSemilla} renderCheckin={renderCheckin} onDecidirSemilla={onDecidirSemilla} />
                : <Invitacion key={modo} modo={modo} flores={VACIA} titulo={modo === "yo" ? "Tu rutina" : "Tu rutina para cuidar la relación"} boton="Crear rutina" onClick={() => setCreando(true)}>
                    {modo === "yo" ? "Elige los hábitos que te cuidan a ti. Solo tú los ves." : "Son acciones que haces tú y les hacen bien a los dos."}
                  </Invitacion>}
            </>
          )}
      </div>

      {/* Elegir hábitos ocupa toda la pantalla, encima del menú */}
      {creando && (
        <div className="raiz-scroll" style={{ position: "fixed", inset: 0, zIndex: 5500, overflowY: "auto", background: m.cielo }}>
          <div style={{ maxWidth: 480, margin: "0 auto", minHeight: "100%", display: "flex", flexDirection: "column" }}>
            <CrearRutina modo={modo} data={data} onToast={onToast} onBack={() => setCreando(false)}
              onGuardar={(sel, custom) => { onGuardarRutina(sel, custom); setCreando(false); window.scrollTo(0, 0); }} />
          </div>
        </div>
      )}
    </div>
  );
}
