// Serie "Los 5 Lenguajes del Amor": portada de la serie → portada de la semilla → LessonFlow.
// Abre la primera semilla que la persona todavía no termina.
import React, { useState } from "react";
import { T, titleStyle, PrimaryButton, PandaArt, LessonScreen } from "./ui";
import LessonFlow from "./LessonFlow";
import MochiRespuestas from "./MochiRespuestas";
import { mochiSemilla } from "../logic/leccionFlow";
import { SERIE_LENGUAJES, LECCION_PALABRAS } from "./leccion1.config";
import { SEMILLA_TIEMPO } from "./semilla2.config";
import { SEMILLA_REGALOS } from "./semilla3.config";
import { SEMILLA_SERVICIO } from "./semilla4.config";
import { SEMILLA_CONTACTO } from "./semilla5.config";

export const SEMILLAS = [LECCION_PALABRAS, SEMILLA_TIEMPO, SEMILLA_REGALOS, SEMILLA_SERVICIO, SEMILLA_CONTACTO];

export const semillaActual = (datos) => SEMILLAS.find(s => !datos?.lecciones?.[s.id]) || SEMILLAS[SEMILLAS.length - 1];

// Cada semilla es su propia parada en el Camino. La no.1 conserva el id viejo
// ("love_languages") para no perder lo que ya estaba marcado como leído.
export const leccionCaminoId = s => (s.id === SEMILLAS[0].id ? "love_languages" : `love_languages_${s.id}`);
export const semillaDeLeccion = lessonId => SEMILLAS.find(s => leccionCaminoId(s) === lessonId) || null;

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

export default function LenguajesSerie({ datos, onGuardarProgreso, onGuardarFrasquito, onGuardarLibreta, onCrearReto, onCrearPlan, obtenerPlan, onCrearRetoRutina, onCrearAcuerdo, onTerminarLeccion, onCerrar, semillaId, vistaInicial,
  lessonsDone, miRol, rolPareja, nombreYo, nombrePareja }) {
  // Con semillaId se abre esa semilla (desde su parada del Camino); sin él, la primera pendiente
  const fija = semillaId ? SEMILLAS.find(s => s.id === semillaId) : null;
  const leccion = fija || semillaActual(datos);
  // Semilla con respuestas compartidas ya terminada, abierta desde el Camino → su mochi
  const verMochi = !!(fija && leccion.mochi && datos?.lecciones?.[leccion.id]);
  // La portada de la serie solo va antes de la Semilla no.1
  const [vista, setVista] = useState(vistaInicial || (verMochi ? "mochi" : leccion.id === SEMILLAS[0].id ? "serie" : "portada"));

  if (vista === "mochi") {
    return <MochiRespuestas config={leccion} mochi={mochiSemilla(lessonsDone?.[leccionCaminoId(leccion)], miRol, rolPareja)}
      nombreYo={nombreYo} nombrePareja={nombrePareja} onCerrar={onCerrar} />;
  }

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
      frasesIniciales={leccion.libreta ? datos?.[leccion.libreta] : undefined}
      onGuardarProgreso={prog => onGuardarProgreso(leccion.id, prog)}
      onGuardarFrasquito={onGuardarFrasquito}
      onCrearReto={onCrearReto}
      onCrearPlan={onCrearPlan}
      obtenerPlan={obtenerPlan}
      onGuardarLibreta={onGuardarLibreta}
      onCrearRetoRutina={onCrearRetoRutina}
      onCrearAcuerdo={onCrearAcuerdo}
      // "Terminar" regresa al Camino si la semilla se abrió desde su parada; si no, al inicio de la serie
      onTerminar={res => { onTerminarLeccion(leccion.id, res); if (fija) onCerrar(); else setVista("serie"); }}
      onCerrar={onCerrar}
    />
  );
}
