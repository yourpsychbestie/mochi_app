// El día y con cuánto. La bandeja enseña las dos cosas que quedarán en su rutina.
import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { Corazon } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { esProxima, fechaDeDia, hoyClave, regaloElegido, textosRegalo } from "../../../logic/comoda";
import Ayuda from "./Ayuda";
import { C, Regalito } from "./dibujos";

export default function Cuando({ p, respuestas, setResp }) {
  const hoy = hoyClave(), dia = respuestas.dia;
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ width: "100%", maxWidth: 480, boxSizing: "border-box", margin: "0 auto", padding: "26px 16px 18px" }}>
        <div style={{ position: "relative", borderRadius: 20, border: `2.4px solid ${C.linea}`, background: "#fff" }}>
          {["18%", "80%"].map(x => <span key={x} aria-hidden="true" style={{ position: "absolute", zIndex: 1, left: x, top: -12, width: 10, height: 22, boxSizing: "border-box", borderRadius: 6, border: `2.2px solid ${C.linea}`, background: C.lila }} />)}
          <div aria-live="polite" style={{ margin: -2.4, padding: "7px 10px 6px", borderRadius: 20, border: `2.4px solid ${C.linea}`, background: C.frente, textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18 }}>{dia !== undefined && esProxima(dia, hoy) ? p.proxima : p.semana}</div>
          <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", gap: 4, padding: "14px 9px" }}>
            {p.dias.map(([letra, nombre], i) => {
              const on = dia === i;
              return (
                <button key={nombre} type="button" role="radio" aria-checked={on} aria-label={esProxima(i, hoy) ? `${nombre} de la próxima semana` : nombre} onClick={() => setResp({ dia: i })} className="ml-press"
                  style={{ flex: 1, minWidth: 0, height: 70, boxSizing: "border-box", padding: "5px 0", borderRadius: 11, border: on ? `4px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: on ? C.amarillo : "#EEF7EA", color: C.tinta, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", fontWeight: 800, fontSize: 16, lineHeight: 1.2, opacity: !on && esProxima(i, hoy) ? 0.55 : 1 }}>
                  {letra}
                  <svg viewBox="0 0 50 54" width="28" height="30" aria-hidden="true">{on ? <Regalito x={0} y={0} /> : <circle cx="25" cy="24" r="7" fill="#C2DFB5" />}</svg>
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ height: 16 }} />
        <TituloBandeja id="mc-cuanto">{p.presupuestoTitulo}</TituloBandeja>
        <Fila role="radiogroup" aria-labelledby="mc-cuanto">
          {p.presupuestos.map(o => { const on = respuestas.presupuesto === o.id; return <Ficha key={o.id} role="radio" aria-checked={on} orilla={on} color={on ? C.amarillo : "#fff"} onClick={() => setResp({ presupuesto: on ? null : o.id })}>{o.label}</Ficha>; })}
        </Fila>
      </div>
    </>
  );
}
Cuando.fondo = "#E2F3DC";

const Renglon = ({ texto, detalle, etiqueta }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 14px", marginBottom: 9, borderRadius: 18, border: `2.4px solid ${C.linea}`, background: C.tarjeta }}>
    <span aria-hidden="true" style={{ width: 34, height: 34, boxSizing: "border-box", flexShrink: 0, borderRadius: "50%", border: `2.4px solid ${C.linea}`, background: "#fff" }} />
    <span style={{ minWidth: 0 }}>
      <span style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.2, overflowWrap: "anywhere" }}>{texto}</span>
      <span style={{ display: "block", color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{detalle}</span>
      <span style={{ display: "flex", alignItems: "center", gap: 6, color: C.fuerteTexto, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 13.5 }}><Corazon ancho={13} />{etiqueta}</span>
    </span>
  </div>
);
Cuando.Barra = ({ p, respuestas, config, nombrePareja }) => {
  const hoy = hoyClave(), etiqueta = config.portada.etiqueta;
  const regalo = regaloElegido(config.pantallas.pistas, config.pantallas.envuelve, respuestas);
  const elegido = typeof respuestas.dia === "number";
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <Ayuda>{p.ayuda}</Ayuda>
      <Renglon texto={conNombre(config.reto.texto, nombreO(nombrePareja))} detalle={config.reto.detalles().join(" · ")} etiqueta={etiqueta} />
      <div aria-live="polite">{regalo && elegido && <Renglon texto={textosRegalo(regalo).mision} etiqueta={etiqueta}
        detalle={config.mision.detalles({ dia: fechaDeDia(respuestas.dia, hoy), presupuesto: respuestas.presupuesto }, hoy).filter(Boolean).join(" · ")} />}</div>
      <Nota>{p.nota}</Nota>
    </>
  );
};
