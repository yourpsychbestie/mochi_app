// "Mi frasquito": las cosas bonitas que la persona escribió. Privado, solo lo ve su dueña/o.
import React from "react";
import { T, titleStyle, LockIcon, PhraseCard, LessonScreen } from "./ui";
import { RetoCard } from "./LessonFlow";
import { LECCION_PALABRAS } from "./leccion1.config";

export default function Frasquito({ frasquito = [], retos = [], onBack }) {
  const L = LECCION_PALABRAS;
  const canalLabel = id => L.pantallas.elige_una.canales.find(c => c.id === id)?.label || id;
  const pendientes = retos.filter(r => r.estado === "pendiente");
  return (
    <LessonScreen onCerrar={onBack}>
      <h1 style={{ ...titleStyle, fontSize: 28 }}>{L.checkin.frasquitoTitulo}</h1>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, color: T.text2, fontSize: 13, fontWeight: 700 }}>
        <LockIcon /> {L.pantallas.cosas_bonitas.privado}
      </div>
      {pendientes.map(r => (
        <div key={r.id} style={{ marginTop: 22 }}>
          <RetoCard titulo={L.pantallas.listo.retoTitulo} frase={r.frase} canal={canalLabel(r.canal)} />
        </div>
      ))}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22 }}>
        {[...frasquito].reverse().map(f => <PhraseCard key={f.id} texto={f.texto} />)}
      </div>
    </LessonScreen>
  );
}
