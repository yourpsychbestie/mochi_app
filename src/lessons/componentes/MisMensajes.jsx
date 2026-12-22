// Lista de mensajes guardados, con su fecha (Semilla no.13: "Mis mensajes"). Privada: solo la ve quien los armó.
// Cada uno se puede marcar "Ya lo dije", editar o borrar. t = { titulo, dicho, editar, borrar, guardar, cancelar }.
// `vista` (mundos, src/lessons/mundos): estilos propios { titulo, lista, mensaje(i), campo, boton, Adorno }.
// mensajes = [{ id, frase, fecha, dicho }]. onCambiar(id, cambios) y onBorrar(id) guardan en la cuenta.
import React, { useState } from "react";
import { T, titleStyle, Chip } from "../ui";
import { textoListo } from "../../logic/leccionFlow";

const tarjeta = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "14px 16px", marginTop: 10, textAlign: "left" };
const botonTexto = { minHeight: 44, minWidth: 44, padding: "0 8px", border: "none", background: "transparent", color: T.text2, fontSize: 14, fontWeight: 800, cursor: "pointer" };
const fechaCorta = iso => { try { return new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } };

function Mensaje({ m, i, t, onCambiar, onBorrar, vista }) {
  const texto = { ...botonTexto, ...vista.boton };
  const [editando, setEditando] = useState(null); // texto mientras edita
  return (
    <li style={{ ...tarjeta, ...(m.dicho ? { background: T.pinkBg, borderColor: T.pink } : {}), ...vista.mensaje?.(i) }}>
      {vista.Adorno && <vista.Adorno />}
      <div style={{ color: T.text2, fontSize: 12.5, fontWeight: 800, ...vista.boton }}>{fechaCorta(m.fecha)}</div>
      {editando !== null ? (
        <>
          <textarea value={editando} onChange={e => setEditando(e.target.value)} aria-label={t.editar} rows={5} autoFocus
            style={{ width: "100%", boxSizing: "border-box", marginTop: 8, padding: "12px 14px", borderRadius: 16, border: `1.5px solid ${T.purple}`, background: T.white,
              color: T.text, fontSize: 15.5, fontWeight: 800, fontFamily: T.font, lineHeight: 1.4, outline: "none", resize: "none", ...vista.campo }} />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 4, marginTop: 4 }}>
            <button type="button" style={texto} onClick={() => setEditando(null)}>{t.cancelar}</button>
            <button type="button" style={{ ...texto, color: T.pinkTexto }} disabled={!textoListo(editando)}
              onClick={() => { onCambiar(m.id, { frase: editando.trim() }); setEditando(null); }}>{t.guardar}</button>
          </div>
        </>
      ) : (
        <>
          <div style={{ color: T.text, fontSize: 15.5, fontWeight: 800, lineHeight: 1.45, marginTop: 6, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{m.frase}</div>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4, marginTop: 10 }}>
            <Chip label={t.dicho} selected={!!m.dicho} onClick={() => onCambiar(m.id, { dicho: !m.dicho })} />
            <span style={{ flex: 1 }} />
            <button type="button" style={texto} onClick={() => setEditando(m.frase)} aria-label={`${t.editar}: ${m.frase}`}>{t.editar}</button>
            <button type="button" style={texto} onClick={() => onBorrar(m.id)} aria-label={`${t.borrar}: ${m.frase}`}>{t.borrar}</button>
          </div>
        </>
      )}
    </li>
  );
}

export default function MisMensajes({ t, mensajes = [], onCambiar, onBorrar, vista = {} }) {
  const ordenados = [...mensajes].sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  return (
    <section style={{ marginTop: vista.titulo ? 0 : 26 }}>
      <h2 style={{ ...titleStyle, fontSize: 20, textAlign: "left", ...vista.titulo }}>{t.titulo}</h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...vista.lista }}>
        {ordenados.map((m, i) => <Mensaje key={m.id} m={m} i={i} t={t} onCambiar={onCambiar} onBorrar={onBorrar} vista={vista} />)}
      </ul>
    </section>
  );
}
