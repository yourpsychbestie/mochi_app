// Serie "Los 5 Lenguajes del Amor": portada de la serie → portada de la semilla → LessonFlow.
// Abre la primera semilla que la persona todavía no termina.
import React, { useState } from "react";
import { T, titleStyle, PrimaryButton, PandaArt, LessonScreen } from "./ui";
import LessonFlow from "./LessonFlow";
import { SERIE_LENGUAJES, LECCION_PALABRAS } from "./leccion1.config";
import { SEMILLA_TIEMPO } from "./semilla2.config";

export const SEMILLAS = [LECCION_PALABRAS, SEMILLA_TIEMPO];

export const semillaActual = (datos) => SEMILLAS.find(s => !datos?.lecciones?.[s.id]) || SEMILLAS[SEMILLAS.length - 1];

export function PortadaSemilla({ p, onEmpezar, onCerrar }) {
  const encabezado = (
    <>
      <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 28 }}>{p.etiqueta}</div>
      <h1 style={{ ...titleStyle, fontSize: 34, marginTop: 6 }}>{p.titulo}</h1>
      <p style={{ textAlign: "center", color: T.text, fontSize: 17, fontWeight: 600, lineHeight: 1.5, margin: "22px 0 0" }}>{p.texto}</p>
    </>
  );
  // Diseño de la Semilla no.2 en adelante: botón debajo del texto y pandas abajo
  if (p.botonArriba) {
    return (
      <LessonScreen onCerrar={onCerrar}>
        {encabezado}
        <div style={{ marginTop: 44 }}><PrimaryButton onClick={onEmpezar}>{p.boton}</PrimaryButton></div>
        <div style={{ marginTop: 36 }}><PandaArt img={p.imagen} /></div>
      </LessonScreen>
    );
  }
  return (
    <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton onClick={onEmpezar}>{p.boton}</PrimaryButton>}>
      {encabezado}
      <div style={{ marginTop: 40 }}><PandaArt img={p.imagen} /></div>
    </LessonScreen>
  );
}

export default function LenguajesSerie({ datos, onGuardarProgreso, onGuardarFrasquito, onCrearReto, onCrearPlan, obtenerPlan, onTerminarLeccion, onCerrar, vistaInicial = "serie" }) {
  const [vista, setVista] = useState(vistaInicial);
  const leccion = semillaActual(datos);

  if (vista === "serie") {
    const s = SERIE_LENGUAJES;
    return (
      <LessonScreen onCerrar={onCerrar} centrado boton={<PrimaryButton onClick={() => setVista("portada")}>{s.boton}</PrimaryButton>}>
        <h1 style={{ ...titleStyle, fontSize: 38, lineHeight: 1.1 }}>{s.titulo}</h1>
        <p style={{ textAlign: "center", color: T.text, fontSize: 17, fontWeight: 600, margin: "18px 0 0" }}>{s.subtitulo}</p>
        <div style={{ marginTop: 36 }}><PandaArt img={s.imagen} /></div>
      </LessonScreen>
    );
  }

  if (vista === "portada") {
    return <PortadaSemilla p={leccion.portada} onEmpezar={() => setVista("flujo")} onCerrar={onCerrar} />;
  }

  return (
    <LessonFlow
      key={leccion.id}
      config={leccion}
      guardado={datos?.progreso?.[leccion.id]}
      onGuardarProgreso={prog => onGuardarProgreso(leccion.id, prog)}
      onGuardarFrasquito={onGuardarFrasquito}
      onCrearReto={onCrearReto}
      onCrearPlan={onCrearPlan}
      obtenerPlan={obtenerPlan}
      // "Terminar" vuelve al inicio de las semillas
      onTerminar={res => { onTerminarLeccion(leccion.id, res); setVista("serie"); }}
      onCerrar={onCerrar}
    />
  );
}
