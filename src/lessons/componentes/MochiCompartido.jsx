// El mochi se junta dentro de un paso: las dos respuestas, solo cuando los dos contestaron esa pregunta
// (ver suyaVisible en leccionFlow). Las mismas piezas se usan en la semilla completada.
import React from "react";
import { T, titleStyle, Chip, PandaArt } from "../ui";
import { MochiSVG } from "../../components/MochiSVG";
import { Titulo, conNombre } from "./base";
import TarjetaRetro from "./TarjetaRetro";
import PlanJunto from "./PlanJunto";
import { elegirPalabra } from "../../logic/semilla12";
import { FilasJuntas } from "./Autoevaluar";
import { opcionesElegidas, textoListo, compararFilas } from "../../logic/leccionFlow";

const tarjeta = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "12px 16px", textAlign: "left", marginTop: 10 };

function Respuesta({ titulo, texto, rosa }) {
  return (
    <div style={{ ...tarjeta, ...(rosa ? { background: T.pinkBg, borderColor: T.pink } : {}) }}>
      <div style={{ color: T.text2, fontSize: 12.5, fontWeight: 800 }}>{titulo}</div>
      <div style={{ color: T.text, fontSize: 15.5, fontWeight: 800, lineHeight: 1.4, marginTop: 4, overflowWrap: "anywhere" }}>{texto}</div>
    </div>
  );
}

// Dos niveles de una Escala lado a lado. Sin `suya`, solo se ve la mitad propia.
export function EscalasJuntas({ p, mia, suya, nombreYo, nombrePareja }) {
  const n = p.niveles.length;
  const columna = (nombre, v) => v && (
    <div role="img" aria-label={[`${nombre}: ${v} de ${n}`, v === 1 ? p.extremos[0] : v === n ? p.extremos[1] : null].filter(Boolean).join(". ")}
      style={{ ...tarjeta, flex: "1 1 0", maxWidth: 170, minWidth: 0, textAlign: "center", boxSizing: "border-box" }}>
      <div style={{ color: T.text2, fontSize: 13.5, fontWeight: 800, marginBottom: 8, overflowWrap: "anywhere" }}>{nombre}</div>
      {typeof p.niveles[v - 1] === "string" ? <span style={{ fontSize: 48 }}>{p.niveles[v - 1]}</span> : <PandaArt key={v} img={p.niveles[v - 1]} respaldo={<span style={{ fontSize: 40, fontWeight: 800, color: T.text }}>{v}</span>} />}
    </div>
  );
  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>{columna(nombreYo, mia)}{columna(nombrePareja, suya)}</div>
      {mia && suya && p.mochi?.retro && <TarjetaRetro texto={p.mochi.retro(mia, suya)} />}
    </>
  );
}

// Un mapa del amor: la respuesta de la pareja junto a lo que adivinó, y "Le atiné" / "Ahora ya sé" (sin puntos)
export function MapaJunto({ p, mio = {}, suya, nombrePareja, onAtine }) {
  const adivino = textoListo(mio.adivinanza);
  return (
    <>
      {suya !== null && <Respuesta rosa titulo={nombrePareja} texto={suya} />}
      {adivino && <Respuesta titulo={conNombre(p.adivinanza, nombrePareja)} texto={mio.adivinanza} />}
      <Respuesta titulo={p.tuRespuesta} texto={mio.mia} />
      {suya !== null && adivino && (
        <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {p.atine.map(o => <Chip key={o.label} label={o.label} role="radio" estirar selected={mio.atine === o.valor} onClick={() => onAtine(o.valor)} />)}
        </div>
      )}
    </>
  );
}

export default function MochiCompartido({ p, respuestas, setResp, suya, nombreYo, nombrePareja }) {
  let cuerpo, titulo = p.mochi.titulo || p.titulo;
  if (p.tipo === "escala") cuerpo = <EscalasJuntas p={p} mia={respuestas[p.campo]} suya={suya} nombreYo={nombreYo} nombrePareja={nombrePareja} />;
  else if (p.tipo === "mapa") {
    const todas = respuestas[p.campo];
    cuerpo = <MapaJunto p={p} mio={todas[p.clave]} suya={suya} nombrePareja={nombrePareja}
      onAtine={atine => setResp({ [p.campo]: { ...todas, [p.clave]: { ...todas[p.clave], atine } } })} />;
  } else if (p.tipo === "autoevaluar") {
    titulo = p.mochi.conteo(compararFilas(p, respuestas[p.campo], suya).n);
    cuerpo = <FilasJuntas p={p} mia={respuestas[p.campo]} suya={suya} nombreYo={nombreYo} nombrePareja={nombrePareja} />;
  } else if (p.tipo === "elegir_y_escribir") {
    // Semilla no.12: el plan de emergencia de los dos y "Nuestra palabra" (tocar una la elige)
    cuerpo = <PlanJunto p={p} mias={respuestas} suya={suya} nombreYo={nombreYo} nombrePareja={nombrePareja}
      onElegir={t => setResp(elegirPalabra(t))} />;
  } else cuerpo = opcionesElegidas(p, { [p.campo]: suya }).map(o => (
    <div key={o.id} style={{ ...tarjeta, background: T.pinkBg, borderColor: T.pink, ...titleStyle, fontSize: 17 }}>{o.label}</div>
  ));
  return (
    <>
      <div style={{ display: "flex", justifyContent: "center" }}><MochiSVG color="lavanda" expression="feliz" size={110} title="" /></div>
      <Titulo size={24} style={{ margin: "14px 0 8px" }}>{conNombre(titulo, nombrePareja)}</Titulo>
      {cuerpo}
      {/* Semilla no.13: una tarjeta fija debajo de las respuestas juntas */}
      {p.mochi.retroTexto && <TarjetaRetro texto={p.mochi.retroTexto} />}
    </>
  );
}
