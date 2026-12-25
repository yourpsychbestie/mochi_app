// Semilla terminada, al volver a abrirla: el mochi con lo que compartió la pareja (solo cuando los dos terminaron),
// "Para platicar" y las respuestas propias. Las privadas se leen de los datos de esta persona (`mias`),
// nunca del documento compartido. Config: completada = { bloques, platicar, propias, notaPrivada, notaCompartida }.
// Opcionales (Semilla no.8): `saldo` = { pantalla, botonHoy, historial } muestra las dos escalas y deja volver a
// contestar solo ese paso; `horas` = { pantalla, botonHoy, historial, anterior } hace lo mismo con un paso "autoevaluar" (Semilla no.9);
// `mapas` = pantallas de tipo "mapa". Los cambios se guardan con `onActualizar`.
// `practicar` = { boton, inicio, pantallas } (Semilla no.11): repite unas pantallas de la semilla cuando quiera. No guarda nada
// en la cuenta: lo que haya que guardar lo hace cada pantalla con `alContinuar` (la defusión, solo en este teléfono).
// Semilla no.12: `plan` = { pantalla } muestra el plan de emergencia de los dos y deja cambiar "Nuestra palabra";
// `practicar.arriba` pone el botón justo debajo del plan; `consulta` = [{ titulo, subtitulo, letras }] tarjetas para consultar.
// Semilla no.14: `ventanitas` = { titulo, …, abrir: { boton, inicio, pantallas } } muestra "Mis ventanitas" y deja abrir
// otra con la pantalla del paso 5. La lista viene de la prop `ventanitas` ({ lista, puedeEnviar, onGuardar, onOcultar }).
// Semilla no.13: `mensajes` ={ titulo, dicho, editar, borrar, guardar, cancelar, armar: { boton, inicio, pantallas } } muestra
// "Mis mensajes" (privados) y deja armar otro con las pantallas del constructor; el nuevo se agrega a mias.mensajes.
import React, { useState } from "react";
import { T, titleStyle, PrimaryButton, SecondaryButton, LessonScreen } from "../ui";
import { MochiSVG } from "../../components/MochiSVG";
import { NotaPrivada, conNombre } from "./base";
import Escala from "./Escala";
import LessonFlow from "../LessonFlow";
import Autoevaluar, { FilasJuntas } from "./Autoevaluar";
import { EscalasJuntas, MapaJunto } from "./MochiCompartido";
import PlanJunto from "./PlanJunto";
import { mundoDe } from "../mundos";
import MisMensajes from "./MisMensajes";
import MisVentanitas from "./MisVentanitas";
import { cambiarMensaje, borrarMensaje } from "../../logic/semilla13";
import { ListaLetras } from "./Lectura";
import { elegirPalabra } from "../../logic/semilla12";
import { opcionesElegidas, textoListo, valor, respuestaEnPaso, suyaVisible, conSaldoHoy, pantallaResuelta, compararFilas, conteoAnterior, respuestasAlTerminar, puedeContinuar } from "../../logic/leccionFlow";

const tarjeta = { background: T.white, border: `1.5px solid ${T.border}`, borderRadius: T.radius, padding: "14px 16px", color: T.text, fontSize: 15.5, fontWeight: 800, lineHeight: 1.4, marginTop: 10 };
const h2 = { ...titleStyle, fontSize: 20, textAlign: "left" };

// Respuesta de una pantalla como texto; null si la saltó
export function textoRespuesta(p, r = {}) {
  const v = r[p.campo];
  if (p.tipo === "escala") return v ? `${p.niveles[v - 1]} ${v === 1 ? p.extremos[0] : v === p.niveles.length ? p.extremos[1] : ""}`.trim() : null;
  if (p.tipo === "elegir_una") return p.opciones.find(o => o.id === v)?.label || null;
  if (p.tipo === "escribir") { const t = typeof v === "string" ? v : v?.texto; return textoListo(t) ? t : null; }
  return opcionesElegidas(p, r).map(o => o.label).join(" · ") || null;
}

// Recorrido corto para practicar: sin "Saltar", la última pantalla termina y nada se guarda como avance
export function configPractica(config, recorrido = config.completada.practicar) {
  const { inicio, pantallas } = recorrido;
  const ids = Object.keys(pantallas);
  const sinSaltar = Object.fromEntries(ids.map((id, i) => {
    const { saltar, ...p } = pantallas[id];
    return [id, { ...p, siguiente: ids[i + 1] || null, ...(i === ids.length - 1 ? { fin: true } : {}) }];
  }));
  return { ...config, id: `${config.id}_practica`, inicio, pantallas: sinSaltar, puntos: false, totalPasos: undefined, resultado: () => null };
}

// "Armar otro mensaje" (Semilla no.13): el recorrido del constructor; al guardar, termina con el mensaje nuevo
export const configArmar = config => ({
  ...configPractica(config, config.completada.mensajes.armar), id: `${config.id}_armar`,
  resultado: r => (r.mensajes || []).slice(-1)[0] || null,
});

// "Abrir otra ventanita" (Semilla no.14): la pantalla del paso 5 sola; al guardarla o enviarla, termina
export const configAbrirVentanita = config => ({
  ...configPractica(config, config.completada.ventanitas.abrir), id: `${config.id}_ventanita`, atras: false,
});

export default function SemillaCompletada({ config, mias, mochi, nombreYo, nombrePareja, onActualizar, onCerrar, claveLocal, otras = null, ventanitas = null }) {
  const { completada: c, mochi: m, pantallas } = config;
  const { mia, suya, abierto } = mochi;
  const estado = abierto ? "" : conNombre(m.esperando, nombrePareja);
  const compartidos = valor(config.compartir, mias) || [];
  const bloques = abierto ? c.bloques.map(b => [b, textoRespuesta(pantallas[b.pantalla], suya)]).filter(([, t]) => t) : [];
  const visible = p => (abierto ? suyaVisible(p, mias, suya) : null);
  const saldo = c.saldo ? pantallas[c.saldo.pantalla] : null;
  const mapas = (c.mapas || []).map(id => pantallas[id]).filter(p => respuestaEnPaso(p, mias) !== null);
  const [hoy, setHoy] = useState(null); // respuesta de "¿Cómo está la cuenta hoy?" mientras la elige
  const horas = c.horas ? pantallas[c.horas.pantalla] : null;
  const misHoras = horas ? mias[horas.campo] : null;
  const susHoras = horas ? visible(horas) : null;
  const vezPasada = susHoras ? conteoAnterior(horas, mias[c.horas.historial], suya[c.horas.historial]) : null;
  const [practicando, setPracticando] = useState(false); // "Practicar defusión" (Semilla no.11)
  const [armando, setArmando] = useState(false); // "Armar otro mensaje" (Semilla no.13)
  const [abriendo, setAbriendo] = useState(false); // "Abrir otra ventanita" (Semilla no.14)
  const mensajes = Array.isArray(mias.mensajes) ? mias.mensajes : [];
  const [horasHoy, setHorasHoy] = useState(null); // respuestas de "¿Cómo vamos con las 6 horas?" mientras contesta
  // Lo que eligió se lee con las horas que tenía al terminar la semilla, aunque después las haya vuelto a contestar
  const alTerminar = horas ? respuestasAlTerminar(mias, horas.campo, c.horas.historial) : mias;
  const propias = c.propias.map(id => pantallaResuelta(pantallas[id], alTerminar)).map(p => [p, textoRespuesta(p, mias)]).filter(([, t]) => t);

  if (practicando) {
    const salir = () => setPracticando(false);
    return <LessonFlow config={configPractica(config)} guardado={null} onGuardarProgreso={() => {}} onTerminar={salir} onCerrar={salir}
      onAtrasInicio={salir} nombreYo={nombreYo} nombrePareja={nombrePareja} claveLocal={claveLocal} />;
  }

  if (armando) {
    const salir = () => setArmando(false);
    return <LessonFlow config={configArmar(config)} guardado={null} onGuardarProgreso={() => {}} onCerrar={salir} onAtrasInicio={salir}
      onTerminar={m => { if (m) onActualizar({ mensajes: [...mensajes, m] }); salir(); }}
      nombreYo={nombreYo} nombrePareja={nombrePareja} claveLocal={claveLocal} otras={otras} />;
  }

  if (abriendo) {
    const salir = () => setAbriendo(false);
    return <LessonFlow config={configAbrirVentanita(config)} guardado={null} onGuardarProgreso={() => {}} onCerrar={salir} onAtrasInicio={salir}
      onTerminar={salir} ventanitas={ventanitas} nombreYo={nombreYo} nombrePareja={nombrePareja} claveLocal={claveLocal} />;
  }

  if (hoy) {
    const guardar = () => {
      onActualizar(conSaldoHoy(mias, saldo.campo, c.saldo.historial, hoy[saldo.campo]));
      setHoy(null);
    };
    return (
      <LessonScreen onCerrar={onCerrar} onAtras={() => setHoy(null)} boton={<PrimaryButton onClick={guardar} disabled={!hoy[saldo.campo]}>{saldo.boton}</PrimaryButton>}>
        <Escala key="hoy" p={{ ...saldo, titulo: c.saldo.botonHoy }} respuestas={hoy} setResp={setHoy} />
      </LessonScreen>
    );
  }

  if (horasHoy) {
    const guardar = () => {
      onActualizar(conSaldoHoy(mias, horas.campo, c.horas.historial, horasHoy[horas.campo], Date.now(), horas.campo));
      setHorasHoy(null);
    };
    return (
      <LessonScreen onCerrar={onCerrar} onAtras={() => setHorasHoy(null)}
        boton={<PrimaryButton onClick={guardar} disabled={!puedeContinuar(horas, { respuestas: horasHoy })}>{horas.boton}</PrimaryButton>}>
        <Autoevaluar key="horas" p={{ ...horas, titulo: c.horas.botonHoy }} respuestas={horasHoy} setResp={setHorasHoy} />
      </LessonScreen>
    );
  }

  // Semillas con su propio mundo: la misma información, dibujada en su lugar. `suya` solo si los dos terminaron.
  const Mundo = mundoDe(config)?.Completada;
  if (Mundo) {
    return <Mundo config={config} mias={mias} suya={abierto ? suya : null} estado={estado} nombreYo={nombreYo} nombrePareja={nombrePareja} mensajes={mensajes}
      onCambiar={(id, cambios) => onActualizar({ mensajes: cambiarMensaje(mensajes, id, cambios) })}
      onBorrar={id => onActualizar({ mensajes: borrarMensaje(mensajes, id) })} onArmar={() => setArmando(true)} onPracticar={() => setPracticando(true)} onElegirPalabra={t => onActualizar(elegirPalabra(t))}
      ventanitas={ventanitas} onAbrirVentanita={() => setAbriendo(true)} onCerrar={onCerrar} />;
  }

  return (
    <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton>}>
      <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800 }}>{config.portada.etiqueta}</div>
      <h1 style={{ ...titleStyle, fontSize: 30, marginTop: 4 }}>{config.portada.titulo}</h1>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <MochiSVG left={!!mia} right={!!suya && abierto} color="lavanda" expression={abierto ? "feliz" : "contento"} size={140} title={estado || config.portada.titulo} />
      </div>
      {estado && <p aria-live="polite" style={{ textAlign: "center", color: T.text2, fontSize: 14.5, fontWeight: 700, margin: "14px 0 0" }}>{estado}</p>}

      {c.mensajes && (
        <>
          {mensajes.length > 0 && (
            <MisMensajes t={c.mensajes} mensajes={mensajes}
              onCambiar={(id, cambios) => onActualizar({ mensajes: cambiarMensaje(mensajes, id, cambios) })}
              onBorrar={id => onActualizar({ mensajes: borrarMensaje(mensajes, id) })} />
          )}
          <SecondaryButton onClick={() => setArmando(true)} style={{ marginTop: 16 }}>{c.mensajes.armar.boton}</SecondaryButton>
        </>
      )}

      {c.ventanitas && ventanitas && (
        <>
          {ventanitas.lista.length > 0 && (
            <MisVentanitas t={c.ventanitas} ventanitas={ventanitas.lista} nombrePareja={nombrePareja} onOcultar={ventanitas.onOcultar} />
          )}
          <SecondaryButton onClick={() => setAbriendo(true)} style={{ marginTop: 16 }}>{c.ventanitas.abrir.boton}</SecondaryButton>
        </>
      )}

      {c.plan && (
        <section style={{ marginTop: 26 }}>
          <h2 style={h2}>{pantallas[c.plan.pantalla].mochi.titulo}</h2>
          <PlanJunto p={pantallas[c.plan.pantalla]} mias={mias} suya={visible(pantallas[c.plan.pantalla])} nombreYo={nombreYo} nombrePareja={nombrePareja}
            onElegir={t => onActualizar(elegirPalabra(t))} />
        </section>
      )}

      {c.practicar?.arriba && (
        <SecondaryButton onClick={() => setPracticando(true)} style={{ marginTop: 22 }}>{c.practicar.boton}</SecondaryButton>
      )}

      {(c.consulta || []).map(x => (
        <section key={x.titulo} style={{ marginTop: 26 }}>
          <div style={{ ...tarjeta, marginTop: 0 }}>
            <h2 style={h2}>{x.titulo}</h2>
            {x.subtitulo && <div style={{ color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 4 }}>{x.subtitulo}</div>}
            <ListaLetras letras={x.letras} />
          </div>
        </section>
      ))}

      {saldo && (
        <section style={{ marginTop: 26 }}>
          <h2 style={h2}>{saldo.titulo}</h2>
          <EscalasJuntas p={saldo} mia={mias[saldo.campo]} suya={visible(saldo)} nombreYo={nombreYo} nombrePareja={nombrePareja} />
          <SecondaryButton onClick={() => setHoy({})} style={{ marginTop: 16 }}>{c.saldo.botonHoy}</SecondaryButton>
        </section>
      )}

      {horas && (
        <section style={{ marginTop: 26 }}>
          <h2 style={h2}>{susHoras ? horas.mochi.conteo(compararFilas(horas, misHoras, susHoras).n) : horas.titulo}</h2>
          {vezPasada !== null && <div style={{ color: T.text2, fontSize: 14.5, fontWeight: 700, marginTop: 4 }}>{c.horas.anterior(vezPasada)}</div>}
          {misHoras && <FilasJuntas p={horas} mia={misHoras} suya={susHoras} nombreYo={nombreYo} nombrePareja={nombrePareja} />}
          <SecondaryButton onClick={() => setHorasHoy({})} style={{ marginTop: 16 }}>{c.horas.botonHoy}</SecondaryButton>
        </section>
      )}

      {mapas.map(p => (
        <section key={p.clave} style={{ marginTop: 26 }}>
          <h2 style={h2}>{p.titulo}</h2>
          <MapaJunto p={p} mio={mias[p.campo][p.clave]} suya={visible(p)} nombrePareja={nombrePareja}
            onAtine={atine => onActualizar({ [p.campo]: { ...mias[p.campo], [p.clave]: { ...mias[p.campo][p.clave], atine } } })} />
        </section>
      ))}

      {bloques.map(([b, t]) => (
        <section key={b.pantalla} style={{ marginTop: 26 }}>
          <h2 style={h2}>{conNombre(b.titulo, nombrePareja)}</h2>
          <div style={{ ...tarjeta, background: T.pinkBg, borderColor: T.pink, whiteSpace: "pre-line" }}>{t}</div>
        </section>
      ))}

      <section style={{ marginTop: 26 }}>
        <h2 style={h2}>{c.platicar.titulo}</h2>
        {c.platicar.practicar && (
          <div style={{ ...tarjeta, fontWeight: 600 }}>
            <div style={{ fontWeight: 800, marginBottom: 4 }}>{c.platicar.practicar.titulo}</div>
            {c.platicar.practicar.texto}
          </div>
        )}
        {c.platicar.preguntas.map(q => <div key={q} style={tarjeta}>{q}</div>)}
      </section>

      {propias.map(([p, t]) => (
        <section key={p.campo} style={{ marginTop: 26 }}>
          <h2 style={h2}>{p.titulo}</h2>
          <div style={{ ...tarjeta, whiteSpace: "pre-line" }}>{t}</div>
          {!compartidos.includes(p.campo) && <NotaPrivada>{c.notaPrivada}</NotaPrivada>}
        </section>
      ))}

      {c.practicar && !c.practicar.arriba && (
        <SecondaryButton onClick={() => setPracticando(true)} style={{ marginTop: 26 }}>{c.practicar.boton}</SecondaryButton>
      )}
    </LessonScreen>
  );
}
