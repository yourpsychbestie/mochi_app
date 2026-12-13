// Semilla terminada, al volver a abrirla: el mochi con lo que compartió la pareja (solo cuando los dos terminaron),
// "Para platicar" y las respuestas propias. Las privadas se leen de los datos de esta persona (`mias`),
// nunca del documento compartido. Config: completada = { bloques, platicar, propias, notaPrivada, notaCompartida }.
import React from "react";
import { T, titleStyle, PrimaryButton, LessonScreen } from "../ui";
import { MochiSVG } from "../../components/MochiSVG";
import { NotaPrivada } from "./base";
import { opcionesElegidas, textoListo, valor } from "../../logic/leccionFlow";

const conNombre = (t, pareja) => String(t || "").replace("{pareja}", pareja);
const tarjeta = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "14px 16px", color: T.text, fontSize: 15.5, fontWeight: 800, lineHeight: 1.4, marginTop: 10 };
const h2 = { ...titleStyle, fontSize: 20, textAlign: "left" };

// Respuesta de una pantalla como texto; null si la saltó
export function textoRespuesta(p, r = {}) {
  const v = r[p.campo];
  if (p.tipo === "escala") return v ? `${p.niveles[v - 1]} ${v === 1 ? p.extremos[0] : v === p.niveles.length ? p.extremos[1] : ""}`.trim() : null;
  if (p.tipo === "elegir_una") return p.opciones.find(o => o.id === v)?.label || null;
  if (p.tipo === "escribir") return textoListo(v?.texto) ? v.texto : null;
  return opcionesElegidas(p, r).map(o => o.label).join(" · ") || null;
}

export default function SemillaCompletada({ config, mias, mochi, nombrePareja, onCerrar }) {
  const { completada: c, mochi: m, pantallas } = config;
  const { mia, suya, abierto } = mochi;
  const estado = abierto ? "" : conNombre(m.esperando, nombrePareja);
  const compartidos = valor(config.compartir, mias) || [];
  const bloques = abierto ? c.bloques.map(b => [b, textoRespuesta(pantallas[b.pantalla], suya)]).filter(([, t]) => t) : [];
  const propias = c.propias.map(id => [pantallas[id], textoRespuesta(pantallas[id], mias)]).filter(([, t]) => t);

  return (
    <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton>}>
      <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800 }}>{config.portada.etiqueta}</div>
      <h1 style={{ ...titleStyle, fontSize: 30, marginTop: 4 }}>{config.portada.titulo}</h1>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <MochiSVG left={!!mia} right={!!suya && abierto} color="lavanda" expression={abierto ? "feliz" : "contento"} size={140} title={estado || config.portada.titulo} />
      </div>
      {estado && <p aria-live="polite" style={{ textAlign: "center", color: T.text2, fontSize: 14.5, fontWeight: 700, margin: "14px 0 0" }}>{estado}</p>}

      {bloques.map(([b, t]) => (
        <section key={b.pantalla} style={{ marginTop: 26 }}>
          <h2 style={h2}>{conNombre(b.titulo, nombrePareja)}</h2>
          <div style={{ ...tarjeta, background: T.pinkBg, borderColor: T.pink, whiteSpace: "pre-line" }}>{t}</div>
        </section>
      ))}

      <section style={{ marginTop: 26 }}>
        <h2 style={h2}>{c.platicar.titulo}</h2>
        {c.platicar.preguntas.map(q => <div key={q} style={tarjeta}>{q}</div>)}
      </section>

      {propias.map(([p, t]) => (
        <section key={p.campo} style={{ marginTop: 26 }}>
          <h2 style={h2}>{p.titulo}</h2>
          <div style={{ ...tarjeta, whiteSpace: "pre-line" }}>{t}</div>
          {!compartidos.includes(p.campo) && <NotaPrivada>{c.notaPrivada}</NotaPrivada>}
        </section>
      ))}
    </LessonScreen>
  );
}
