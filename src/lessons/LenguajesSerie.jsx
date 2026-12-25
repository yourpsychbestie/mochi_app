// Serie "Los 5 Lenguajes del Amor": portada de la serie → portada de la semilla → LessonFlow.
// Abre la primera semilla que la persona todavía no termina.
import React, { useState } from "react";
import { T, titleStyle, PrimaryButton, PandaArt, LessonScreen } from "./ui";
import LessonFlow from "./LessonFlow";
import MochiRespuestas from "./MochiRespuestas";
import { mochiSemilla } from "../logic/leccionFlow";
import { mundoDe } from "./mundos";
import { SERIE_LENGUAJES, LECCION_PALABRAS } from "./leccion1.config";
import { SEMILLA_TIEMPO } from "./semilla2.config";
import { SEMILLA_REGALOS } from "./semilla3.config";
import { SEMILLA_SERVICIO } from "./semilla4.config";
import { REGALOS_ANTERIOR } from "./semilla3Anterior.config";
import { SERVICIO_ANTERIOR } from "./semilla4Anterior.config";
import { SEMILLA_CONTACTO } from "./semilla5.config";
import { CONTACTO_ANTERIOR } from "./semilla5Anterior.config";
import { SEMILLA_COGNITIVA } from "./semillaCognitiva.config";
import { SEMILLA_DBT } from "./semillaDbt.config";
import { SEMILLA_APEGO } from "./semilla6.config";
import { APEGO_ANTERIOR } from "./semilla6Anterior.config";
import { SEMILLA_OFERTAS } from "./semilla7.config";
import { OFERTAS_ANTERIOR } from "./semilla7Anterior.config";
import { SEMILLA_BANCO } from "./semilla8.config";
import { BANCO_ANTERIOR } from "./semilla8Anterior.config";
import { SEMILLA_REGLA } from "./semilla9.config";
import { REGLA_ANTERIOR } from "./semilla9Anterior.config";
import { SEMILLA_TCC10 } from "./semilla10.config";
import { TCC10_ANTERIOR } from "./semilla10Anterior.config";
import { SEMILLA_ACT } from "./semilla11.config";
import { SEMILLA_12 } from "./semilla12.config";
import { SEMILLA_13 } from "./semilla13.config";
import { SEMILLA_14 } from "./semilla14.config";
import { SEMILLA_15 } from "./semilla15.config";
import SemillaCompletada from "./componentes/SemillaCompletada";
import SemillaCompletadaPrivada from "./componentes/SemillaCompletadaPrivada";

// Serie "Los 5 Lenguajes del Amor" (en orden)
export const SEMILLAS = [LECCION_PALABRAS, SEMILLA_TIEMPO, SEMILLA_REGALOS, SEMILLA_SERVICIO, SEMILLA_CONTACTO];
// Semillas que no son de la serie: cada una ocupa una parada vieja del Camino (`caminoId`)
// La Semilla no.10 ocupa la parada de la semilla TCC anterior ("cognitive_restructuring")
// La Semilla no.12 ocupa la parada de la semilla DBT anterior ("emotional_regulation")
export const SEMILLAS_SUELTAS = [SEMILLA_TCC10, SEMILLA_APEGO, SEMILLA_OFERTAS, SEMILLA_BANCO, SEMILLA_REGLA, SEMILLA_ACT, SEMILLA_12, SEMILLA_13, SEMILLA_14, SEMILLA_15];
export const TODAS_SEMILLAS = [...SEMILLAS, ...SEMILLAS_SUELTAS];
// Semillas reemplazadas: ya no se abren, pero sus retos en curso (reto diario de la TCC anterior) siguen funcionando
// en la rutina, y sus respuestas se quedan guardadas en los datos privados de cada quien.
// La Semilla no.3 anterior: su misión de la semana y su libreta en Perfil.
// La Semilla no.4 anterior: su misión de la semana, su libreta en Perfil y su acuerdo.
// Las Semillas no.5 y no.6 anteriores: las misiones que alguien ya tenía en su rutina.
// La Semilla no.7 anterior: las misiones que alguien ya tenía en su rutina.
// La Semilla no.10 anterior: las misiones que alguien ya tenía en su rutina.
// La Semilla no.9 anterior: también sus misiones en curso.
// La semilla DBT anterior: su Caja de emergencia en Perfil se queda para quien ya la tenía.
// La Semilla no.8 anterior: las misiones que alguien ya tenía en su rutina.
export const SEMILLAS_RETIRADAS = [SEMILLA_COGNITIVA, TCC10_ANTERIOR, SEMILLA_DBT, REGALOS_ANTERIOR, SERVICIO_ANTERIOR, CONTACTO_ANTERIOR, REGLA_ANTERIOR, APEGO_ANTERIOR, BANCO_ANTERIOR, OFERTAS_ANTERIOR];

export const semillaActual = (datos) => SEMILLAS.find(s => !datos?.lecciones?.[s.id]) || SEMILLAS[SEMILLAS.length - 1];

// Cada semilla es su propia parada en el Camino. La no.1 conserva el id viejo
// ("love_languages") para no perder lo que ya estaba marcado como leído.
export const leccionCaminoId = s => s.caminoId || (s.id === SEMILLAS[0].id ? "love_languages" : `love_languages_${s.id}`);
export const semillaDeLeccion = lessonId => TODAS_SEMILLAS.find(s => leccionCaminoId(s) === lessonId) || null;

// `total`: con `p.paso`, la portada muestra la barra de progreso (semilla TCC: 1 de 11)
export function PortadaSemilla({ p, total, onEmpezar, onCerrar }) {
  const barra = p.paso && total ? { paso: p.paso, total } : {};
  const encabezado = (
    <>
      <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 28 }}>{p.etiqueta}</div>
      <h1 style={{ ...titleStyle, fontSize: 34, marginTop: 6 }}>{p.titulo}</h1>
      <p style={{ textAlign: "center", color: T.text, fontSize: 17, fontWeight: 600, lineHeight: 1.5, margin: "22px 0 0" }}>{p.texto}</p>
    </>
  );
  // Diseño de la Semilla no.2 en adelante: botón debajo del texto y pandas abajo
  if (p.botonArriba) {
    return (
      <LessonScreen onCerrar={onCerrar} {...barra}>
        {encabezado}
        <div style={{ marginTop: 44 }}><PrimaryButton onClick={onEmpezar}>{p.boton}</PrimaryButton></div>
        <div style={{ marginTop: 36 }}><PandaArt img={p.imagen} /></div>
      </LessonScreen>
    );
  }
  return (
    <LessonScreen onCerrar={onCerrar} {...barra} boton={<PrimaryButton onClick={onEmpezar}>{p.boton}</PrimaryButton>}>
      {encabezado}
      <div style={{ marginTop: 40 }}><PandaArt img={p.imagen} /></div>
    </LessonScreen>
  );
}

export default function LenguajesSerie({ datos, onGuardarProgreso, onGuardarFrasquito, onGuardarLibreta, onCrearReto, onCrearPlan, obtenerPlan, onCrearRetoRutina, onCrearAcuerdo, onTerminarLeccion, onActualizarLeccion, onCerrar, semillaId, vistaInicial,
  lessonsDone, miRol, rolPareja, nombreYo, nombrePareja, claveLocal, ventanitas = null, onIrARutina }) {
  // `ventanitas` (Semilla no.14): { lista, puedeEnviar, onGuardar, onOcultar }
  // Con semillaId se abre esa semilla (desde su parada del Camino); sin él, la primera pendiente
  const fija = semillaId ? TODAS_SEMILLAS.find(s => s.id === semillaId) : null;
  const leccion = fija || semillaActual(datos);
  // Semilla con respuestas compartidas ya terminada, abierta desde el Camino → su mochi
  // (o, si es totalmente privada, sus respuestas sin mochi: Semilla no.10)
  const verMochi = !!(fija && (leccion.mochi || leccion.completada?.privada) && datos?.lecciones?.[leccion.id]);
  // La portada de la serie iba antes de la Semilla no.1; ahora esa semilla empieza en su jacaranda
  const [vista, setVista] = useState(vistaInicial || (verMochi ? "mochi" : leccion.sinPortada ? "flujo" : leccion.id === SEMILLAS[0].id ? "serie" : "portada"));

  // Si ya la había terminado antes de abrirla, la pantalla final no vuelve a decir que ganó bambú (Semilla no.10)
  const [yaHecha] = useState(() => !!datos?.lecciones?.[leccion.id]);

  const otras = leccion.deOtras ? leccion.deOtras(datos?.lecciones || {}) : null;
  const mochi = mochiSemilla(lessonsDone?.[leccionCaminoId(leccion)], miRol, rolPareja);

  // "repetir": llega desde "Investigar otra idea" en la pantalla final
  if ((vista === "mochi" || vista === "repetir") && leccion.completada?.privada && datos?.lecciones?.[leccion.id]) {
    const clave = `${leccion.id}_repetir`;
    return <SemillaCompletadaPrivada config={leccion} mias={datos.lecciones[leccion.id]} progreso={datos?.progreso?.[clave]}
      repetirAlAbrir={vista === "repetir"} onOtraVez={() => setVista("flujo")}
      onGuardarProgreso={prog => onGuardarProgreso(clave, prog)}
      onActualizar={cambios => onActualizarLeccion(leccion.id, cambios)} onCerrar={onCerrar} />;
  }

  if (vista === "mochi" && leccion.completada) {
    return <SemillaCompletada config={leccion} mias={datos.lecciones[leccion.id]} mochi={mochi} claveLocal={claveLocal} otras={otras} ventanitas={ventanitas}
      onActualizar={cambios => onActualizarLeccion(leccion.id, cambios)} nombreYo={nombreYo} nombrePareja={nombrePareja} onCerrar={onCerrar} />;
  }

  // Semilla con su propia vista de terminada (Semilla no.5: las dos cobijas)
  const Completada = mundoDe(leccion)?.Completada;
  if (vista === "mochi" && Completada) {
    return <Completada config={leccion} mias={datos.lecciones[leccion.id]} mochi={mochi} nombrePareja={nombrePareja} onCerrar={onCerrar} />;
  }

  if (vista === "mochi") {
    return <MochiRespuestas config={leccion} mochi={mochi}
      nombreYo={nombreYo} nombrePareja={nombrePareja} onCerrar={onCerrar} />;
  }

  if (vista === "serie") {
    const s = SERIE_LENGUAJES;
    return (
      <LessonScreen onCerrar={onCerrar} centrado boton={<PrimaryButton onClick={() => setVista("portada")}>{s.boton}</PrimaryButton>}>
        <h1 style={{ ...titleStyle, fontSize: 38, lineHeight: 1.1 }}>{s.titulo}</h1>
        <p style={{ textAlign: "center", color: T.text, fontSize: 17, fontWeight: 600, margin: "18px 0 0" }}>{s.subtitulo}</p>
        <div style={{ marginTop: 36 }}><PandaArt img={s.imagen} /></div>
      </LessonScreen>
    );
  }

  if (vista === "portada") {
    return <PortadaSemilla p={leccion.portada} total={leccion.totalPasos} onEmpezar={() => setVista("flujo")} onCerrar={onCerrar} />;
  }

  return (
    <LessonFlow
      // Datos de otras semillas de esta persona (Semilla no.13: la investigación de la no.10). Solo se le muestran a ella.
      otras={otras}
      ventanitas={ventanitas}
      key={leccion.id}
      config={leccion}
      // Lo que compartió la pareja, si ya terminó esta semilla
      suyas={mochi.suya}
      nombreYo={nombreYo}
      nombrePareja={nombrePareja}
      // Clave de lo que se guarda solo en este teléfono (Semilla no.11: la defusión)
      claveLocal={claveLocal}
      guardado={datos?.progreso?.[leccion.id]}
      frasesIniciales={leccion.libreta ? datos?.[leccion.libreta] : undefined}
      onGuardarProgreso={prog => onGuardarProgreso(leccion.id, prog)}
      onGuardarFrasquito={onGuardarFrasquito}
      onCrearReto={onCrearReto}
      onCrearPlan={onCrearPlan}
      obtenerPlan={obtenerPlan}
      onGuardarLibreta={onGuardarLibreta}
      onCrearRetoRutina={onCrearRetoRutina}
      onCrearAcuerdo={onCrearAcuerdo}
      // "Terminar" regresa al Camino si la semilla se abrió desde su parada; si no, al inicio de la serie
      // Con { seguir: true } (semilla TCC: "Juntar mochi") la semilla queda terminada pero sigue a su pantalla final
      onTerminar={(res, opts) => { onTerminarLeccion(leccion.id, res); if (opts?.seguir) return; if (fija) onCerrar(); else setVista("serie"); }}
      onCerrar={onCerrar}
      // Flecha "atrás" en la primera pantalla (semilla DBT): regresa a la portada
      onAtrasInicio={() => (leccion.pantallas.portada ? onCerrar() : setVista("portada"))}
      onIrARutina={onIrARutina}
      yaHecha={yaHecha}
      onRepetir={() => setVista("repetir")}
    />
  );
}
