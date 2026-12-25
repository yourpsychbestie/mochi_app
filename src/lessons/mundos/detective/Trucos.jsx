// El truco que tocó se abre arriba; los demás esperan abajo. El primero ya viene abierto como ejemplo.
import React from "react";
import { T } from "../../ui";
import { abrirTruco, trucoAbierto, trucosVistos } from "../../../logic/detective";
import { Palomita } from "../jacaranda/dibujos";
import { Nota } from "../jacaranda/base";
import { C, Consejo, Encabezado, Lentes, letra, PANDA } from "./base";

export default function Trucos({ p, respuestas, setResp }) {
  const abierto = trucoAbierto(p, respuestas), vistos = trucosVistos(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "8px 18px 4px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <img src={PANDA("gafas")} alt="" className="md-panda" style={{ display: "block", margin: "0 auto 10px", maxWidth: "62%", maxHeight: 112, objectFit: "contain" }} />
        <div aria-live="polite" style={{ position: "relative" }}>
          <div key={abierto.id} className="md-voltea" style={{ minHeight: 132, boxSizing: "border-box", padding: "13px 14px", borderRadius: 18, border: `3.5px solid ${C.fuerte}`, background: C.amarillo, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, textAlign: "center" }}>
            <Lentes color={abierto.color} />
            <h2 style={{ margin: "3px 0 0", ...letra, fontSize: 19.5, lineHeight: 1.2 }}>{abierto.label}</h2>
            <span style={{ ...letra, fontSize: 15.5 }}>“{abierto.ejemplo}”</span>
            <span style={{ color: C.tinta, fontSize: 14.5, fontWeight: 700, lineHeight: 1.35 }}>{abierto.texto}</span>
          </div>
          <Palomita size={28} style={{ position: "absolute", top: -9, right: -7 }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11, marginTop: 13 }}>
          {p.trucos.filter(t => t !== abierto).map(t => {
            const visto = vistos.includes(t.id);
            return (
              <button key={t.id} type="button" onClick={() => setResp(abrirTruco(p, respuestas, t.id))} className="ml-press"
                style={{ minWidth: 0, minHeight: 86, padding: "9px 6px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, borderRadius: 17, border: `2.2px solid ${C.linea}`, background: visto ? "#FFF3CF" : "#fff", ...letra, fontSize: 15.5, lineHeight: 1.15, cursor: "pointer" }}>
                <Lentes color={t.color} ancho={44} />{t.label}
                <span style={{ color: C.tinta2, fontFamily: T.font, fontWeight: 700, fontSize: 13.5 }}>{visto ? p.visto : p.voltear}</span>
              </button>
            );
          })}
        </div>
        <Consejo>{p.nota}</Consejo>
        <Nota>{p.cuenta.replace("{n}", vistos.length).replace("{total}", p.trucos.length)}</Nota>
      </div>
    </>
  );
}
Trucos.fondo = "#E3D6F8";
