// "Lo que pasó" y "Lo que pido": se escriben directo en la hojita "Mi mensaje", junto a lo que ya lleva.
import React from "react";
import { T, Chip } from "../../ui";
import { NotaPrivada } from "../../componentes/base";
import { useEscribir } from "../../componentes/Escribir";
import { textoListo } from "../../../logic/leccionFlow";
import { lineasHojita } from "../../../logic/mundos";
import { C, Linea } from "./piezas";

export const papel = { background: C.papel, border: `2.5px solid ${C.linea}`, borderRadius: 20, padding: "12px 16px 10px", color: C.tinta };
export const campoPapel = { display: "block", width: "100%", boxSizing: "border-box", padding: "10px 12px", border: `2.5px solid ${C.rosa}`, borderRadius: 14, background: "#fff",
  color: C.tinta, fontSize: 17, fontWeight: 700, fontFamily: T.font, lineHeight: 1.4, outline: "none", resize: "none" };
export const TituloPapel = ({ children }) => <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 21, lineHeight: 1.2, marginBottom: 6 }}>{children}</div>;

export default function EscribirHojita({ p, respuestas, setResp, partes }) {
  const { ref, texto, aviso, cambiar, pista } = useEscribir(p, respuestas, setResp);
  return (
    <>
      {p.arriba && <p style={{ textAlign: "center", fontSize: 16.5, fontWeight: 800, lineHeight: 1.4, margin: "4px 0 10px" }}>{p.arriba}</p>}
      {p.ayuda && <p style={{ textAlign: "center", color: C.tinta, fontSize: 15, fontWeight: 700, lineHeight: 1.4, margin: "0 0 10px" }}>{p.ayuda}</p>}
      {textoListo(p.pistaOtra) && <p style={{ textAlign: "center", color: C.tinta2, fontSize: 13.5, fontWeight: 700, lineHeight: 1.4, margin: "0 0 10px", overflowWrap: "anywhere" }}>{p.pistaOtra}</p>}
      <div style={papel}>
        <TituloPapel>Mi mensaje</TituloPapel>
        {lineasHojita(partes, p.hojita).map(l => (l.estado !== "actual" ? <Linea key={l.id} l={l} grande /> : (
          <div key={l.id} style={{ borderTop: "2px dotted #CDBFA6", padding: "8px 0 10px" }}>
            <h1 style={{ margin: "0 0 6px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 23, lineHeight: 1.2, color: C.rosaTexto }}>{p.titulo}</h1>
            {(p.pistas || []).length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>{p.pistas.map(x => <Chip key={x.label} label={x.label} onClick={() => pista(x)} ariaLabel={`Pista: ${x.label}`} />)}</div>}
            <textarea ref={ref} value={texto} onChange={e => cambiar({ texto: e.target.value })} placeholder={p.placeholder} aria-label={p.titulo} rows={3} style={campoPapel} />
            <div aria-live="polite">{textoListo(aviso) && <p style={{ color: C.tinta, fontSize: 14, fontWeight: 700, lineHeight: 1.4, margin: "8px 0 0" }}>{aviso}</p>}</div>
          </div>
        )))}
      </div>
      {p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
    </>
  );
}
EscribirHojita.sinHojita = true;
EscribirHojita.altoMin = 700;
