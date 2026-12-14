// "Solo para ti" 🔒 — tests privados: autocompasión y el check-in mensual "¿Cómo estamos?" (CSI-4).
// Nada de esto se comparte con la pareja: vive en progress/{uid} + localStorage (ver bkApp).
import React, { useState } from "react";
import { disponible, SCS_SF, ESCALA_FRECUENCIA, AUTOCOMPASION_NIVELES, CSI_4, CSI_MAX, CSI_CORTE } from "./content/tests";
import Investigacion, { resumenConsentimiento } from "./Investigacion";
import { calcularAutocompasion, calcularCSI, completo, agregarCheckinCSI, tocaCheckinCSI } from "./logic/tests";
import { INVESTIGACION_ACTIVA } from "./logic/investigacion";

export const TESTS_PRIVADOS_VACIO = { autocompasion: {}, csi: [], investigacion: null };

const ink = "#3f2f63";
const soft = "#5f4d7f";
const lila = "#6f56b8";
const titulo = { fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: ink };
const card = { background: "#fff", borderRadius: 16, padding: 16, border: "1.5px solid rgba(63,47,99,0.14)", marginBottom: 12 };
const btn = { border: "none", background: lila, color: "#f8f3ff", borderRadius: 12, padding: "12px 14px", fontSize: "0.85rem", fontWeight: 800, cursor: "pointer", minHeight: 44 };
const btnSuave = { ...btn, background: "#efe6ff", color: "#4b3b75" };

const hoyISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

// Una pregunta por pantalla. Al responder la última, llama onTerminar(respuestas).
function PreguntaPorPregunta({ items, escala, inicial = {}, onTerminar, onCancelar }) {
  const [resp, setResp] = useState(inicial);
  const [i, setI] = useState(0);
  const q = items[i];
  const opciones = q.options || escala;
  const elegir = (id) => {
    const next = { ...resp, [i]: id };
    setResp(next);
    if (i < items.length - 1) setI(i + 1);
    else onTerminar(next);
  };
  return (
    <div style={card}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <button onClick={() => (i ? setI(i - 1) : onCancelar())} style={{ ...btnSuave, padding: "6px 12px", minHeight: 36 }}>← {i ? "Atrás" : "Salir"}</button>
        <span style={{ fontSize: "0.75rem", fontWeight: 800, color: lila }}>{i + 1} / {items.length}</span>
      </div>
      <div style={{ height: 6, borderRadius: 4, background: "#efe6ff", marginBottom: 16 }}>
        <div style={{ height: 6, borderRadius: 4, background: lila, width: `${(i / items.length) * 100}%`, transition: "width .2s" }} />
      </div>
      <div style={{ ...titulo, fontSize: "1.05rem", lineHeight: 1.35, marginBottom: 16, minHeight: 56 }}>{q.text}</div>
      <div style={{ display: "grid", gap: 8 }}>
        {opciones.map((o) => (
          <button key={o.id} onClick={() => elegir(o.id)}
            style={{ ...btnSuave, textAlign: "left", border: resp[i] === o.id ? `2px solid ${lila}` : "2px solid transparent" }}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Autocompasion({ respuestas, onGuardar, onDonar }) {
  const [haciendo, setHaciendo] = useState(false);
  const listo = completo(SCS_SF, respuestas);
  if (haciendo) {
    return (
      <PreguntaPorPregunta items={SCS_SF} escala={ESCALA_FRECUENCIA} inicial={respuestas}
        onCancelar={() => setHaciendo(false)}
        onTerminar={(r) => { onGuardar(r); onDonar?.("autocompasion", r); setHaciendo(false); }} />
    );
  }
  const res = listo ? calcularAutocompasion(respuestas) : null;
  const nivel = res && AUTOCOMPASION_NIVELES[res.nivel];
  return (
    <div style={card}>
      <div style={{ ...titulo, fontSize: "1.05rem" }}>🫶 ¿Cómo te tratas?</div>
      <div style={{ fontSize: "0.8rem", color: soft, margin: "4px 0 12px", lineHeight: 1.5 }}>
        12 preguntas sobre cómo te hablas cuando algo sale mal.
      </div>
      {nivel ? (
        <>
          <div style={{ background: "#f8f6ff", borderRadius: 12, padding: 12, marginBottom: 10 }}>
            <div style={{ ...titulo, fontSize: "1rem" }}>{nivel.emoji} {nivel.label}</div>
            <div style={{ fontSize: "0.82rem", color: ink, lineHeight: 1.5, marginTop: 4 }}>{nivel.desc}</div>
            <div style={{ fontSize: "0.82rem", color: ink, lineHeight: 1.5, marginTop: 8 }}>💡 {nivel.tip}</div>
          </div>
          <button onClick={() => setHaciendo(true)} style={{ ...btnSuave, width: "100%" }}>Volver a hacerlo</button>
        </>
      ) : (
        <button onClick={() => setHaciendo(true)} style={{ ...btn, width: "100%" }}>Empezar</button>
      )}
      <div style={{ fontSize: "0.68rem", color: soft, marginTop: 10, lineHeight: 1.5 }}>
        Escala de Autocompasión, forma corta (Raes, Pommier, Neff y Van Gucht, 2011).
      </div>
    </div>
  );
}

function ComoEstamos({ historial, onGuardar, onDonar }) {
  const [haciendo, setHaciendo] = useState(false);
  const hoy = hoyISO();
  const toca = tocaCheckinCSI(historial, hoy);
  if (haciendo) {
    return (
      <PreguntaPorPregunta items={CSI_4}
        onCancelar={() => setHaciendo(false)}
        onTerminar={(r) => { onGuardar(agregarCheckinCSI(historial, calcularCSI(r).total, hoy)); onDonar?.("csi", r); setHaciendo(false); }} />
    );
  }
  const ultimos = (historial || []).slice(-6);
  const ultimo = ultimos[ultimos.length - 1];
  const anterior = ultimos[ultimos.length - 2];
  let mensaje = null;
  if (ultimo) {
    if (ultimo.total < CSI_CORTE) mensaje = "Este mes se siente pesado. Hablarlo con tu pareja puede ayudar. Si se repite varios meses, una terapia de pareja puede acompañarlos.";
    else if (anterior && ultimo.total < anterior.total - 2) mensaje = "Este mes bajó un poco. ¿Hay algo que te gustaría pedirle a tu pareja?";
    else if (anterior && ultimo.total > anterior.total + 2) mensaje = "Este mes se siente mejor que el anterior 💗";
    else mensaje = "Gracias por tomarte un momento para notar cómo están.";
  }
  return (
    <div style={card}>
      <div style={{ ...titulo, fontSize: "1.05rem" }}>🌡️ ¿Cómo estamos?</div>
      <div style={{ fontSize: "0.8rem", color: soft, margin: "4px 0 12px", lineHeight: 1.5 }}>
        4 preguntas, una vez al mes. Así ves cómo va su relación con el tiempo.
      </div>
      {ultimos.length > 0 && (
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 90, padding: "0 4px", marginBottom: 8 }}>
          {ultimos.map((h) => (
            <div key={h.fecha} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ width: "100%", maxWidth: 34, height: Math.max(6, (h.total / CSI_MAX) * 70), borderRadius: 8, background: lila, opacity: h === ultimo ? 1 : 0.45 }} />
              <span style={{ fontSize: "0.66rem", fontWeight: 800, color: soft }}>{MESES[Number(h.fecha.slice(5, 7)) - 1]}</span>
            </div>
          ))}
        </div>
      )}
      {mensaje && <div style={{ background: "#f8f6ff", borderRadius: 12, padding: 12, fontSize: "0.82rem", color: ink, lineHeight: 1.5, marginBottom: 10 }}>{mensaje}</div>}
      {toca
        ? <button onClick={() => setHaciendo(true)} style={{ ...btn, width: "100%" }}>Hacer el de este mes</button>
        : <div style={{ fontSize: "0.78rem", color: soft, fontWeight: 700, textAlign: "center" }}>✅ Ya lo hiciste este mes. Vuelve el próximo.</div>}
      <div style={{ fontSize: "0.68rem", color: soft, marginTop: 10, lineHeight: 1.5 }}>
        Índice de Satisfacción de Pareja CSI-4 (Funk y Rogge, 2007).
      </div>
    </div>
  );
}

export default function TestsPrivados({ datos, onCambiar, onDonar, onBack }) {
  const d = { ...TESTS_PRIVADOS_VACIO, ...(datos || {}) };
  const [ciencia, setCiencia] = useState(false);
  if (ciencia && INVESTIGACION_ACTIVA) {
    return <Investigacion consentimiento={d.investigacion} onBack={() => setCiencia(false)}
      onGuardar={(c) => onCambiar({ ...d, investigacion: c })} />;
  }
  return (
    <div style={{ background: "#faf7ff", minHeight: "100vh", padding: "calc(var(--margen-arriba, 0px) + 16px) 14px 100px" }}>
      <button onClick={onBack} style={{ ...btnSuave, padding: "7px 14px", minHeight: 36 }}>← Nosotros</button>
      <div style={{ ...titulo, fontSize: "1.4rem", margin: "14px 0 2px" }}>Solo para ti</div>
      <div style={{ fontSize: "0.82rem", color: soft, marginBottom: 14, fontWeight: 700 }}>🔒 Tu pareja no ve nada de esto.</div>
      <Autocompasion respuestas={d.autocompasion} onGuardar={(r) => onCambiar({ ...d, autocompasion: r })} onDonar={onDonar} />
      {disponible("csi") && <ComoEstamos historial={d.csi} onGuardar={(h) => onCambiar({ ...d, csi: h })} onDonar={onDonar} />}
      {INVESTIGACION_ACTIVA && <div onClick={() => { setCiencia(true); window.scrollTo(0, 0); }} role="button" aria-label="Ayuda a la ciencia"
        style={{ ...card, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
        <div style={{ fontSize: "1.5rem" }}>🔬</div>
        <div style={{ flex: 1 }}>
          <div style={{ ...titulo, fontSize: "1rem" }}>Ayuda a la ciencia</div>
          <div style={{ fontSize: "0.76rem", color: soft, fontWeight: 700 }}>{resumenConsentimiento(d.investigacion)}</div>
        </div>
        <div style={{ color: soft, fontSize: "1.1rem" }}>›</div>
      </div>}
      <div style={{ fontSize: "0.7rem", color: soft, lineHeight: 1.5, padding: "0 4px" }}>
        Son para conocerte, no un diagnóstico. Si te sientes mal seguido, hablar con un profesional ayuda.
      </div>
    </div>
  );
}
