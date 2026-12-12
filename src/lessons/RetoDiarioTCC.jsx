// Reto de 7 días de la semilla TCC, en la rutina personal. Todo es privado.
// Cada día: versión corta de las pantallas 5 y 7 (pensamiento + intensidad → tres alternativas + intensidad).
// ResumenRetoDiario: al terminar los 7 días, el promedio antes y después (solo para la persona).
import React, { useState } from "react";
import { T, LESSON_CSS, PrimaryButton, LessonScreen, PlanCard } from "./ui";
import { PantallaPensamiento, PantallaAlternativas } from "./PantallasTCC";
import { puedeContinuar, conMedidor, alternativasListas, promedioDiario } from "../logic/leccionFlow";

const PASOS = ["pensamiento", "alternativas"];

export default function RetoDiarioTCC({ config, onGuardar, onCerrar }) {
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const p = config.pantallas[PASOS[paso]];
  const setResp = patch => setRespuestas(r => ({ ...r, ...patch }));
  const habilitado = puedeContinuar(p, { respuestas });

  const continuar = () => {
    if (!habilitado) return;
    const r = conMedidor(p, respuestas);
    setRespuestas(r);
    if (paso < PASOS.length - 1) { setPaso(paso + 1); return; }
    onGuardar({
      pensamiento: r.pensamiento.trim(),
      intensidadAntes: r.intensidadAntes,
      alternativas: alternativasListas(r.alternativas),
      intensidadDespues: r.intensidadDespues,
      creadoEn: new Date().toISOString(),
    });
  };

  const Pantalla = paso === 0 ? PantallaPensamiento : PantallaAlternativas;
  return (
    <LessonScreen paso={paso + 1} total={PASOS.length} onCerrar={onCerrar}
      boton={<PrimaryButton onClick={continuar} disabled={!habilitado}>{p.boton}</PrimaryButton>}>
      <div key={paso} style={{ animation: `mlIn ${T.anim}` }}>
        <Pantalla p={p} respuestas={respuestas} setResp={setResp} />
      </div>
    </LessonScreen>
  );
}

// Tarjeta en la rutina cuando pasaron los 7 días
export function ResumenRetoDiario({ config, reto, onTerminar }) {
  const prom = promedioDiario(reto);
  const listo = config.pantallas.listo;
  return (
    <div className="mochi-lesson" style={{ fontFamily: T.font }}>
      <style>{LESSON_CSS}</style>
      <PlanCard titulo={listo.planTitulo} texto={reto.texto} detalles={listo.planDetalles} />
      {prom && (
        <div aria-live="polite" style={{ marginTop: 10, textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800 }}>
          Antes: {prom.antes} → Ahora: {prom.despues}
        </div>
      )}
      <div style={{ marginTop: 12 }}><PrimaryButton onClick={onTerminar}>{config.checkinRutina.boton}</PrimaryButton></div>
    </div>
  );
}
