// La primera pantalla de una lección: su nombre en grande (con el dibujo de la lección) y su objetivo.
import React from "react";
import { T, titleStyle, PandaArt, LessonScreen, PrimaryButton } from "../ui";
import { OBJETIVO_TITULO, EMPEZAR } from "../../content/objetivos";

// Agranda el título que dibuja cada mundo en su portada
export const CSS_PRESENTA = `.ml-presenta h1 { font-size: clamp(30px, 10vw, 40px) !important; line-height: 1.08 !important; padding: 12px 6px 6px; text-wrap: balance; }
@media (max-height: 640px) { .ml-presenta .md-clava img { max-height: 15vh !important; } } /* en teléfonos bajitos, que el objetivo se lea completo */`;

export const Objetivo = ({ texto }) => (
  <section style={{ textAlign: "center", padding: "8px 6px 14px" }}>
    <h2 style={{ ...titleStyle, fontSize: 19, color: T.pinkTexto }}>{OBJETIVO_TITULO}</h2>
    <p style={{ margin: "4px 0 0", fontFamily: T.font, fontSize: 21, fontWeight: 800, lineHeight: 1.35, color: "#3F2F5A", textWrap: "balance" }}>{texto}</p>
  </section>
);

// Las lecciones que todavía no son semilla no tienen mundo: el dibujo de su primera tarjeta
export function InicioLeccion({ nombre, objetivo, imagen, onEmpezar, onCerrar }) {
  return (
    <LessonScreen onCerrar={onCerrar} centrado boton={<PrimaryButton onClick={onEmpezar}>{EMPEZAR}</PrimaryButton>}>
      <div className="ml-presenta">
        <style>{CSS_PRESENTA}</style>
        <h1 style={titleStyle}>{nombre}</h1>
        <div style={{ margin: "2vh 0 2.5vh", mixBlendMode: "multiply" }}><PandaArt img={imagen} maxH="23vh" /></div>
        <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 22, padding: "8px 12px" }}><Objetivo texto={objetivo} /></div>
      </div>
    </LessonScreen>
  );
}
