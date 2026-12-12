// "Ver las respuestas de mi pareja" de una semilla, con la mecánica del mochi:
// cada quien pone su mitad al terminar la semilla; las respuestas solo se abren
// cuando los dos la terminaron. Reutilizable por cualquier semilla con `compartir` y `mochi` en su config.
// Solo muestra las pantallas de opciones cuyo campo está en `compartir` (nunca las privadas).
// Con `mochi.secciones` (semilla TCC) muestra esos campos de texto, solo de quien eligió compartirlos.
import React from "react";
import { T, titleStyle, PrimaryButton, LessonScreen } from "./ui";
import { MochiSVG } from "../components/MochiSVG";
import { opcionesElegidas, textoListo } from "../logic/leccionFlow";

const conNombre = (t, pareja) => String(t || "").replace("{pareja}", pareja);

function Respuesta({ nombre, lado, texto, color }) {
  return (
    <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "12px 16px", textAlign: "left", animation: `mlIn ${T.anim}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <MochiSVG left={lado === "izq"} right={lado === "der"} showMissing={false} color={color} size={26} weight={9} />
        <span style={{ color: T.text2, fontSize: 12.5, fontWeight: 800 }}>{nombre}</span>
      </div>
      <div style={{ color: T.text, fontSize: 15.5, fontWeight: 800, lineHeight: 1.4, marginTop: 4, whiteSpace: "pre-line" }}>{texto}</div>
    </div>
  );
}

export default function MochiRespuestas({ config, mochi, nombreYo, nombrePareja, onCerrar }) {
  const m = config.mochi;
  const { mia, suya, abierto } = mochi;
  const color = m.color || "lavanda";
  const preguntas = m.secciones || Object.values(config.pantallas)
    .filter(p => (p.tipo === "opciones" || p.tipo === "opcion_grande") && (config.compartir || []).includes(p.campo));
  const texto = (p, resp) => {
    if (m.secciones) {
      const v = resp?.[p.campo];
      return (Array.isArray(v) ? v : [v]).filter(textoListo).join("\n");
    }
    return opcionesElegidas(p, resp || {}).map(o => o.label).join(" · ");
  };
  const estado = abierto ? m.abierto : mia ? conNombre(m.esperando, nombrePareja) : suya ? conNombre(m.parejaLista, nombrePareja) : m.vacio;

  return (
    <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton>}>
      <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800 }}>{config.portada.etiqueta}</div>
      <h1 style={{ ...titleStyle, fontSize: 30, marginTop: 4 }}>{config.portada.titulo}</h1>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <MochiSVG left={!!mia} right={!!suya} color={color} expression={abierto ? "feliz" : "contento"} size={150} title={estado || config.portada.titulo} />
      </div>
      {estado && <p aria-live="polite" style={{ textAlign: "center", color: T.text2, fontSize: 14.5, fontWeight: 700, lineHeight: 1.45, margin: "14px 0 0" }}>{estado}</p>}

      {abierto && preguntas.map(p => {
        // Quien no compartió ese campo no aparece; si nadie lo compartió, la sección no se muestra
        const filas = [[nombreYo, "izq", texto(p, mia)], [nombrePareja, "der", texto(p, suya)]].filter(([, , t]) => !m.secciones || t);
        if (!filas.length) return null;
        return (
          <section key={p.campo} aria-label={p.titulo} style={{ marginTop: 26 }}>
            <h2 style={{ ...titleStyle, fontSize: 20, textAlign: "left" }}>{p.titulo}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
              {filas.map(([nombre, lado, t]) => <Respuesta key={lado} nombre={nombre} lado={lado} texto={t} color={color} />)}
            </div>
          </section>
        );
      })}
    </LessonScreen>
  );
}
