// "Mis ventanitas" (Semilla no.14): las que guardó solo para sí y las enviadas, con la respuesta si la hubo.
// Una enviada solo dice "Enviada" mientras no haya respuesta: nunca "visto" ni "leído".
// "Ocultar" la quita solo de su propia lista (no se borra ni se le avisa a la pareja).
import React from "react";
import { T, titleStyle } from "../ui";
import { conNombre } from "./base";

const tarjeta = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "12px 16px", textAlign: "left", marginTop: 10 };

export default function MisVentanitas({ t, ventanitas, nombrePareja, onOcultar }) {
  const etiqueta = id => t.profundidad.find(o => o.id === id)?.label;
  const respuesta = id => t.respuestas.find(o => o.id === id)?.label;
  return (
    <section style={{ marginTop: 26 }}>
      <h2 style={{ ...titleStyle, fontSize: 20, textAlign: "left" }}>{t.titulo}</h2>
      {ventanitas.map(v => (
        <div key={v.id} style={tarjeta}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ color: T.text2, fontSize: 12.5, fontWeight: 800 }}>
              {[etiqueta(v.profundidad), v.enviada ? t.enviada : t.soloParaMi].filter(Boolean).join(" · ")}
            </span>
            <button type="button" onClick={() => onOcultar(v.id)} aria-label={t.ocultarAria}
              style={{ minHeight: 44, minWidth: 44, padding: "0 4px", border: "none", background: "transparent", color: T.text2, fontSize: 13.5, fontWeight: 800, cursor: "pointer" }}>
              {t.ocultar}
            </button>
          </div>
          <div style={{ color: T.text, fontSize: 15.5, fontWeight: 700, lineHeight: 1.45, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{v.texto}</div>
          {v.enviada && respuesta(v.respuesta) && (
            <div style={{ marginTop: 10, background: T.pinkBg, border: `1.5px solid ${T.pink}`, borderRadius: 14, padding: "10px 14px" }}>
              <div style={{ color: T.text2, fontSize: 12.5, fontWeight: 800 }}>{conNombre(t.respondio, nombrePareja)}</div>
              <div style={{ color: T.text, fontSize: 16, fontWeight: 800, marginTop: 2 }}>{respuesta(v.respuesta)}</div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
