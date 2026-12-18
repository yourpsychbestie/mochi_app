// Ventanitas en el Jardín (Semilla no.14). La app no tiene notificaciones, así que aquí aparecen al abrirla:
//  - AvisoVentanita: tarjeta abajo, encima del menú. "{pareja} te abrió una ventanita" (sin el texto, por si alguien
//    más ve el teléfono) con "Abrir" y "Luego", o "{pareja} respondió tu ventanita" con la respuesta y "Cerrar".
//  - VentanitaRecibida: la ventanita completa y las tres respuestas listas. Tocar una la envía; no hay campo libre.
// Nada de esto guarda si la pareja abrió o leyó la ventanita. Los textos vienen de SEMILLA_14.jardin.
import React, { useState } from "react";
import { T, titleStyle, PandaArt, LessonScreen, OptionRow, PrimaryButton } from "../ui";
import { conNombre } from "./base";

const caja = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 18, padding: "12px 12px 12px 16px", boxShadow: "0 6px 20px rgba(58,42,82,0.12)", fontFamily: T.font };
const pildora = (rosa) => ({ minHeight: 44, padding: "0 16px", borderRadius: 999, border: rosa ? "none" : `1.5px solid ${T.border}`, background: rosa ? T.pink : T.white,
  color: rosa ? T.white : T.text, fontWeight: 800, fontSize: 14.5, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" });

export function AvisoVentanita({ t, tipo, nombrePareja, respuesta, onAbrir, onLuego, onCerrar }) {
  if (tipo === "recibida") {
    const r = t.recibida;
    return (
      <div role="status" style={{ ...caja, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ flex: 1, fontSize: 15, fontWeight: 800, color: T.text, lineHeight: 1.35 }}>{conNombre(r.aviso, nombrePareja)}</div>
        <button type="button" onClick={onLuego} style={pildora(false)}>{r.luego}</button>
        <button type="button" onClick={onAbrir} style={pildora(true)}>{r.abrir}</button>
      </div>
    );
  }
  const r = t.respuesta;
  const label = r.respuestas.find(o => o.id === respuesta)?.label;
  return (
    <div role="status" style={{ ...caja, display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: T.text2 }}>{conNombre(r.aviso, nombrePareja)}</div>
        <div style={{ fontSize: 16.5, fontWeight: 800, color: T.text, marginTop: 2 }}>{label}</div>
        {respuesta === "cuentame_mas" && <div style={{ fontSize: 13.5, fontWeight: 700, color: T.text2, marginTop: 4, lineHeight: 1.35 }}>{r.masTexto}</div>}
      </div>
      <button type="button" onClick={onCerrar} style={pildora(true)}>{r.cerrar}</button>
    </div>
  );
}

export function VentanitaRecibida({ t, ventanita, nombrePareja, onResponder, onCerrar }) {
  const r = t.recibida;
  const [enviada, setEnviada] = useState(null);
  const responder = id => {
    if (enviada) return;
    setEnviada(id);
    onResponder(id);
  };
  return (
    <LessonScreen onCerrar={onCerrar} boton={enviada ? <PrimaryButton onClick={onCerrar}>{r.cerrar}</PrimaryButton> : null}>
      <PandaArt img={r.imagen} maxH={150} />
      <h1 style={{ ...titleStyle, fontSize: 26, marginTop: 14 }}>{conNombre(r.titulo, nombrePareja)}</h1>
      <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "16px 18px", marginTop: 16,
        color: T.text, fontSize: 17, fontWeight: 700, lineHeight: 1.5, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{ventanita.texto}</div>
      <p style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800, margin: "20px 0 0" }}>{r.instruccion}</p>
      <div role="radiogroup" aria-label={r.instruccion} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
        {r.respuestas.map(o => (
          <OptionRow key={o.id} label={o.label} modo="radio" selected={enviada === o.id} disabled={!!enviada && enviada !== o.id} onClick={() => responder(o.id)} />
        ))}
      </div>
      <div aria-live="polite">
        {enviada && <p style={{ textAlign: "center", color: T.okTexto, fontSize: 15, fontWeight: 800, margin: "16px 0 0" }}>{conNombre(r.listo, nombrePareja)}</p>}
      </div>
    </LessonScreen>
  );
}
