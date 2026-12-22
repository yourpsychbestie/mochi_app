// Lista de tarjetas (ilustración, nombre y detalle), cada una con las mismas opciones de selección única.
// Config: filas = [{ id, label, detalle, imagen }], opciones = [{ id, label }]. Guarda { filaId: opcionId }.
// FilasJuntas muestra las respuestas de los dos (mochi); sin `suya`, solo la mitad propia.
import React from "react";
import { T, Chip, PandaArt } from "../ui";
import { Titulo } from "./base";
import { compararFilas } from "../../logic/leccionFlow";

const tarjeta = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "14px 14px", marginTop: 12, textAlign: "left" };

export function FilaIlustrada({ f }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div className="ml-dibujo" style={{ width: 52, flexShrink: 0 }}><PandaArt img={f.imagen} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: T.text, fontSize: 16, fontWeight: 800, lineHeight: 1.3 }}>{f.label}</div>
        {f.detalle && <div style={{ color: T.text2, fontSize: 14, fontWeight: 600, lineHeight: 1.4, marginTop: 3 }}>{f.detalle}</div>}
      </div>
    </div>
  );
}

export default function Autoevaluar({ p, respuestas, setResp }) {
  const v = respuestas[p.campo] || {};
  return (
    <>
      <Titulo size={26}>{p.titulo}</Titulo>
      {p.filas.map(f => (
        <div key={f.id} style={tarjeta}>
          <FilaIlustrada f={f} />
          <div role="radiogroup" aria-label={f.label} style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
            {p.opciones.map(o => (
              <Chip key={o.id} label={o.label} role="radio" estirar="texto" selected={v[f.id] === o.id} onClick={() => setResp({ [p.campo]: { ...v, [f.id]: o.id } })} />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export function FilasJuntas({ p, mia, suya, nombreYo, nombrePareja }) {
  const distintas = suya ? compararFilas(p, mia, suya).distintas : [];
  const etiqueta = id => p.opciones.find(o => o.id === id)?.label;
  const linea = (nombre, r) => (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, color: T.text, fontSize: 14, fontWeight: 600, marginTop: 6 }}>
      <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{nombre}</span><span style={{ flexShrink: 0, fontWeight: 800 }}>{etiqueta(r)}</span>
    </div>
  );
  return p.filas.map(f => {
    const marca = distintas.includes(f.id);
    return (
      <div key={f.id} style={{ ...tarjeta, ...(marca ? { background: T.pinkBg, borderColor: T.pink } : {}) }}>
        <FilaIlustrada f={{ ...f, detalle: null }} />
        {linea(nombreYo, mia[f.id])}
        {suya && linea(nombrePareja, suya[f.id])}
        {marca && <div style={{ color: T.pinkTexto, fontSize: 14, fontWeight: 800, lineHeight: 1.4, marginTop: 8 }}>{p.mochi.distinto}</div>}
      </div>
    );
  });
}
