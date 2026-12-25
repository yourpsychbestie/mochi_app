// Semilla terminada y totalmente privada (Semilla no.10), al volver a abrirla: sin mochi compartido.
// La vista la dibuja su mundo (`Casos`); aquí vive lo que hace: "Investigar otra idea" repite las pantallas de config.repetir
// con el mismo motor y guarda cada caso con su fecha, y los casos se pueden borrar uno por uno.
// Todo se lee de los datos privados de la persona (`mias`) y los cambios se guardan con `onActualizar`.
import React, { useMemo, useState } from "react";
import LessonFlow from "../LessonFlow";
import { mundoDe } from "../mundos";

// Las pantallas de `config.repetir` como un recorrido corto: la última termina y guarda `config.resultadoRepetir`
export function configRepetir(config) {
  const ids = config.repetir;
  const pantallas = Object.fromEntries(ids.map((id, i) => [id, { ...config.pantallas[id], ...(i === ids.length - 1 ? { fin: true, siguiente: null } : {}) }]));
  return { ...config, inicio: ids[0], pantallas, resultado: config.resultadoRepetir };
}

export default function SemillaCompletadaPrivada({ config, mias, progreso, repetirAlAbrir = false, onOtraVez, onGuardarProgreso, onActualizar, onCerrar }) {
  const { lista } = config.completada;
  // Con un recorrido a medias, al tocar el botón se retoma donde iba
  const [repitiendo, setRepitiendo] = useState(repetirAlAbrir);
  const sub = useMemo(() => configRepetir(config), [config]);
  const casos = mias[lista] || [];

  if (repitiendo) {
    return (
      <LessonFlow key="repetir" config={sub} guardado={progreso}
        onGuardarProgreso={onGuardarProgreso}
        onTerminar={res => { onActualizar({ [lista]: [...casos, res] }); onGuardarProgreso(null); setRepitiendo(false); }}
        onAtrasInicio={() => setRepitiendo(false)}
        onCerrar={onCerrar} />
    );
  }

  const { Casos } = mundoDe(config);
  return <Casos config={config} casos={[...casos].sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0))}
    onBorrar={x => onActualizar({ [lista]: casos.filter(y => y !== x) })} onRepetir={() => setRepitiendo(true)} onOtraVez={onOtraVez} onCerrar={onCerrar} />;
}
