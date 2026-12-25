// Cómo quedará en Raíces: lo suyo en "Yo" y, solo si lo suma, la pregunta para los dos en "Nosotros".
import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { encargo } from "../../../logic/casita";
import { Corazon, Palomita } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Nota, TituloBandeja } from "../jacaranda/base";
import { C } from "./dibujos";

const caja = { padding: "14px 16px", borderRadius: 24, border: `2.4px solid ${C.linea}` };
const Modo = ({ children, color, nota }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
    <span style={{ minWidth: 92, boxSizing: "border-box", padding: "2px 14px", borderRadius: 14, border: `2.4px solid ${C.linea}`, background: color, textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15 }}>{children}</span>
    <span style={{ color: C.tinta2, fontSize: 14, fontWeight: 700 }}>{nota}</span>
  </div>
);
const Habito = ({ texto, detalle, children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    <span aria-hidden="true" style={{ width: 38, height: 38, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.4px solid ${C.linea}`, background: "#fff" }} />
    <span style={{ minWidth: 0 }}>
      <span style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.2, overflowWrap: "anywhere" }}>{texto}</span>
      <span style={{ display: "block", color: C.tinta2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.35 }}>{detalle}</span>
      {children}
    </span>
  </div>
);

export default function Rutina({ p, respuestas, setResp, config, nombrePareja, vinculada }) {
  const { cuando, ayuda } = encargo(config.pantallas.encargo, respuestas);
  const sumado = !!respuestas.conPareja;
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "16px 18px 8px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
        <div style={{ ...caja, background: "#fff" }}>
          <Modo color={C.rosaClaro} nota={p.yoNota}>{p.yo}</Modo>
          <Habito texto={conNombre(ayuda?.habito, nombreO(nombrePareja))} detalle={cuando && `Cuando ${cuando.frase}`} />
          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginTop: 14 }}>
            {Array.from({ length: p.dias }, (_, i) => (
              <span key={i} style={{ height: 34, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: 10, border: i ? `2px solid ${C.linea}` : `3px solid ${C.fuerte}`, background: i ? "#F1E9FD" : C.amarillo, color: i ? "#7A68A6" : C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14 }}>{i + 1}</span>
            ))}
          </div>
        </div>
        <div style={{ ...caja, background: "#E1F3DB" }}>
          <Modo color={C.verde} nota={p.nosotrosNota}>{p.nosotros}</Modo>
          <Habito texto={config.nosotros.texto} detalle={config.nosotros.detalle}>
            <span style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3, color: C.fuerteTexto, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 14 }}><Corazon ancho={13} />{config.portada.etiqueta}</span>
          </Habito>
          <button type="button" aria-pressed={sumado} onClick={() => setResp({ conPareja: !sumado })} className="ml-press"
            style={{ width: "100%", minHeight: 46, marginTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, borderRadius: 14, border: sumado ? `3.5px solid ${C.fuerte}` : `2.4px solid ${C.linea}`, background: sumado ? C.amarillo : "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
            {sumado && <Palomita size={24} />}{sumado ? (vinculada ? p.sumado : p.sinPareja) : p.sumar}
          </button>
        </div>
        <div style={{ ...caja, background: C.papel }}>
          <TituloBandeja>{p.despues}</TituloBandeja>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{p.opcionesDespues.map((x, i) => <Ficha key={x} color={[C.amarillo, C.lila][i]}>{x}</Ficha>)}</div>
          <Nota>{p.despuesNota}</Nota>
        </div>
      </div>
    </>
  );
}
Rutina.fondo = "#FFE1D6";
