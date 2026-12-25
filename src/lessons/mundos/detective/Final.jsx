import React from "react";
import { ahoraVeo, cambio, habitoElegido } from "../../../logic/detective";
import { TituloBandeja } from "../jacaranda/base";
import { Alfiler, C, Encabezado, letra, Nubecita, PANDA, Papel, Tablero } from "./base";

export default function Final({ p, respuestas, config }) {
  const dif = cambio(respuestas.intensidadAntes, respuestas.intensidadDespues);
  const lados = [
    [p.antes, "enojo", respuestas.pensamiento, "#E5E1EA"],
    [p.ahora, respuestas.tipo === "malentendido" ? "calma" : "duda", ahoraVeo(config.pantallas.cierre, respuestas), C.rosaClaro],
  ];
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "8px 0 16px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
        <img src={PANDA("celebrando")} alt="" className="md-panda" style={{ display: "block", margin: "0 auto", maxWidth: "64%", maxHeight: 168, objectFit: "contain" }} />
        <Tablero style={{ padding: "18px 10px 12px" }}>
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <span aria-hidden="true" style={{ position: "absolute", left: "24%", right: "24%", top: -3, height: 4, background: C.hilo, zIndex: 1 }} />
            {lados.map(([t, animo, texto, color]) => (
              <Papel key={t} color={color} className="md-clava" style={{ minHeight: 132, padding: "12px 8px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: 7, textAlign: "center" }}>
                <Alfiler />
                <span style={{ color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{t}</span><Nubecita animo={animo} ancho={56} />
                <span style={{ flex: 1, display: "grid", placeItems: "center", maxWidth: "100%", ...letra, fontSize: String(texto).length > 40 ? 14.5 : 17, lineHeight: 1.2, overflowWrap: "anywhere" }}>{texto}</span>
              </Papel>
            ))}
            {dif && <span style={{ position: "absolute", left: "50%", bottom: -9, transform: "translateX(-50%)", padding: "3px 22px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: C.amarillo, whiteSpace: "nowrap", ...letra, fontSize: 15.5 }}>{dif}</span>}
          </div>
        </Tablero>
      </div>
    </>
  );
}
Final.fondo = C.menta;
Final.Barra = ({ p, respuestas, config, yaHecha }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <div style={{ padding: "12px 14px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: C.verde, textAlign: "center", ...letra, fontSize: 17, lineHeight: 1.2 }}>{habitoElegido(config.pantallas.rutina, respuestas).texto}</div>
    {!yaHecha && <p style={{ margin: "10px 0 0", textAlign: "center", color: C.tinta2, fontSize: 15, fontWeight: 700 }}>{p.premio.replace("{n}", config.bambu)}</p>}
  </>
);
