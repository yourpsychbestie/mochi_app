// Página de prueba: la primera pantalla (nombre y objetivo) de cada lección, tal como está en la app. ?l=semilla2 · ?l=de_escalation
import React from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import LenguajesSerie, { TODAS_SEMILLAS } from "../../src/lessons/LenguajesSerie";
import LessonCardWizard from "../../src/components/LessonCardWizard";
import { DAILY_LESSONS } from "../../src/content/lecciones";
import { OBJETIVOS } from "../../src/content/objetivos";

const nada = () => {};
const l = new URLSearchParams(location.search).get("l");
const semilla = TODAS_SEMILLAS.some(s => s.id === l);
createRoot(document.getElementById("raiz")).render(
  !l ? <ul>{Object.keys(OBJETIVOS).map(id => <li key={id}><a href={`?l=${id}`}>{id}</a></li>)}</ul>
  : semilla ? <LenguajesSerie semillaId={l} datos={{}} lessonsDone={{}} miRol="owner" rolPareja="partner" nombreYo="Ana" nombrePareja="Dani" claveLocal="prueba" onGuardarProgreso={nada} onCerrar={nada} onTerminarLeccion={nada} />
  : <div style={{ position: "fixed", inset: "8% 0 0" }}><LessonCardWizard lesson={DAILY_LESSONS.find(x => x.id === l)} onClose={nada} onComplete={nada} /></div>);
