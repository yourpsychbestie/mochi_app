// Acuerdos y Negociación (rediseño "mochis rosas").
// Pantallas: lista de acuerdos · detalle · bandeja de negociación · hilo · momento de firma.
// Firman los dos: el mochi se junta cuando firma el segundo.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePantallaVisible } from "../usePantallaVisible";
import { MochiSVG } from "../components/MochiSVG";
import { BURBUJA_TONOS } from "../content/burbuja";
import { estadoAcuerdo, mitades, otroRol } from "./estado";
import { agruparPorCategoria, categoriaDe } from "./categorias";

const K = {
  bg: "#F3EDFA",
  card: "#FAF7FD",
  borde: "#E4DCEF",
  sombra: "#DCD3E8",
  ink: "#3B2A5C",
  ink2: "#7A6A96",
  oscuro: "#3F2D5A",
  inner: "#F1EAF8",
  verde: "#E3F0DC",
  lila: "#DCCBED",
  lilaSombra: "#C4B2DA",
  dash: "#A79CBB",
  rosa: "#F5C2D4",
  title: "'Baloo 2', 'Nunito', sans-serif",
  font: "'Nunito', system-ui, sans-serif",
};

const CSS = `
.mochi-acuerdos button { -webkit-tap-highlight-color: transparent; font-family: ${K.font}; cursor: pointer; }
.mochi-acuerdos button:disabled { cursor: default; }
.mochi-acuerdos .ma-press:active:not(:disabled) { transform: translateY(3px); box-shadow: none !important; }
.mochi-acuerdos textarea::placeholder { color: #A99BC2; }
@keyframes maIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes maPop { 0% { transform: scale(.6); opacity: 0; } 60% { transform: scale(1.08); opacity: 1; } 100% { transform: scale(1); } }
`;

const fmtDia = at => { const d = at ? new Date(at) : null; return d && !isNaN(d) ? d.toLocaleDateString("es", { day: "numeric", month: "short" }).replace(".", "") : ""; };
const fmtDiaHora = at => {
  const d = at ? new Date(at) : null;
  if (!d || isNaN(d)) return "";
  return `${fmtDia(at)}, ${d.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit", hour12: false })}`;
};

// ── Piezas ──
const cardStyle = { background: K.card, border: `2px solid ${K.borde}`, borderRadius: 28, boxShadow: `0 5px 0 ${K.sombra}`, padding: 16 };

function MiniMochi({ lleno, size = 30 }) {
  return (
    <svg aria-hidden="true" width={size} height={size * 100 / 122} viewBox="0 0 122 100" style={{ display: "block", overflow: "visible", flex: "none" }}>
      {lleno ? (
        <>
          <path d="M61 8 C33 8 8 36 8 76 C8 90 20 95 61 95 C102 95 114 90 114 76 C114 36 89 8 61 8 Z" fill={K.rosa} stroke={K.ink} strokeWidth={size < 26 ? 8 : 6} strokeLinejoin="round" />
          <ellipse cx="36" cy="30" rx="10" ry="6" fill="#fff" opacity=".55" transform="rotate(-25 36 30)" />
          <circle cx="46" cy="56" r="5.5" fill={K.ink} /><circle cx="76" cy="56" r="5.5" fill={K.ink} />
          <path d="M53 66 q8 8 16 0" stroke={K.ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="32" cy="68" rx="7" ry="4" fill="#F2A7B5" /><ellipse cx="90" cy="68" rx="7" ry="4" fill="#F2A7B5" />
        </>
      ) : (
        <path d="M61 8 C33 8 8 36 8 76 C8 90 20 95 61 95 C102 95 114 90 114 76 C114 36 89 8 61 8 Z" fill="#F7F3FC" stroke={K.dash} strokeWidth="5" strokeDasharray="11 9" />
      )}
    </svg>
  );
}

function Check({ color = K.ink }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke={color} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Pill({ children, bg = K.verde, style }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 18px", borderRadius: 999, background: bg, fontFamily: K.title, fontWeight: 800, fontSize: 15, color: K.ink, ...style }}>{children}</span>;
}

function Persona({ nombre, ok, falta = "aún no" }) {
  return ok
    ? <Pill>{nombre} <Check /></Pill>
    : <Pill bg="transparent" style={{ border: `2px dashed ${K.dash}`, color: K.ink2, padding: "6px 16px" }}>{nombre} · {falta}</Pill>;
}

function Boton({ children, onClick, tipo = "oscuro", disabled, style, ariaLabel }) {
  const t = {
    oscuro: { background: K.oscuro, color: "#fff", boxShadow: "0 5px 0 #C9C0D6" },
    lila: { background: K.lila, color: K.ink, boxShadow: `0 5px 0 ${K.lilaSombra}` },
    blanco: { background: K.card, color: K.ink, border: `2px solid ${K.borde}`, boxShadow: `0 5px 0 ${K.sombra}` },
  }[tipo];
  return (
    <button type="button" className="ma-press" onClick={disabled ? undefined : onClick} disabled={disabled} aria-label={ariaLabel}
      style={{ width: "100%", minHeight: 56, borderRadius: 999, border: "none", fontFamily: K.title, fontWeight: 800, fontSize: 18,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, opacity: disabled ? 0.45 : 1, transition: "transform 120ms, box-shadow 120ms", ...t, ...style }}>
      {children}
    </button>
  );
}

function Volver({ label, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-label={`Volver a ${label}`}
      style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 18px 0 14px", background: "#fff", border: "none",
        borderRadius: "0 24px 24px 0", boxShadow: `0 4px 0 ${K.sombra}`, color: K.ink, fontFamily: K.title, fontWeight: 800, fontSize: 15 }}>
      <span aria-hidden="true" style={{ fontFamily: K.font }}>←</span>{label}
    </button>
  );
}

function IconoCategoria({ sec, Icono, size = 52 }) {
  const tono = BURBUJA_TONOS[sec?.tono] || BURBUJA_TONOS.lila;
  return (
    <div aria-hidden="true" style={{ width: size, height: size, flex: "none", borderRadius: 16, background: tono.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {Icono ? <Icono name={sec?.ico || "pact"} size={size / 2} color={tono.fg} stroke={2.2} /> : null}
    </div>
  );
}

function AreaTexto({ value, onChange, placeholder, autoFocus }) {
  return (
    <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3} autoFocus={autoFocus}
      style={{ width: "100%", boxSizing: "border-box", resize: "none", borderRadius: 20, border: `2px solid ${K.borde}`, background: "#fff",
        padding: "14px 16px", fontFamily: K.font, fontSize: 17, fontWeight: 700, color: K.ink, lineHeight: 1.4, outline: "none" }} />
  );
}

// Pantalla completa encima de la barra de abajo
function Pantalla({ volver, onVolver, children, abajo }) {
  const visible = usePantallaVisible();
  return (
    <div className="mochi-acuerdos" style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 4000, background: K.bg, color: K.ink, fontFamily: K.font, display: "flex", justifyContent: "center" }}>
      <style>{CSS}</style>
      <div style={{ width: "100%", maxWidth: 480, display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Regresar queda fijo: no se va al deslizar ni al abrir el teclado */}
        <div style={{ flex: "none", padding: "calc(var(--margen-arriba, 0px) + 16px) 0 8px" }}>
          {volver && <Volver label={volver} onClick={onVolver} />}
        </div>
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", animation: "maIn 200ms ease-out" }}>
          {children}
        </div>
        {abajo && <div style={{ padding: "12px 20px calc(env(safe-area-inset-bottom, 0px) + 20px)", display: "flex", flexDirection: "column", gap: 14 }}>{abajo}</div>}
      </div>
    </div>
  );
}

const Etiqueta = ({ children }) => (
  <div style={{ display: "flex", justifyContent: "center", marginTop: 4 }}><Pill style={{ padding: "8px 26px" }}>{children}</Pill></div>
);
const Pregunta = ({ children }) => (
  <h1 style={{ fontFamily: K.title, fontWeight: 800, fontSize: 30, lineHeight: 1.15, textAlign: "center", margin: "16px 28px 0" }}>{children}</h1>
);

function Personas({ m, nombres }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", margin: "0 20px" }}>
      <Persona nombre={nombres.owner} ok={m.owner} />
      <Persona nombre={nombres.partner} ok={m.partner} />
    </div>
  );
}

function TarjetaTexto({ etiqueta, texto, children }) {
  return (
    <div style={{ ...cardStyle, margin: "22px 20px 0", padding: "18px 18px" }}>
      {etiqueta && <div style={{ fontSize: 15, fontWeight: 800, color: K.ink2 }}>{etiqueta}</div>}
      {texto && <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.3, marginTop: 2 }}>{texto}</div>}
      {children}
    </div>
  );
}

function Nota({ children }) {
  return <div style={{ textAlign: "center", fontSize: 15, fontWeight: 700, color: K.ink2, margin: "16px 28px 0", lineHeight: 1.45 }}>{children}</div>;
}

function TipCirculos({ Icono }) {
  return (
    <div style={{ ...cardStyle, margin: "18px 20px 0", display: "flex", gap: 14, alignItems: "center" }}>
      <div aria-hidden="true" style={{ width: 52, height: 52, flex: "none", borderRadius: 16, background: BURBUJA_TONOS.azul.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {Icono && <Icono name="chat" size={26} color={BURBUJA_TONOS.azul.fg} stroke={2.2} />}
      </div>
      <div>
        <div style={{ fontFamily: K.title, fontWeight: 800, fontSize: 17, lineHeight: 1.25 }}>Antes de responder: tus dos círculos</div>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: K.ink2, lineHeight: 1.45, marginTop: 4 }}>Adentro, lo que necesitas sí o sí. Afuera, donde puedes ser flexible. · Dr. y Dra. Gottman</div>
      </div>
    </div>
  );
}

// ── HILO: responder, contraoferta, en persona, firmar ──
function Hilo({ ref_, entry, rol, nombres, Icono, volver, onVolver, acciones }) {
  const { item, sec } = ref_;
  const otro = otroRol(rol);
  const est = estadoAcuerdo(entry, rol);
  const m = mitades(entry, est, rol);
  const [modo, setModo] = useState(null); // null | "escribir" | "contra" | "acordado"
  const [draft, setDraft] = useState("");
  const abrir = (md, inicial = "") => { setModo(md); setDraft(inicial); };

  const mochi = (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 26 }}>
      <MochiSVG left={m.owner} right={m.partner} separado={est.tipo !== "firmado"} color="rosa" size={150} weight={7} />
    </div>
  );

  const enviar = async (fn) => { const t = draft.trim(); if (!t) return; await fn(t); setModo(null); setDraft(""); };

  let cuerpo = null, abajo = null;

  if (modo) {
    const conf = {
      escribir: { label: "Tu parte", ph: item.phA || "Escribe aquí…", btn: "Guardar mi parte", fn: t => acciones.guardarMia(item.id, t) },
      contra: { label: "Tu contraoferta", ph: "Escribe tu versión del acuerdo…", btn: "Enviar contraoferta",
        fn: t => (est.modo === "respuesta" ? acciones.guardarMia(item.id, t) : acciones.proponer(item.id, t, "counter")) },
      acordado: { label: "Lo que acordaron", ph: "Escribe lo que acordaron en persona…", btn: "Listo, a firmar", fn: t => acciones.aceptar(item.id, t) },
    }[modo];
    cuerpo = (
      <div style={{ margin: "22px 20px 0" }}>
        {est.texto && modo === "contra" && <div style={{ fontSize: 14, fontWeight: 700, color: K.ink2, marginBottom: 10 }}>Propuesta de {nombres[otro]}: “{est.texto}”</div>}
        <div style={{ fontSize: 15, fontWeight: 800, color: K.ink2, marginBottom: 8 }}>{conf.label}</div>
        <AreaTexto value={draft} onChange={setDraft} placeholder={conf.ph} autoFocus />
      </div>
    );
    abajo = <>
      <Boton onClick={() => enviar(conf.fn)} disabled={!draft.trim()}>{conf.btn}</Boton>
      <Boton tipo="blanco" onClick={() => setModo(null)}>Cancelar</Boton>
    </>;
  } else if (est.tipo === "vacio") {
    cuerpo = <Nota>Escribe tu parte. {nombres[otro]} verá tu respuesta como propuesta.</Nota>;
    abajo = <Boton onClick={() => abrir("escribir")}>Escribir mi parte <span aria-hidden="true">→</span></Boton>;
  } else if (est.tipo === "responder") {
    cuerpo = <>
      <TarjetaTexto etiqueta={`Propuesta de ${nombres[otro]}`} texto={est.texto}>
        {est.mio && <div style={{ fontSize: 14, fontWeight: 700, color: K.ink2, marginTop: 10 }}>Tú habías escrito: “{est.mio}”</div>}
      </TarjetaTexto>
      <TipCirculos Icono={Icono} />
    </>;
    abajo = <>
      <Boton onClick={() => acciones.aceptar(item.id, est.texto)}>Aceptar <Check color="#fff" /></Boton>
      <div style={{ display: "flex", gap: 14 }}>
        <Boton tipo="lila" onClick={() => abrir("contra", est.texto)} style={{ fontSize: 17 }}>Contraoferta</Boton>
        <Boton tipo="blanco" onClick={() => acciones.enPersona(item.id)} style={{ fontSize: 17 }}>En persona</Boton>
      </div>
    </>;
  } else if (est.tipo === "esperando") {
    cuerpo = <>
      <TarjetaTexto etiqueta={est.modo === "propuesta" ? "Tu propuesta" : "Tu parte"} texto={est.texto} />
      <Nota>Esperando a {nombres[otro]}. Puede aceptar, hacer una contraoferta o pedir hablarlo en persona.</Nota>
    </>;
    abajo = <Boton tipo="blanco" onClick={() => abrir(est.modo === "propuesta" ? "contra" : "escribir", est.texto)}>Cambiar lo que escribí</Boton>;
  } else if (est.tipo === "en_persona") {
    cuerpo = <>
      <TarjetaTexto etiqueta="Lo van a hablar en persona" texto="">
        <div style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.45, marginTop: 6 }}>Cuando lo platiquen, cualquiera de los dos escribe lo que acordaron y lo firman juntos.</div>
      </TarjetaTexto>
      <TipCirculos Icono={Icono} />
    </>;
    abajo = <Boton onClick={() => abrir("acordado")}>Escribir lo que acordamos <span aria-hidden="true">→</span></Boton>;
  } else if (est.tipo === "listo_firmar") {
    cuerpo = <>
      <TarjetaTexto etiqueta="Acuerdo final" texto={est.texto} />
      <Nota>Los dos están de acuerdo. El mochi se junta cuando firmen los dos.</Nota>
    </>;
    abajo = <>
      <Boton tipo="lila" onClick={() => acciones.firmar(item.id, est.texto)}>Firmar</Boton>
      <Boton tipo="blanco" onClick={() => abrir("contra", est.texto)}>Quiero cambiar algo</Boton>
    </>;
  } else if (est.tipo === "esperando_firma") {
    cuerpo = <>
      <TarjetaTexto etiqueta="Acuerdo final" texto={est.texto} />
      <Nota>Ya firmaste. Falta la firma de {nombres[otro]} para que el mochi se junte.</Nota>
    </>;
  }

  const personas = est.tipo === "esperando_firma" || est.tipo === "listo_firmar"
    ? (
      <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", margin: "0 20px" }}>
        {["owner", "partner"].map(r => (
          <Persona key={r} nombre={nombres[r]} ok={est.tipo === "listo_firmar" ? true : !!entry?.firmas?.[r]} falta="falta firmar" />
        ))}
      </div>
    )
    : <Personas m={m} nombres={nombres} />;

  return (
    <Pantalla volver={volver} onVolver={onVolver} abajo={abajo}>
      <Etiqueta>{sec.title}</Etiqueta>
      <Pregunta>{item.q}</Pregunta>
      {mochi}
      <div style={{ marginTop: 22 }}>{personas}</div>
      {cuerpo}
      <div style={{ height: 24 }} />
    </Pantalla>
  );
}

// ── DETALLE de un acuerdo firmado ──
function Detalle({ ref_, entry, nombres, volver, onVolver, acciones, onRenegociado }) {
  const { item, sec } = ref_;
  const texto = entry.approvedText || entry.proposalText || "";
  const [reneg, setReneg] = useState(false);
  const [draft, setDraft] = useState(texto);
  const revisado = entry.revisadoEn ? ` · Revisado el ${fmtDia(entry.revisadoEn)}` : "";

  const abajo = reneg ? <>
    <Boton onClick={async () => { const t = draft.trim(); if (!t) return; await acciones.proponer(item.id, t, "renegotiate"); onRenegociado(); }} disabled={!draft.trim()}>Enviar cambios</Boton>
    <Boton tipo="blanco" onClick={() => setReneg(false)}>Cancelar</Boton>
  </> : <>
    <div style={{ textAlign: "center", fontFamily: K.title, fontWeight: 800, fontSize: 19 }}>¿Sigue funcionando para los dos?</div>
    <Boton onClick={async () => { await acciones.revisar(item.id); onVolver(); }}>Sí, sigue igual</Boton>
    <Boton tipo="lila" onClick={() => { setDraft(texto); setReneg(true); }}>Renegociar <span aria-hidden="true">↺</span></Boton>
  </>;

  return (
    <Pantalla volver={volver} onVolver={onVolver} abajo={abajo}>
      <Etiqueta>{sec.title}</Etiqueta>
      <Pregunta>{item.q}</Pregunta>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 26 }}>
        <MochiSVG color="rosa" size={170} weight={7} />
      </div>
      <div style={{ marginTop: 22 }}><Personas m={{ owner: true, partner: true }} nombres={nombres} /></div>
      {entry.approvedAt && <Nota>Firmado el {fmtDiaHora(entry.approvedAt)} · +10 bambú{revisado}</Nota>}
      {reneg ? (
        <div style={{ margin: "22px 20px 0" }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: K.ink2, marginBottom: 8 }}>Nueva versión del acuerdo</div>
          <AreaTexto value={draft} onChange={setDraft} placeholder="Escribe la nueva versión del acuerdo…" autoFocus />
          <div style={{ fontSize: 14, fontWeight: 700, color: K.ink2, marginTop: 8 }}>El acuerdo vuelve a Negociación y {nombres.partnerDeMi} tendrá que aceptarlo. Luego lo firman los dos.</div>
        </div>
      ) : (
        <div style={{ ...cardStyle, margin: "22px 20px 0", display: "flex", gap: 16, alignItems: "center" }}>
          <div aria-hidden="true" style={{ width: 60, height: 60, flex: "none", borderRadius: "50%", background: K.verde, display: "flex", alignItems: "center", justifyContent: "center" }}><Check /></div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: K.ink2 }}>Acuerdo final</div>
            <div style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.3 }}>{texto}</div>
          </div>
        </div>
      )}
      <div style={{ height: 24 }} />
    </Pantalla>
  );
}

// ── MOMENTO DE FIRMA ──
function Firma({ ref_, entry, nombres, firmados, total, onListo }) {
  const [junto, setJunto] = useState(false);
  React.useEffect(() => { const t = setTimeout(() => setJunto(true), 450); return () => clearTimeout(t); }, []);
  return (
    <Pantalla abajo={<Boton onClick={onListo}>Ver en Acuerdos <span aria-hidden="true">→</span></Boton>}>
      <div style={{ marginTop: 28 }}><Etiqueta>{ref_.sec.title}</Etiqueta></div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
        <MochiSVG color="rosa" size={200} weight={7} separado={!junto} />
      </div>
      <h1 style={{ fontFamily: K.title, fontWeight: 800, fontSize: 38, textAlign: "center", margin: "28px 20px 0", animation: junto ? "maPop 420ms ease-out both" : "none", opacity: junto ? 1 : 0 }}>¡Acuerdo firmado!</h1>
      <div style={{ textAlign: "center", fontSize: 17, fontWeight: 600, color: K.ink2, marginTop: 4 }}>Las dos mitades se juntaron</div>
      <div style={{ marginTop: 18 }}><Personas m={{ owner: true, partner: true }} nombres={nombres} /></div>
      <TarjetaTexto etiqueta="Acuerdo final" texto={entry.approvedText || entry.textoFirmar || ""}>
        <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
          <Pill style={{ fontSize: 14 }}>+10 bambú</Pill>
          <Pill style={{ fontSize: 14 }}>{firmados} de {total} mochis</Pill>
        </div>
      </TarjetaTexto>
      <div style={{ height: 24 }} />
    </Pantalla>
  );
}

// ── Tarjeta de la bandeja ──
function TarjetaNegociacion({ r, entry, est, rol, nombres, onAbrir, onFirmar }) {
  const m = mitades(entry, est, rol);
  const boton = {
    responder: <Boton onClick={onAbrir} style={{ minHeight: 52 }}>Responder <span aria-hidden="true">→</span></Boton>,
    vacio: <Boton onClick={onAbrir} style={{ minHeight: 52 }}>Responder <span aria-hidden="true">→</span></Boton>,
    en_persona: <Boton onClick={onAbrir} style={{ minHeight: 52, fontSize: 17 }}>Escribir lo que acordamos <span aria-hidden="true">→</span></Boton>,
    listo_firmar: <Boton tipo="lila" onClick={onFirmar} style={{ minHeight: 52 }}>Firmar</Boton>,
  }[est.tipo];
  const firmaFase = est.tipo === "esperando_firma" || est.tipo === "listo_firmar";
  return (
    <div style={{ ...cardStyle, margin: "0 20px 18px" }}>
      <button type="button" onClick={onAbrir} aria-label={`Abrir: ${r.item.q}`}
        style={{ display: "flex", gap: 14, alignItems: "center", width: "100%", background: "none", border: "none", padding: 0, textAlign: "left", color: K.ink }}>
        <div style={{ flex: "none", width: 72 }}>
          <MochiSVG left={m.owner} right={m.partner} separado color="rosa" size={72} weight={11} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: K.ink2 }}>{categoriaDe(r).title}</div>
          <div style={{ fontFamily: K.title, fontWeight: 800, fontSize: 19, lineHeight: 1.2 }}>{r.item.q}</div>
        </div>
      </button>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "14px 0 0" }}>
        {["owner", "partner"].map(x => (
          <Persona key={x} nombre={nombres[x]} ok={firmaFase ? (est.tipo === "listo_firmar" || !!entry?.firmas?.[x]) : m[x]} falta={firmaFase ? "falta firmar" : "aún no"} />
        ))}
      </div>
      {boton && <div style={{ marginTop: 16 }}>{boton}</div>}
    </div>
  );
}

const Subtitulo = ({ children }) => (
  <h2 style={{ fontFamily: K.title, fontWeight: 800, fontSize: 21, margin: "24px 24px 12px" }}>{children}</h2>
);

// ── Categoría que se abre y se cierra ──
function Categoria({ cat, abierta, onAlternar, onAbrirAcuerdo, Icono }) {
  const n = cat.firmados.length;
  const panel = `ma-cat-${cat.id}`;
  // Al abrir una se cierra la anterior: si estaba arriba, la que tocaron podría salirse de la pantalla
  const botonRef = useRef(null);
  const antes = useRef(abierta);
  useEffect(() => {
    if (abierta && !antes.current) botonRef.current?.scrollIntoView({ block: "nearest" });
    antes.current = abierta;
  }, [abierta]);
  return (
    <section style={{ ...cardStyle, margin: "0 20px 16px" }}>
      <h2 style={{ margin: 0 }}>
        <button ref={botonRef} type="button" onClick={onAlternar} aria-expanded={abierta} aria-controls={panel}
          style={{ scrollMarginTop: "calc(var(--margen-arriba, 0px) + 28px)", display: "block", width: "100%", padding: 0, background: "none", border: "none", textAlign: "left", color: K.ink }}>
          <span style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <IconoCategoria sec={cat} Icono={Icono} />
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: "block", fontFamily: K.title, fontWeight: 800, fontSize: 20, lineHeight: 1.15 }}>{cat.title}</span>
              <span style={{ display: "block", fontSize: 14.5, color: K.ink2, fontWeight: 700 }}>{n ? `${n} de ${cat.total} firmados` : "Aún sin firmar"}</span>
            </span>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none", transform: abierta ? "rotate(180deg)" : "none", transition: "transform 160ms" }}>
              <path d="M5 9l7 7 7-7" fill="none" stroke={K.ink2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span aria-hidden="true" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {Array.from({ length: cat.total }, (_, i) => <MiniMochi key={i} lleno={i < n} size={25} />)}
          </span>
        </button>
      </h2>
      <div id={panel} hidden={!abierta}>
        {!n && (
          <div style={{ marginTop: 14, fontSize: 15, fontWeight: 700, color: K.ink2, lineHeight: 1.4 }}>
            Estas preguntas van apareciendo en su Camino. Cuando firmen una, la verán aquí.
          </div>
        )}
        {cat.firmados.map(({ r, entry, est }) => (
          <button key={r.item.id} type="button" onClick={() => onAbrirAcuerdo(r.item.id)}
            style={{ display: "block", width: "100%", marginTop: 12, padding: "13px 16px", background: K.inner, border: "none", borderRadius: 22, textAlign: "left", color: K.ink }}>
            <span style={{ display: "block", fontSize: 14, fontWeight: 700, color: K.ink2, lineHeight: 1.3 }}>{r.item.q}</span>
            <span style={{ display: "block", fontSize: 17, fontWeight: 800, lineHeight: 1.3, margin: "3px 0 6px", overflowWrap: "anywhere" }}>{est.texto}</span>
            <span style={{ display: "block", fontSize: 13, fontWeight: 700, color: K.ink2 }}>Firmado{entry.approvedAt ? ` · ${fmtDia(entry.approvedAt)}` : ""}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

// ── PRINCIPAL ──
export default function Acuerdos({ burbuja, rol, nombres: nombresAB, secciones, Icono, step, onStepClose, onBack, acciones, extraArriba }) {
  const otro = otroRol(rol);
  const nombres = { ...nombresAB, partnerDeMi: nombresAB[otro] };
  const [tab, setTab] = useState("acuerdos");
  const [abierto, setAbierto] = useState(null); // { id, vista: "hilo" | "detalle" | "firma" }
  const [catAbierta, setCatAbierta] = useState(null); // una a la vez

  const refs = useMemo(() => {
    const map = {};
    secciones.forEach(sec => sec.items.forEach(item => { map[item.id] = { item, sec }; }));
    return map;
  }, [secciones]);

  const lista = useMemo(() => Object.values(refs).map(r => {
    const entry = burbuja[r.item.id] || {};
    return { r, entry, est: estadoAcuerdo(entry, rol) };
  }), [refs, burbuja, rol]);

  const categorias = useMemo(() => agruparPorCategoria(lista), [lista]);
  const numFirmados = categorias.reduce((n, c) => n + c.firmados.length, 0);
  const total = categorias.reduce((n, c) => n + c.total, 0);
  const esSemilla = x => x.r.sec.id === "semillas";
  const grupos = {
    responder: lista.filter(x => x.est.tipo === "responder" || x.est.tipo === "en_persona" || (x.est.tipo === "vacio" && esSemilla(x))),
    firmar: lista.filter(x => x.est.tipo === "listo_firmar"),
    esperando: lista.filter(x => x.est.tipo === "esperando" || x.est.tipo === "esperando_firma"),
  };
  const pendientesMios = grupos.responder.length + grupos.firmar.length;

  // Si los dos firmaron a la vez, lo cierra el teléfono de quien creó la pareja (para no sumar bambú dos veces)
  const porCerrar = lista.filter(x => x.est.falta_cerrar).map(x => x.r.item.id).join(",");
  useEffect(() => {
    if (rol !== "owner" || !porCerrar || !acciones.cerrarFirmado) return;
    porCerrar.split(",").forEach(id => acciones.cerrarFirmado(id));
  }, [porCerrar, rol]); // eslint-disable-line react-hooks/exhaustive-deps

  const firmar = async (id, texto) => {
    const res = await acciones.firmar(id, texto);
    if (res?.cerrado) setAbierto({ id, vista: "firma" });
  };
  const acc = { ...acciones, firmar };

  // Desde el Camino se abre directo la pregunta
  const desdeCamino = !!step;
  const actual = abierto || (step ? { id: step.item.id, vista: estadoAcuerdo(burbuja[step.item.id], rol).tipo === "firmado" ? "detalle" : "hilo" } : null);
  const cerrar = () => (desdeCamino ? onStepClose() : setAbierto(null));
  const volverLabel = desdeCamino ? "Camino" : tab === "acuerdos" ? "Acuerdos" : "Negociación";

  if (actual) {
    const ref_ = refs[actual.id] || (step && step.item.id === actual.id ? step : null);
    if (ref_) {
      const entry = burbuja[actual.id] || {};
      if (actual.vista === "firma") {
        return <Firma ref_={ref_} entry={entry} nombres={nombres} firmados={numFirmados} total={total}
          onListo={() => { if (desdeCamino) onStepClose(); else { setTab("acuerdos"); setCatAbierta(categoriaDe(ref_).id); setAbierto(null); } }} />;
      }
      if (actual.vista === "detalle" || estadoAcuerdo(entry, rol).tipo === "firmado") {
        return <Detalle key={actual.id} ref_={ref_} entry={entry} nombres={nombres} volver={volverLabel} onVolver={cerrar} acciones={acc}
          onRenegociado={() => { if (desdeCamino) onStepClose(); else { setTab("negociacion"); setAbierto(null); } }} />;
      }
      return <Hilo key={actual.id} ref_={ref_} entry={entry} rol={rol} nombres={nombres} Icono={Icono} volver={volverLabel} onVolver={cerrar} acciones={acc} />;
    }
  }

  const TabBtn = ({ id, children }) => {
    const on = tab === id;
    return (
      <button type="button" onClick={() => setTab(id)} aria-pressed={on} className="ma-press"
        style={{ flex: 1, minHeight: 52, borderRadius: 22, position: "relative", fontFamily: K.title, fontWeight: 800, fontSize: 17,
          background: on ? K.oscuro : K.card, color: on ? "#fff" : K.ink, border: on ? "2px solid transparent" : `2px solid ${K.borde}`,
          boxShadow: on ? "0 4px 0 #C9C0D6" : `0 4px 0 ${K.sombra}` }}>
        {children}
        {id === "negociacion" && pendientesMios > 0 && (
          <span aria-label={`${pendientesMios} pendientes`} style={{ position: "absolute", top: -7, right: -4, minWidth: 22, height: 22, padding: "0 6px", boxSizing: "border-box", borderRadius: 11, background: "#E8708F", color: "#fff", fontFamily: K.font, fontSize: 12, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{pendientesMios}</span>
        )}
      </button>
    );
  };

  return (
    <div className="mochi-acuerdos" style={{ background: K.bg, color: K.ink, fontFamily: K.font, minHeight: "100vh", paddingBottom: 110, paddingTop: "calc(var(--margen-arriba, 0px) + 16px)" }}>
      <style>{CSS}</style>
      {onBack && <Volver label="Nosotros" onClick={onBack} />}
      <div style={{ textAlign: "center", marginTop: 8, padding: "0 16px" }}>
        <h1 style={{ fontFamily: K.title, fontWeight: 800, fontSize: 40, lineHeight: 1.1, margin: 0 }}>Acuerdos</h1>
        {tab === "acuerdos"
          ? <Pill style={{ padding: "5px 16px", marginTop: 8 }}>{numFirmados} de {total} firmados</Pill>
          : <div style={{ fontSize: 15, color: K.ink2, fontWeight: 600, marginTop: 4 }}>Acá negocian hasta llegar a un acuerdo.</div>}
      </div>

      <div style={{ display: "flex", gap: 12, margin: "20px 20px 0" }}>
        <TabBtn id="acuerdos">Acuerdos</TabBtn>
        <TabBtn id="negociacion">Negociación</TabBtn>
      </div>

      {extraArriba}

      {tab === "acuerdos" && (
        <div style={{ marginTop: 20 }}>
          {categorias.map(cat => (
            <Categoria key={cat.id} cat={cat} Icono={Icono} abierta={catAbierta === cat.id}
              onAlternar={() => setCatAbierta(v => (v === cat.id ? null : cat.id))}
              onAbrirAcuerdo={id => setAbierto({ id, vista: "detalle" })} />
          ))}
        </div>
      )}

      {tab === "negociacion" && (
        <div>
          {!grupos.responder.length && !grupos.firmar.length && !grupos.esperando.length && (
            <div style={{ ...cardStyle, margin: "20px 20px 0", textAlign: "center", fontSize: 16, fontWeight: 700, color: K.ink2, lineHeight: 1.5 }}>
              Aún no hay nada que negociar. Cuando respondan una pregunta de acuerdo en su Camino, aparecerá aquí.
            </div>
          )}
          {[["responder", "Te toca responder"], ["firmar", "Listos para firmar"], ["esperando", `Esperando a ${nombres[otro]}`]].map(([g, titulo]) =>
            grupos[g].length ? (
              <div key={g}>
                <Subtitulo>{titulo}</Subtitulo>
                {grupos[g].map(({ r, entry, est }) => (
                  <TarjetaNegociacion key={r.item.id} r={r} entry={entry} est={est} rol={rol} nombres={nombres}
                    onAbrir={() => setAbierto({ id: r.item.id, vista: "hilo" })}
                    onFirmar={() => firmar(r.item.id, est.texto)} />
                ))}
              </div>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
