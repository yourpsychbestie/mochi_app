// El final: los dos pandas con su cafecito, el mochi con brote en la barra y la misión en una nota.
import React from "react";
import { T } from "../../ui";
import { SemillaSVG } from "../../../components/SemillaSVG";
import { Encabezado } from "./Repisa";
import { C, Iman } from "./piezas";

export default function Sembrada({ p, mision }) {
  return (
    <>
      <img src="/onboarding/privado.webp" alt="" style={{ display: "block", width: "min(250px, 66vw)", margin: "0 auto 8px" }} />
      <Encabezado size={32}>{p.titulo}</Encabezado>
      {p.premio && <div style={{ textAlign: "center", color: "#2F6B45", fontSize: 18, fontWeight: 800, marginTop: 2 }}>{p.premio}</div>}
      {p.texto && <p style={{ textAlign: "center", fontSize: 15.5, fontWeight: 700, lineHeight: 1.4, margin: "4px 0 0" }}>{p.texto}</p>}
      {mision && (
        <div aria-live="polite" style={{ position: "relative", margin: "24px 6px 0", padding: "16px 16px 12px", background: "#FBE9A6", border: `2.5px solid ${C.linea}`, borderRadius: 6, transform: "rotate(-1deg)" }}>
          <span aria-hidden="true" style={{ position: "absolute", top: -11, left: "50%", marginLeft: -11 }}><Iman /></span>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#9A3057" }}>{p.planTitulo}</div>
          <div style={{ fontFamily: T.fontTitle, fontSize: 18, fontWeight: 800, lineHeight: 1.25 }}>{mision.texto}</div>
          {mision.detalle && <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>{mision.detalle}</div>}
        </div>
      )}
    </>
  );
}
Sembrada.sinPanda = true;
Sembrada.Barra = () => <SemillaSVG estado="recien" size={104} />;
