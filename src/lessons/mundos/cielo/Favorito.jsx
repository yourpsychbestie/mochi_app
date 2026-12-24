// El gesto que más le llena: lo verá su pareja cuando terminen los dos.
import React from "react";
import { T } from "../../ui";
import { textoFavorito } from "../../../logic/cielo";
import { Corazon, Palomita } from "../jacaranda/dibujos";
import { Encabezado, EscribirPropio, Fila, TituloBandeja } from "../jacaranda/base";
import { C, DibujoGesto } from "./dibujos";
import { conPareja } from "./base";

// "Que me pregunten cómo me fue" → "Me llena que me pregunten cómo me fue"
export const fraseFavorito = (p, id, propio) => {
  const t = textoFavorito(p, id, propio);
  return t && p.frase.replace("{gesto}", () => t.charAt(0).toLowerCase() + t.slice(1));
};

export default function Favorito({ p, respuestas, setResp, nombrePareja }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <div role="radiogroup" aria-label={p.titulo} className="mz-tarjetas" style={{ flex: 1, width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "minmax(0, 190px)", alignContent: "center", gap: 13 }}>
        {p.opciones.map(o => {
          const on = respuestas.favorito === o.id;
          return (
            <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ favorito: o.id })} className="ml-press mz-tarjeta"
              style={{ position: "relative", minWidth: 0, minHeight: 150, boxSizing: "border-box", padding: "12px 10px 10px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", gap: 8, borderRadius: 20, border: on ? `4px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: C[o.color], color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.25, cursor: "pointer" }}>
              <span style={{ flex: 1, minHeight: 0, display: "grid", placeItems: "center" }}><DibujoGesto id={o.dibujo} /></span>
              <span style={{ minHeight: 39, display: "grid", placeItems: "center", textWrap: "balance" }}>{o.label}</span>
              {on && <Palomita size={28} style={{ position: "absolute", top: -11, right: -8 }} />}
            </button>
          );
        })}
      </div>
    </>
  );
}
Favorito.fondo = "#FBDBE5";
Favorito.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const frase = fraseFavorito(p, respuestas.favorito, respuestas.favoritoPropio);
  return (
    <>
      <TituloBandeja>{conPareja(p.bandeja, nombrePareja)}</TituloBandeja>
      <div aria-live="polite" style={{ minHeight: 52, boxSizing: "border-box", marginBottom: 11, padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, borderRadius: 18, border: `2.2px solid ${C.linea}`, background: "#FDE0E9", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.25, overflowWrap: "anywhere" }}>
        <Corazon ancho={20} /><span style={{ minWidth: 0 }}>{frase || p.vacio}</span>
      </div>
      <Fila><EscribirPropio key={respuestas.favoritoPropio || ""} label={respuestas.favorito === "propio" ? p.cambiar : p.escribir} placeholder={p.placeholder} agregar={p.agregar} max={p.max} onAgregar={t => setResp({ favorito: "propio", favoritoPropio: t.trim() })} /></Fila>
    </>
  );
};
