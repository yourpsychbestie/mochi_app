// Página de prueba del Diario (solo con el servidor de desarrollo; no entra en la app publicada).
// No usa cuenta ni internet. ?p=vacia | pocas | muchas | detective
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import Diario from "../../src/components/Diario";

const p = new URLSearchParams(location.search).get("p") || "pocas";
const hace = d => new Date(Date.now() - d * 86400000).toISOString();
const E = ["alegria", "cansancio", "calma", "ansiedad", "enojo", "calma", "alegria", "tristeza"];
const una = (d, i) => ({ id: `e${i}`, ts: hace(d), type: "hoy", emocion: E[i % 8], prompts: { q1: `Día número ${i}: no me contestó en toda la tarde y me hice mil historias.` } });
const lista = p === "vacia" || p === "detective" ? [] : p === "muchas"
  ? Array.from({ length: 22 }, (_, i) => una((22 - i) / 24, i))
  : [...Array.from({ length: 7 }, (_, i) => una((8 - i), i)), una(40, 7), { id: "vieja", ts: hace(9), type: "abcd", prompts: { a: "Entrada de antes, sin emoción", d: "Otra mirada" } }, { id: "rara", type: "hoy", prompts: { q1: "Sin fecha" } }];

function Prueba() {
  const [entries, setEntries] = useState(Object.fromEntries(lista.map(e => [e.id, e])));
  window.__entradas = entries;
  return <Diario entries={entries} user={{ uid: "yo" }} semillasHechas={["semilla10"]} initialType={p === "detective" ? "detective" : null}
    onSave={e => setEntries(x => ({ ...x, [e.id]: e }))} onBack={() => { document.title = "volvió"; }} />;
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
