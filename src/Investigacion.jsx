// "Ayuda a la ciencia" 🔬 — consentimiento para donar respuestas anónimas.
// Todo opcional y desmarcado por defecto. Se guarda en privado (testsPrivados.investigacion).
import React, { useState } from "react";
import { TESTS_INVESTIGACION, DEMO_OPCIONES, NO_DECIR, CONSENTIMIENTO_VERSION, CONSENTIMIENTO_VACIO } from "./logic/investigacion";

const ink = "#3f2f63";
const soft = "#5f4d7f";
const lila = "#6f56b8";
const titulo = { fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: ink };
const card = { background: "#fff", borderRadius: 16, padding: 16, border: "1.5px solid rgba(63,47,99,0.14)", marginBottom: 12 };
const btn = { border: "none", background: lila, color: "#f8f3ff", borderRadius: 12, padding: "12px 14px", fontSize: "0.85rem", fontWeight: 800, cursor: "pointer", minHeight: 44, width: "100%" };
const btnSuave = { ...btn, background: "#efe6ff", color: "#4b3b75", width: "auto" };
const lista = { margin: "6px 0 0", paddingLeft: 18, fontSize: "0.8rem", color: ink, lineHeight: 1.6 };

export function resumenConsentimiento(c) {
  const n = TESTS_INVESTIGACION.filter((t) => c?.version === CONSENTIMIENTO_VERSION && c.tests?.[t.id]).length;
  return n ? `Donas ${n} test${n === 1 ? "" : "s"} de forma anónima` : "Opcional · nada se dona sin tu permiso";
}

export default function Investigacion({ consentimiento, onGuardar, onBack }) {
  const inicial = consentimiento?.version === CONSENTIMIENTO_VERSION ? consentimiento : CONSENTIMIENTO_VACIO;
  const [tests, setTests] = useState(inicial.tests || {});
  const [demo, setDemo] = useState(inicial.demo || {});
  const [guardado, setGuardado] = useState(false);
  const algo = Object.values(tests).some(Boolean);

  const guardar = () => {
    onGuardar(algo ? { version: CONSENTIMIENTO_VERSION, fecha: new Date().toISOString().slice(0, 10), tests, demo } : CONSENTIMIENTO_VACIO);
    setGuardado(true);
  };

  return (
    <div style={{ background: "#faf7ff", minHeight: "100vh", padding: "16px 14px 100px" }}>
      <button onClick={onBack} style={{ ...btnSuave, padding: "7px 14px", minHeight: 36 }}>← Solo para ti</button>
      <div style={{ ...titulo, fontSize: "1.4rem", margin: "14px 0 2px" }}>Ayuda a la ciencia 🔬</div>
      <div style={{ fontSize: "0.85rem", color: soft, marginBottom: 14, lineHeight: 1.5 }}>
        Puedes donar tus respuestas para que aprendamos cómo se cuidan las parejas. Es opcional: la app funciona igual si dices que no.
      </div>

      <div style={card}>
        <div style={{ ...titulo, fontSize: "1rem" }}>✅ Lo que se dona</div>
        <ul style={lista}>
          <li>Tus respuestas de opción múltiple y tu resultado.</li>
          <li>El mes (no el día).</li>
          <li>Los datos generales que elijas abajo, por rangos.</li>
        </ul>
        <div style={{ ...titulo, fontSize: "1rem", marginTop: 12 }}>🚫 Lo que nunca se dona</div>
        <ul style={lista}>
          <li>Tu nombre, correo, cuenta ni el de tu pareja.</li>
          <li>Nada de lo que escribes: diario, frasquito, respuestas abiertas.</li>
          <li>Nada que ligue tus respuestas con las de tu pareja.</li>
        </ul>
        <div style={{ ...titulo, fontSize: "1rem", marginTop: 12 }}>⚠️ Importante</div>
        <ul style={lista}>
          <li>Cada donación se guarda separada y sin tu nombre. Por eso, una vez enviada, no podemos encontrarla para borrarla.</li>
          <li>Puedes dejar de donar cuando quieras: desde ese momento no se envía nada más.</li>
          <li>Solo se donan los tests que termines después de aceptar.</li>
          <li>Los resultados se publican solo en grupos grandes, nunca uno por uno.</li>
        </ul>
      </div>

      <div style={card}>
        <div style={{ ...titulo, fontSize: "1rem", marginBottom: 8 }}>¿Qué tests quieres donar?</div>
        {TESTS_INVESTIGACION.map((t) => (
          <label key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 4px", minHeight: 44, cursor: "pointer", borderBottom: "1px solid #f1ebfb" }}>
            <input type="checkbox" checked={!!tests[t.id]} onChange={(e) => { setTests({ ...tests, [t.id]: e.target.checked }); setGuardado(false); }}
              style={{ width: 22, height: 22, accentColor: lila }} />
            <span style={{ flex: 1, fontSize: "0.85rem", color: ink, fontWeight: 700 }}>{t.label}</span>
            {t.privado && <span style={{ fontSize: "0.7rem", color: soft, fontWeight: 800 }}>🔒</span>}
          </label>
        ))}
      </div>

      {algo && (
        <div style={card}>
          <div style={{ ...titulo, fontSize: "1rem" }}>Datos generales (opcional)</div>
          <div style={{ fontSize: "0.78rem", color: soft, margin: "2px 0 10px" }}>Ayudan a comparar grupos. Puedes dejar "{NO_DECIR}".</div>
          {Object.entries(DEMO_OPCIONES).map(([k, d]) => (
            <label key={k} style={{ display: "block", marginBottom: 10 }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 800, color: ink, marginBottom: 4 }}>{d.label}</div>
              <select value={demo[k] || NO_DECIR} onChange={(e) => { setDemo({ ...demo, [k]: e.target.value }); setGuardado(false); }}
                style={{ width: "100%", minHeight: 44, borderRadius: 10, border: "1.5px solid rgba(63,47,99,0.2)", padding: "0 10px", fontSize: "0.9rem", color: ink, background: "#fff" }}>
                {[NO_DECIR, ...d.opciones].map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
          ))}
        </div>
      )}

      <button onClick={guardar} style={btn}>{algo ? "Acepto donar de forma anónima" : "Guardar: no donar nada"}</button>
      {guardado && (
        <div style={{ textAlign: "center", fontSize: "0.8rem", color: lila, fontWeight: 800, marginTop: 10 }}>
          {algo ? "Gracias 💜 Guardamos tu decisión." : "Listo. No se donará nada."}
        </div>
      )}
      <div style={{ fontSize: "0.7rem", color: soft, lineHeight: 1.5, marginTop: 14 }}>
        Tienes que ser mayor de 18 años para donar. Más detalles en el aviso de privacidad.
      </div>
    </div>
  );
}
