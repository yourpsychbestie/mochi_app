// Libreta privada de una semilla (libretaPistas, libretaServicio…): releer y editar después.
// Usa la misma pantalla de la libreta dentro de la semilla, sin barra de progreso.
import React, { useState } from "react";
import { LessonScreen } from "./ui";
import { ListaFrases } from "./LessonFlow";
import { textoListo } from "../logic/leccionFlow";

export default function Libreta({ p, frases = [], onGuardar, onBack }) {
  const [lista, setLista] = useState(frases);
  const cambiar = nueva => {
    setLista(nueva);
    onGuardar(nueva.filter(f => textoListo(f.texto)));
  };
  return (
    <LessonScreen onCerrar={onBack}>
      <ListaFrases p={p} frases={lista} setFrases={cambiar} />
    </LessonScreen>
  );
}
