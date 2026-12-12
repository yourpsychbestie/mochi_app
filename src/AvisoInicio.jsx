// Aviso de privacidad al instalar: se acepta UNA vez, antes de usar la app, y cubre todo
// (no se vuelve a pedir en cada test o ejercicio). Solo aparece con INVESTIGACION_ACTIVA.
//  - Aceptar el aviso es obligatorio para entrar.
//  - Donar para investigación es una casilla aparte, desmarcada: la ley pide que el consentimiento
//    para datos sensibles sea expreso y no condicione el uso de la app.
// Si cambia el texto del aviso, sube CONSENTIMIENTO_VERSION y se vuelve a pedir.
import React, { useState } from "react";
import { nuevoConsentimiento } from "./logic/investigacion";
import { TODO_TEXTO } from "./lessons/textos";

// Textos por revisar (la autora / revisión legal)
export const AVISO = {
  titulo: "Antes de empezar",
  cuerpo: TODO_TEXTO, // resumen del aviso de privacidad: qué datos, para qué, cómo retirarse
  enlace: "Leer el aviso de privacidad completo",
  enlaceHref: "https://mochi-app.netlify.app/privacidad/",
  aceptoAviso: "Leí y acepto el aviso de privacidad.",
  aceptoInvestigacion: "Acepto que mis respuestas se usen de forma anónima para investigación sobre parejas. Mi pareja decide por su cuenta sobre las suyas.",
  boton: "Continuar",
};

const ink = "#3f2f63";
const soft = "#5f4d7f";
const lila = "#6f56b8";

function Casilla({ checked, onChange, children }) {
  return (
    <label style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "10px 4px", minHeight: 44, cursor: "pointer" }}>
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)}
        style={{ width: 22, height: 22, flexShrink: 0, marginTop: 1, accentColor: lila }} />
      <span style={{ fontSize: "0.9rem", color: ink, fontWeight: 700, lineHeight: 1.45 }}>{children}</span>
    </label>
  );
}

export default function AvisoInicio({ onAceptar }) {
  const [aviso, setAviso] = useState(false);
  const [investigacion, setInvestigacion] = useState(false);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 7000, background: "#faf7ff", display: "flex", justifyContent: "center", fontFamily: "'Nunito',sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 480, display: "flex", flexDirection: "column",
        padding: "calc(env(safe-area-inset-top, 0px) + 28px) 32px calc(env(safe-area-inset-bottom, 0px) + 16px)" }}>
        <div style={{ flex: 1, overflowY: "auto" }}>
          <h1 style={{ fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: ink, fontSize: "1.6rem", margin: 0 }}>{AVISO.titulo}</h1>
          <p style={{ fontSize: "0.95rem", color: soft, lineHeight: 1.6, whiteSpace: "pre-line" }}>{AVISO.cuerpo}</p>
          <a href={AVISO.enlaceHref} target="_blank" rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", minHeight: 44, color: lila, fontWeight: 800, fontSize: "0.9rem" }}>
            {AVISO.enlace}
          </a>
          <div style={{ marginTop: 12 }}>
            <Casilla checked={aviso} onChange={setAviso}>{AVISO.aceptoAviso}</Casilla>
            <Casilla checked={investigacion} onChange={setInvestigacion}>{AVISO.aceptoInvestigacion}</Casilla>
          </div>
        </div>
        <button type="button" disabled={!aviso} onClick={() => onAceptar(nuevoConsentimiento({ investigacion }))}
          aria-disabled={!aviso}
          style={{ width: "100%", height: 56, borderRadius: 999, border: "none", background: "#8B72CC", color: "#fff", fontSize: 17, fontWeight: 800,
            opacity: aviso ? 1 : 0.45, cursor: aviso ? "pointer" : "default", marginTop: 12 }}>
          {AVISO.boton}
        </button>
      </div>
    </div>
  );
}
