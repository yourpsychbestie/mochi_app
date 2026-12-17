// Semilla terminada y totalmente privada (Semilla no.10), al volver a abrirla: sin mochi compartido.
// Muestra sus respuestas (completada.propias), "Investigar otro pensamiento" (repite las pantallas de config.repetir
// con el mismo motor y guarda cada investigación con su fecha) y la lista de investigaciones, que se pueden borrar una por una.
// Todo se lee de los datos privados de la persona (`mias`) y los cambios se guardan con `onActualizar`.
import React, { useMemo, useState } from "react";
import { T, titleStyle, PrimaryButton, SecondaryButton, LessonScreen } from "../ui";
import LessonFlow from "../LessonFlow";
import { NotaPrivada } from "./base";
import { textoRespuesta } from "./SemillaCompletada";
import { textoListo } from "../../logic/leccionFlow";

const tarjeta = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "14px 16px", color: T.text, fontSize: 15.5, fontWeight: 800, lineHeight: 1.4, marginTop: 10 };
const h2 = { ...titleStyle, fontSize: 20, textAlign: "left" };
const etiqueta = t => (textoListo(t) ? t : undefined);

// Las pantallas de `config.repetir` como un recorrido corto: pasos 1..n, la última termina y guarda `config.resultadoRepetir`
export function configRepetir(config) {
  const ids = config.repetir;
  const pasos = [...new Set(ids.map(id => config.pantallas[id].paso))];
  const pantallas = Object.fromEntries(ids.map((id, i) => {
    const p = config.pantallas[id];
    const ultima = i === ids.length - 1;
    return [id, { ...p, paso: pasos.indexOf(p.paso) + 1, ...(ultima ? { fin: true, siguiente: null } : {}) }];
  }));
  return { ...config, inicio: ids[0], totalPasos: pasos.length, pantallas, resultado: config.resultadoRepetir };
}

function Investigacion({ inv, pantallas, c, onBorrar }) {
  const [abierta, setAbierta] = useState(false);
  const fecha = new Date(inv.fecha).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
  const intensidad = [inv.intensidadAntes, inv.intensidadDespues].filter(x => x != null).join(" → ");
  // completada.detalle = [[campo de la investigación, pantalla de donde sale su pregunta]]; completada.tipo = pantalla de "¿Qué fue esto?"
  const pTipo = pantallas[c.tipo];
  const tipo = pTipo?.opciones.find(o => o.id === inv[pTipo.campo])?.label;
  const respuestas = c.detalle.map(([campo, id]) => [pantallas[id].titulo, inv[campo]]).filter(([, t]) => textoListo(t));
  return (
    <li style={{ ...tarjeta, display: "flex", gap: 8, alignItems: "flex-start" }}>
      <button type="button" onClick={() => setAbierta(!abierta)} aria-expanded={abierta} aria-label={etiqueta(c.ver) && `${c.ver}: ${inv.pensamiento}`}
        style={{ flex: 1, minWidth: 0, minHeight: 44, padding: 0, border: "none", background: "transparent", textAlign: "left", color: T.text, cursor: "pointer", fontFamily: T.font }}>
        <div style={{ color: T.text2, fontSize: 13, fontWeight: 800 }}>{fecha}</div>
        <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.35, marginTop: 2, overflowWrap: "anywhere" }}>{inv.pensamiento}</div>
        {intensidad && <div style={{ color: T.pinkTexto, fontSize: 15, fontWeight: 800, marginTop: 4 }}>{intensidad}</div>}
        {abierta && (
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8, animation: `mlIn ${T.anim}` }}>
            {respuestas.map(([q, t]) => (
              <div key={q}>
                <div style={{ color: T.text2, fontSize: 13, fontWeight: 800 }}>{q}</div>
                <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{t}</div>
              </div>
            ))}
            {tipo && (
              <div>
                <div style={{ color: T.text2, fontSize: 13, fontWeight: 800 }}>{pTipo.titulo}</div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{tipo}</div>
              </div>
            )}
          </div>
        )}
      </button>
      <button type="button" className="ml-press" onClick={onBorrar} aria-label={etiqueta(c.borrar) && `${c.borrar}: ${inv.pensamiento}`}
        style={{ width: 44, height: 44, flexShrink: 0, border: "none", background: "transparent", color: T.text2, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
        </svg>
      </button>
    </li>
  );
}

export default function SemillaCompletadaPrivada({ config, mias, progreso, onGuardarProgreso, onActualizar, onCerrar }) {
  const { completada: c, pantallas } = config;
  // Con un recorrido a medias, al tocar el botón se retoma donde iba
  const [repitiendo, setRepitiendo] = useState(false);
  const sub = useMemo(() => configRepetir(config), [config]);
  const investigaciones = mias[c.lista] || [];
  const propias = c.propias.map(id => [pantallas[id], textoRespuesta(pantallas[id], mias)]).filter(([, t]) => t);

  if (repitiendo) {
    return (
      <LessonFlow key="repetir" config={sub} guardado={progreso}
        onGuardarProgreso={onGuardarProgreso}
        onTerminar={res => { onActualizar({ [c.lista]: [...investigaciones, res] }); onGuardarProgreso(null); setRepitiendo(false); }}
        onAtrasInicio={() => setRepitiendo(false)}
        onCerrar={onCerrar} />
    );
  }

  const borrar = inv => onActualizar({ [c.lista]: investigaciones.filter(x => x !== inv) });
  const ordenadas = [...investigaciones].sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0));

  return (
    <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton onClick={onCerrar}>{c.boton}</PrimaryButton>}>
      <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800 }}>{config.portada.etiqueta}</div>
      <h1 style={{ ...titleStyle, fontSize: 30, marginTop: 4 }}>{config.portada.titulo}</h1>
      <NotaPrivada>{c.nota}</NotaPrivada>

      <SecondaryButton onClick={() => setRepitiendo(true)} style={{ marginTop: 24, flexShrink: 0, minHeight: 56 }}>{c.repetir}</SecondaryButton>

      {ordenadas.length > 0 && (
        <section style={{ marginTop: 26 }}>
          {textoListo(c.investigacionesTitulo) && <h2 style={h2}>{c.investigacionesTitulo}</h2>}
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {ordenadas.map(inv => <Investigacion key={inv.fecha} inv={inv} pantallas={pantallas} c={c} onBorrar={() => borrar(inv)} />)}
          </ul>
        </section>
      )}

      {propias.map(([p, t]) => (
        <section key={p.campo} style={{ marginTop: 26 }}>
          <h2 style={h2}>{p.titulo}</h2>
          <div style={{ ...tarjeta, whiteSpace: "pre-line" }}>{t}</div>
        </section>
      ))}
    </LessonScreen>
  );
}
