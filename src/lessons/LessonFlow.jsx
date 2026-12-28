// Motor genérico de las semillas: dibuja la pantalla actual según la config
// (leccion1.config.js, semilla2.config.js…) y guarda el avance para retomar donde se quedó.
import React, { useEffect, useRef, useState } from "react";
import { T, titleStyle, LockIcon, PrimaryButton, SecondaryButton, Chip, OptionRow, PhraseCard, ReasonCarousel, PandaArt, LessonScreen, ToggleCard, PlanCard } from "./ui";
import { valor, avanceDe, textoBoton, siguientePantalla, puedeContinuar, alternarOpcion, opcionDesactivada, opcionesElegidas, razonesVisibles, textoListo, nuevoId, crearReto, textoReto, estadoGafas, conMedidor, comprobarOrden, agregarFraseCaja, sinCamposLocales, suyaVisible, juegoTerminado, tableroCompleto, pantallaResuelta, estadoEscenas, fraseActual } from "../logic/leccionFlow";
import { AcuerdoContenido, AcuerdoBotones } from "./AcuerdoOpcional";
import CierreSinReto from "./CierreSinReto";
import TestLikert from "./TestLikert";
import { primeraPendiente } from "../logic/apego";
import { abrirWhatsApp } from "../logic/whatsapp";
import { SemillaSVG } from "../components/SemillaSVG";
import { Ayuda, BotonTexto, conNombre } from "./componentes/base";
import Lectura from "./componentes/Lectura";
import JuegoClasificar from "./componentes/JuegoClasificar";
import ElegirVarias from "./componentes/ElegirVarias";
import ElegirUna from "./componentes/ElegirUna";
import Escala from "./componentes/Escala";
import Escribir from "./componentes/Escribir";
import DosCampos from "./componentes/DosCampos";
import Autoevaluar from "./componentes/Autoevaluar";
import ElegirEnSerie from "./componentes/ElegirEnSerie";
import MochiCompartido from "./componentes/MochiCompartido";
import PracticaEnVivo from "./componentes/PracticaEnVivo";
import Triangulo from "./componentes/Triangulo";
import JuegoOrdenar from "./componentes/JuegoOrdenar";
import ElegirYEscribir from "./componentes/ElegirYEscribir";
import FraseFinal from "./componentes/FraseFinal";
import CicloTocar from "./componentes/CicloTocar";
import Ventanita from "./componentes/Ventanita";
import PortadaGuia from "./componentes/PortadaGuia";
import { Objetivo, CSS_PRESENTA } from "./componentes/Objetivo";
import { OBJETIVOS, EMPEZAR, PASOS_TITULO, PASOS_BOTON } from "../content/objetivos";
import { mundoDe, piezaDe } from "./mundos";
import { nuevaVentanita, textoVentanitaListo } from "../logic/ventanitas";
import { PantallaHerramienta, PantallaOrden, PantallaRespiracion, PantallaValidar, PantallaQuiz, PantallaFrase, PantallaReflexion } from "./PantallasDBT";
import { PantallaTriangulo, PantallaGafas, PantallaPensamiento, PantallaDetective, PantallaAlternativas, PantallaCuidado, PantallaJuntos, PantallaListoReto } from "./PantallasTCC";

const Titulo = ({ children, size = 25 }) => <h1 style={{ ...titleStyle, fontSize: size }}>{children}</h1>;
const parrafo = { textAlign: "center", color: T.text, fontSize: 17, fontWeight: 600, lineHeight: 1.5, margin: "16px 0 0" };

// Lista de frases / libreta (Semilla no.1 pantalla 03, libretas de las no.3 y no.4)
export function ListaFrases({ p, frases, setFrases }) {
  const [texto, setTexto] = useState("");
  const [pista, setPista] = useState(null);
  const agregar = () => {
    const t = texto.trim();
    if (!t) return;
    setFrases([...frases, { id: nuevoId(), texto: t, creadoEn: new Date().toISOString() }]);
    setTexto("");
  };
  return (
    <>
      <Titulo>{p.titulo}</Titulo>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, color: T.text2, fontSize: 13, fontWeight: 700 }}>
        <LockIcon /> {p.privado}
      </div>
      <div style={{ marginTop: 26, fontSize: 13, fontWeight: 800, color: T.text2 }}>{p.pistasTitulo}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        {p.pistas.map(x => (
          <Chip key={x} label={x} selected={false} onClick={() => setPista(x)} ariaLabel={`Pista: ${x}`} />
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22 }}>
        {frases.map(f => (
          <PhraseCard key={f.id} texto={f.texto}
            onEdit={t => setFrases(frases.map(x => (x.id === f.id ? { ...x, texto: t } : x)))}
            onDelete={() => setFrases(frases.filter(x => x.id !== f.id))} />
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 6, minHeight: 56, padding: "4px 6px 4px 16px", background: T.white,
          border: `1.5px solid ${T.purple}`, borderRadius: T.radius }}>
          <input value={texto} onChange={e => setTexto(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); agregar(); } }}
            placeholder={pista ? `${pista}…` : p.placeholder} aria-label={p.placeholder} enterKeyHint="done"
            style={{ flex: 1, minWidth: 0, border: "none", outline: "none", background: "transparent", color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, padding: "12px 0" }} />
          <button type="button" onClick={agregar} aria-label="Agregar frase" className="ml-press"
            style={{ width: 44, height: 44, flexShrink: 0, border: "none", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ width: 30, height: 30, borderRadius: "50%", background: T.pink, color: T.white, fontSize: 22, fontWeight: 800, lineHeight: "30px", textAlign: "center" }}>+</span>
          </button>
        </div>
      </div>
    </>
  );
}

// Opciones con casilla o radio, con "Otra" que abre campo libre y máximo opcional
function Opciones({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  const marcada = id => (p.modo === "checkbox" ? (v || []).includes(id) : v === id);
  const abierto = p.opciones.some(o => o.abreCampo && marcada(o.id));
  const sub = valor(p.subtitulo, respuestas);
  return (
    <>
      <Titulo size={28}>{valor(p.titulo, respuestas)}</Titulo>
      {sub && <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 600, marginTop: 8 }}>{sub}</div>}
      <div role={p.modo === "radio" ? "radiogroup" : "group"} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
        {p.opciones.map(o => (
          <React.Fragment key={o.id}>
            <OptionRow label={o.label} modo={p.modo} selected={marcada(o.id)} disabled={opcionDesactivada(p, v, o.id)}
              onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })} />
            {o.abreCampo && abierto && (
              <input autoFocus value={respuestas[p.campoOtro] || ""} onChange={e => setResp({ [p.campoOtro]: e.target.value })}
                aria-label={o.label}
                style={{ minHeight: 52, padding: "0 16px", borderRadius: T.radius, border: `1.5px solid ${T.border}`, background: T.white,
                  color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, outline: "none", animation: `mlIn ${T.anim}` }} />
            )}
          </React.Fragment>
        ))}
      </div>
      {p.nota && <p style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 600, margin: "28px 0 0" }}>{p.nota}</p>}
    </>
  );
}

// Elegir frase + canal (pantalla 06). También lo usa el check-in para cambiar el reto.
export function ElegirFrase({ titulo, canalTitulo, canales, frases, eleccion, setEleccion }) {
  return (
    <>
      <Titulo>{titulo}</Titulo>
      <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
        {frases.map(f => (
          <OptionRow key={f.id} label={f.texto} modo="radio" selected={eleccion.fraseId === f.id} onClick={() => setEleccion({ ...eleccion, fraseId: f.id })} />
        ))}
      </div>
      <div style={{ marginTop: 28, fontSize: 16, fontWeight: 800, color: T.text }}>{canalTitulo}</div>
      <div role="radiogroup" aria-label={canalTitulo} style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
        {canales.map(c => (
          <Chip key={c.id} label={c.label} role="radio" selected={eleccion.canal === c.id} onClick={() => setEleccion({ ...eleccion, canal: c.id })} />
        ))}
      </div>
    </>
  );
}

// Grupo de chips de selección única. Con `opcional`, tocar el elegido lo deselecciona.
// Con `fijo` (id), solo esa opción queda elegida y las demás se desactivan (Semilla no.10: el diario es de una semana).
export function ChipGroup({ titulo, opciones, valor: actual, onChange, opcional = false, fijo = null }) {
  return (
    <>
      <div style={{ marginTop: 28, fontSize: 17, fontWeight: 800, color: T.text }}>{titulo}</div>
      <div role="radiogroup" aria-label={titulo} style={{ display: "flex", gap: 8, marginTop: 12 }}>
        {opciones.map(o => (
          <Chip key={o.id} label={o.label} role="radio" estirar selected={fijo ? fijo === o.id : actual === o.id} disabled={!!fijo && fijo !== o.id}
            onClick={() => (fijo ? null : onChange(opcional && actual === o.id ? null : o.id))} />
        ))}
      </div>
    </>
  );
}

// Elegir un plan / detalle: radio entre opciones, grupos de chips y un interruptor opcional.
// Lo usan la Semilla no.2 (plan) y las siguientes (detalle, etc.).
// `sugerido`: id de la opción con la etiqueta p.etiquetaSugerido (no se preselecciona)
// Una opción con `abreCampo` abre un campo corto (p.otroTitulo) guardado en eleccion[p.campoOtro]; es obligatorio (Semilla no.11)
// Una opción con `fija` ({ campo: id }) deja fijos esos grupos de chips mientras esté elegida (Semilla no.10)
export function ElegirPlan({ p, opciones, eleccion, setEleccion, sugerido = null }) {
  const set = patch => setEleccion({ ...eleccion, ...patch });
  const fija = opciones.find(o => o.id === eleccion[p.campo])?.fija || {};
  return (
    <>
      {p.imagen && <div style={{ marginBottom: 12 }}><PandaArt img={p.imagen} maxH={130} /></div>}
      <h1 style={{ ...titleStyle, fontSize: 26 }}>{p.titulo}</h1>
      <Ayuda>{p.ayuda}</Ayuda>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: p.imagen || p.ayuda ? 16 : 28 }}>
        {opciones.map(o => (
          <OptionRow key={o.id} label={o.label} detalle={o.detalle} nota={o.nota} etiqueta={o.etiqueta || (o.id === sugerido ? p.etiquetaSugerido : undefined)}
            modo="radio" selected={eleccion[p.campo] === o.id} onClick={() => set({ [p.campo]: o.id, ...(o.fija || {}) })} />
        ))}
      </div>
      {opciones.find(o => o.id === eleccion[p.campo])?.abreCampo && (
        <label style={{ display: "block", marginTop: 16 }}>
          <span style={{ display: "block", fontSize: 17, fontWeight: 800, color: T.text }}>{p.otroTitulo}</span>
          <input value={eleccion[p.campoOtro] || ""} onChange={e => set({ [p.campoOtro]: e.target.value })} maxLength={p.maxOtro}
            style={{ width: "100%", boxSizing: "border-box", marginTop: 10, minHeight: 52, padding: "0 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`, background: T.white,
              color: T.text, fontSize: 16, fontWeight: 600, fontFamily: T.font, outline: "none", animation: `mlIn ${T.anim}` }} />
        </label>
      )}
      {(p.grupos || []).map(g => (
        <ChipGroup key={g.campo} titulo={g.titulo} opciones={g.opciones} opcional={g.opcional} fijo={fija[g.campo] || null}
          valor={eleccion[g.campo] || null} onChange={v => set({ [g.campo]: v })} />
      ))}
      {p.toggle && (
        <div style={{ marginTop: 26 }}>
          <ToggleCard label={p.toggle.label} checked={valorToggle(p, eleccion)} onChange={v => set({ [p.toggle.campo]: v })} />
        </div>
      )}
    </>
  );
}
export const valorToggle = (p, eleccion) => (p.toggle ? eleccion[p.toggle.campo] ?? p.toggle.porDefecto : undefined);

export function RetoCard({ titulo, frase, canal }) {
  return (
    <div style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "16px 18px", textAlign: "left" }}>
      <div style={{ color: T.pink, fontSize: 12, fontWeight: 800 }}>{titulo}</div>
      <div style={{ color: T.text, fontSize: 17, fontWeight: 800, marginTop: 4, lineHeight: 1.3 }}>{frase}</div>
      <div style={{ color: T.text2, fontSize: 12, fontWeight: 600, marginTop: 8 }}>{canal}</div>
    </div>
  );
}

// Opciones del radio de "elegir_plan": lo que eligió en otra pantalla de casillas,
// o lo que escribió en la libreta (opcionesDe: "libreta")
// `opciones` también puede ser una función de lo que contestaron los dos (Semilla no.8); {pareja} se cambia por su nombre
export function opcionesDePlan(config, p, respuestas, frases = [], suyas = null, nombrePareja = "") {
  if (typeof p.opciones === "function") return p.opciones(respuestas, suyas).map(o => (o.etiqueta ? { ...o, etiqueta: conNombre(o.etiqueta, nombrePareja) } : o));
  if (Array.isArray(p.opciones)) return p.opciones; // lista fija en la config (Semilla no.5)
  if (p.opcionesDe === "libreta") return frases.filter(f => textoListo(f.texto)).map(f => ({ id: f.id, label: f.texto.trim() }));
  const origen = config.pantallas[p.opcionesDe];
  return origen ? opcionesElegidas(origen, respuestas) : [];
}

// Detalles de la PlanCard: las etiquetas de cada grupo de chips (cuándo, presupuesto…)
// y el interruptor si está encendido
export function detallesPlan(config, plan) {
  if (!plan) return [];
  const p = Object.values(config.pantallas).find(x => x.tipo === "elegir_plan");
  const grupos = (p?.grupos || []).map(g => g.opciones.find(o => o.id === plan[g.campo])?.label);
  const toggle = p?.toggle && plan[p.toggle.campo] ? p.toggle.label : null;
  return [...grupos, toggle];
}
export const estadoPlanTexto = (config, plan) =>
  !plan ? null : plan.pendienteEnvio ? config.sinPareja : config.estados?.[plan.estado] ?? null;

export default function LessonFlow({ config, guardado, frasesIniciales, onGuardarProgreso, onGuardarFrasquito, onGuardarLibreta, onCrearReto, onCrearPlan, obtenerPlan, onCrearRetoRutina, onCrearAcuerdo, onTerminar, onCerrar, onAtrasInicio, suyas = null, nombreYo, nombrePareja, claveLocal, otras = null, ventanitas = null, onIrARutina, yaHecha = false, onRepetir }) {
  // `ventanitas` (Semilla no.14): { puedeEnviar, onGuardar(ventanita) } para guardar o enviar una ventanita al momento
  // `otras`: datos de otras semillas de esta misma persona (config.deOtras; Semilla no.13 lee la no.10). Solo se muestran.
  const [pantalla, setPantalla] = useState(guardado?.pantalla && config.pantallas[guardado.pantalla] ? guardado.pantalla : config.inicio);
  const [respuestas, setRespuestas] = useState(config.retomar ? config.retomar(guardado) : guardado?.respuestas || {});
  // La libreta empieza con lo que ya tenía guardado (se puede releer y editar)
  const [frases, setFrases] = useState(guardado?.frases || frasesIniciales || []);
  const [eleccion, setEleccion] = useState(guardado?.eleccion || {});
  const [reto, setReto] = useState(guardado?.reto || null);
  const [plan, setPlan] = useState(guardado?.plan || null);
  // Pantallas por las que pasó, para la flecha "atrás" (semillas con config.atras)
  const [historial, setHistorial] = useState(() => {
    // Si la semilla se rehízo mientras iba a la mitad, sus pantallas viejas ya no existen: no se puede regresar a ellas
    const previas = Array.isArray(guardado?.historial) ? guardado.historial.filter(id => config.pantallas[id]) : [];
    return config.pantallas[guardado?.pantalla] ? previas.filter(id => config.pantallas[id]) : [];
  });
  const avanzando = useRef(false);

  // Guarda el avance (pantalla, camino y borradores) para retomar si cierran la app
  useEffect(() => {
    if (config.pantallas[pantalla].noGuardar) return undefined; // pantalla final: al volver, empieza de nuevo (Semilla no.1)
    // Los campos de config.soloLocal (p. ej. el juego o el medidor de la semilla DBT) nunca se guardan
    const guardables = config.soloLocal ? sinCamposLocales(respuestas, config.soloLocal) : respuestas;
    const t = setTimeout(() => onGuardarProgreso({ pantalla, respuestas: guardables, frases, eleccion, reto, plan, historial }), 300);
    return () => clearTimeout(t);
  }, [pantalla, respuestas, frases, eleccion, reto, plan, historial]);

  // La portada se ve en dos partes: primero el nombre y el objetivo, luego los pasos
  const [presentada, setPresentada] = useState(pantalla !== config.inicio);
  const objetivo = config.pantallas[pantalla].tipo === "inicio" ? OBJETIVOS[config.id] : null;
  const presentando = !!objetivo && !presentada;
  const p = !objetivo ? config.pantallas[pantalla]
    : presentando ? { ...config.pantallas[pantalla], subtitulo: "", boton: EMPEZAR, objetivo }
    : { ...config.pantallas[pantalla], titulo: PASOS_TITULO, boton: PASOS_BOTON };
  const setResp = patch => setRespuestas(r => ({ ...r, ...patch }));
  // La misión elegida debe seguir en la lista (puede cambiar si la pareja termina mientras tanto)
  const opcionesPlan = p.tipo === "elegir_plan" ? opcionesDePlan(config, p, respuestas, frases, suyas, nombrePareja) : [];
  const planElegido = opcionesPlan.find(o => o.id === eleccion[p.campo]);
  const habilitado = puedeContinuar(p, { respuestas, frases, eleccion })
    && (p.tipo !== "elegir_plan" || (!!planElegido && (!planElegido.abreCampo || textoListo(eleccion[p.campoOtro]))));
  // Pasos con `mochi`: al continuar se juntan las dos respuestas; ya juntas, no se pueden cambiar
  const suya = suyaVisible(p, respuestas, suyas);
  const juntas = suya !== null && !!respuestas.juntas?.[pantalla];
  // El plan en vivo (Burbuja) se actualiza si la pareja ya respondió
  const planVivo = plan ? (obtenerPlan?.(plan.id) || plan) : null;

  const ir = (r = respuestas) => {
    const sig = siguientePantalla(config, pantalla, r);
    if (sig) {
      if (config.atras) setHistorial(h => [...h, pantalla]);
      setPantalla(sig);
    }
    avanzando.current = false;
  };

  // Flecha "atrás": a la pantalla anterior; desde la primera, a la portada
  const atras = () => {
    if (objetivo) { setPresentada(false); return; }
    if (historial.length) {
      setPantalla(historial[historial.length - 1]);
      setHistorial(historial.slice(0, -1));
    } else onAtrasInicio?.();
  };

  const continuar = () => {
    if (!habilitado || avanzando.current) return;
    if (presentando) { setPresentada(true); return; }
    if (suya !== null && !juntas) {
      setResp({ juntas: { ...(respuestas.juntas || {}), [pantalla]: true } });
      return;
    }
    // Escenas en serie: primero la siguiente escena; desde la última, la siguiente pantalla
    if (p.tipo === "escenas") {
      const { idx, ultima } = estadoEscenas(p, respuestas);
      if (!ultima) {
        setResp({ [p.campo]: { ...respuestas[p.campo], idx: idx + 1 } });
        return;
      }
    }
    // Juegos con su propio orden (Semilla no.7): mientras `avanzar` dé un cambio, se queda en esta pantalla
    const avance = p.avanzar?.(respuestas);
    if (avance) {
      setResp(avance);
      return;
    }
    // Medidor 0–10 que no se movió: se guarda con su valor por defecto
    if (p.medidor) {
      const r = conMedidor(p, respuestas);
      setRespuestas(r);
      ir(r);
      return;
    }
    // "Juntar mochi": termina la semilla (comparte lo elegido, bambú y reto) y sigue a "¡Listo!"
    if (p.completa) {
      avanzando.current = true;
      const r = p.porDefecto && !respuestas[p.campo] ? { ...respuestas, [p.campo]: p.porDefecto } : respuestas;
      onTerminar(config.resultado(r, { nombrePareja }), { seguir: true });
      setRespuestas(r);
      ir(r);
      return;
    }
    // "¡Listo!" después de terminar: solo cierra
    if (p.tipo === "listo_reto") {
      onCerrar();
      if (p.irA === "rutina") onIrARutina?.("nosotros");
      if (p.irA === "rutina_yo") onIrARutina?.("yo");
      return;
    }
    if (p.tipo === "lista_frases") {
      const validas = frases.filter(f => textoListo(f.texto));
      if (config.libreta) onGuardarLibreta(config.libreta, validas);
      else onGuardarFrasquito(validas);
    }
    if (p.tipo === "elegir_frase") {
      const f = frases.find(x => x.id === eleccion.fraseId);
      const nuevo = crearReto({ tipo: config.reto.tipo, frase: f.texto, canal: eleccion.canal, dias: config.reto.diasCheckin });
      setReto(nuevo);
      onCrearReto(nuevo);
    }
    if (p.tipo === "elegir_plan") {
      const op = opcionesPlan.find(o => o.id === eleccion[p.campo]);
      if (!op) return;
      if (config.reto?.rutina) {
        // Reto personal: va a la rutina privada de quien hizo la semilla
        const extras = Object.fromEntries((p.grupos || []).map(g => [g.campo, eleccion[g.campo] || undefined]));
        setReto(onCrearRetoRutina(config, { texto: op.label, gesto: op.id, extra: config.reto.extra?.(op, eleccion), ...extras, ...(op.fija || {}) }));
      } else {
        setPlan(onCrearPlan({ actividad: op.label, cuando: eleccion.cuando, sinCelulares: !!valorToggle(p, eleccion) }));
      }
    }
    // Algo que la pantalla guarda aparte al continuar (Semilla no.11: la defusión, solo en este teléfono)
    p.alContinuar?.(respuestas, { claveLocal });
    // "cierre_sin_reto": termina la semilla sin crear reto ni tocar la rutina
    // `fin`: última pantalla en el modo "repetir test" (Semilla no.6)
    if (p.fin || p.tipo === "listo" || p.tipo === "sembrada" || p.tipo === "cierre_sin_reto") {
      onTerminar(config.resultado(respuestas, { eleccion }), reto);
      return;
    }
    ir();
  };

  // Pantalla 04: tocar una opción guarda y avanza (tras mostrar la selección)
  const elegirGrande = id => {
    if (avanzando.current) return;
    avanzando.current = true;
    const r = { ...respuestas, [p.campo]: id };
    setRespuestas(r);
    setTimeout(() => ir(r), 150);
  };

  // "Saltar": sigue sin respuesta en este paso
  const saltar = () => {
    if (avanzando.current) return;
    avanzando.current = true;
    // Con `clave` (mapas del amor) solo se salta esa pregunta
    // `valorSaltar`: lo que se guarda al saltar (Semilla no.11: "saltado"); si no, null
    const r = { ...respuestas, ...(p.campo ? { [p.campo]: p.clave ? { ...(respuestas[p.campo] || {}), [p.clave]: null } : p.valorSaltar ?? null } : {}) }; // la lectura no guarda nada
    // `camposSaltar` (Semilla no.12): una pantalla con varias partes las deja todas vacías
    for (const c of p.camposSaltar || []) r[c] = null;
    setRespuestas(r);
    // Última pantalla de un recorrido corto (Semilla no.10: "Investigar otro pensamiento"): saltarla también termina
    if (p.fin) { onTerminar(config.resultado(r, { eleccion }), reto); return; }
    // `saltarA` (Semilla no.13): saltar el constructor completo lleva directo a esa pantalla
    if (p.saltarA && config.pantallas[p.saltarA]) {
      if (config.atras) setHistorial(h => [...h, pantalla]);
      setPantalla(p.saltarA);
      avanzando.current = false;
      return;
    }
    ir(r);
  };

  const canalLabel = id => config.pantallas.elige_una?.canales.find(c => c.id === id)?.label || id;
  // `pendiente(respuestas, eleccion)`: con el botón apagado, dice qué falta por contestar
  // El texto del botón puede depender de la respuesta (Semilla no.12: "Entendido" después de una precaución)
  let contenido, boton = <PrimaryButton onClick={continuar} disabled={!habilitado}>{textoBoton(p, respuestas, eleccion, habilitado)}</PrimaryButton>, centrado = false;

  // Semillas con su propio mundo (config.mundo): la pieza dibuja lo mismo a su manera; lo demás no cambia
  const pieza = piezaDe(config, p);
  const Pieza = juntas ? null : pieza;
  const con = Normal => Pieza || Normal;
  const item = p.tipo === "sembrada" ? planVivo || reto : null;
  const mision = item && { texto: item.actividad ?? textoReto(item), detalle: detallesPlan(config, item).filter(Boolean).join(" · ") };

  switch (p.tipo) {
    case "lista_frases":
      contenido = <ListaFrases p={p} frases={frases} setFrases={setFrases} />;
      break;
    case "opcion_grande":
      boton = null;
      contenido = (
        <>
          {p.imagenDespuesDelTitulo ? (
            <>
              <Titulo size={28}>{p.titulo}</Titulo>
              <div style={{ marginTop: 22 }}><PandaArt img={p.imagen} /></div>
            </>
          ) : (
            <>
              <div style={{ marginTop: 8 }}><PandaArt img={p.imagen} /></div>
              <div style={{ marginTop: 28 }}><Titulo size={28}>{p.titulo}</Titulo></div>
            </>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 30 }}>
            {p.opciones.map(o => <OptionRow key={o.id} label={o.label} modo="grande" selected={respuestas[p.campo] === o.id} onClick={() => elegirGrande(o.id)} />)}
          </div>
          {p.nota && <p style={{ textAlign: "center", color: T.text2, fontSize: 13.5, fontWeight: 600, lineHeight: 1.45, margin: "20px 0 0" }}>{p.nota}</p>}
        </>
      );
      break;
    case "mensaje":
      centrado = true;
      contenido = (
        <>
          <PandaArt img={p.imagen} />
          <p style={{ ...titleStyle, fontSize: 22, marginTop: 28 }}>{p.texto}</p>
        </>
      );
      break;
    case "opciones":
      contenido = <Opciones p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    case "razones":
      centrado = true;
      contenido = <ReasonCarousel textos={razonesVisibles(config, respuestas).map(id => config.razones[id])} />;
      break;
    case "elegir_frase":
      contenido = <ElegirFrase titulo={valor(p.titulo, respuestas)} canalTitulo={p.canalTitulo} canales={p.canales} frases={frases.filter(f => textoListo(f.texto))} eleccion={eleccion} setEleccion={setEleccion} />;
      break;
    case "listo":
      contenido = (
        <>
          <div style={{ marginTop: 12 }}><PandaArt img={p.imagen} /></div>
          <div style={{ marginTop: 22 }}><Titulo size={32}>{p.titulo}</Titulo></div>
          <p style={{ textAlign: "center", color: T.text2, fontSize: 16, fontWeight: 600, lineHeight: 1.45, margin: "10px 0 0" }}>{p.texto}</p>
          {reto && <div style={{ marginTop: 26 }}><RetoCard titulo={p.retoTitulo} frase={reto.frase} canal={canalLabel(reto.canal)} /></div>}
        </>
      );
      break;
    case "elegir_plan": {
      const Plan = con(ElegirPlan);
      contenido = <Plan p={p} opciones={opcionesPlan} eleccion={eleccion} setEleccion={setEleccion}
        sugerido={valor(p.sugerido, respuestas) || null} />;
      break;
    }
    case "acuerdo": {
      const seguir = agregado => {
        if (avanzando.current) return;
        avanzando.current = true;
        if (agregado) onCrearAcuerdo(config.acuerdo, config);
        const r = { ...respuestas, [p.campo]: agregado };
        setRespuestas(r);
        ir(r);
      };
      contenido = <AcuerdoContenido p={p} />;
      boton = <AcuerdoBotones p={p} onAgregar={() => seguir(true)} onAhoraNo={() => seguir(false)} />;
      break;
    }
    case "sembrada": {
      if (Pieza) {
        contenido = <Pieza p={p} mision={mision} />;
        break;
      }
      contenido = (
        <>
          <div style={{ marginTop: 12 }}>
            {p.mochiBrote ? <div style={{ display: "flex", justifyContent: "center", paddingTop: 24 }}><SemillaSVG estado="recien" size={190} /></div> : <PandaArt img={p.imagen} />}
          </div>
          <div style={{ marginTop: 22 }}><Titulo size={34}>{p.titulo}</Titulo></div>
          {p.premio && <div style={{ textAlign: "center", color: T.okTexto, fontSize: 18, fontWeight: 800, marginTop: 8 }}>{p.premio}</div>}
          {p.texto && <p style={{ ...parrafo, margin: "8px 0 0" }}>{p.texto}</p>}
          {item && (
            <div style={{ marginTop: p.texto ? 28 : 56 }} aria-live="polite">
              <PlanCard titulo={p.planTitulo} texto={item.actividad ?? textoReto(item)}
                detalles={[...detallesPlan(config, item), planVivo ? estadoPlanTexto(config, planVivo) : null]} />
            </div>
          )}
        </>
      );
      break;
    }
    case "cierre_sin_reto":
      contenido = <CierreSinReto imagen={p.imagen} titulo={p.titulo} parrafos={p.parrafos} />;
      break;
    // Título + texto + pandas (abajo, o arriba con imagenArriba) y nota opcional en bold
    case "texto":
      contenido = (
        <>
          {p.imagenArriba && <PandaArt img={p.imagen} maxH={170} />}
          <div style={{ marginTop: p.imagenArriba ? 22 : 24 }}><Titulo size={p.imagenArriba ? 26 : 30}>{p.titulo}</Titulo></div>
          <p style={parrafo}>{p.texto}</p>
          {p.nota && <p style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800, lineHeight: 1.45, margin: "22px 0 0" }}>{p.nota}</p>}
          {!p.imagenArriba && <div style={{ marginTop: 40 }}><PandaArt img={p.imagen} /></div>}
        </>
      );
      break;
    case "test":
      return (
        <TestLikert test={p.test} imagen={p.imagen} respuestas={respuestas[p.campo] || {}}
          idxInicial={respuestas.testIdx ?? primeraPendiente(p.test, respuestas[p.campo])}
          onResponder={(id, v) => setRespuestas(r => ({ ...r, [p.campo]: { ...(r[p.campo] || {}), [id]: v } }))}
          onIdx={i => setResp({ testIdx: i })}
          onAtras={p.anterior && config.pantallas[p.anterior] ? () => setPantalla(p.anterior) : undefined}
          onFin={() => { setResp({ testIdx: null }); ir(); }}
          onCerrar={onCerrar} />
      );
    // Resultado privado del test: sin números ni botón de compartir.
    case "resultado": {
      const res = config.resultados?.[config.resultado(respuestas).resultado] || {};
      contenido = (
        <>
          <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800 }}>{p.etiqueta}</div>
          <div style={{ marginTop: 6 }}><Titulo size={34}>{res.titulo}</Titulo></div>
          <p style={parrafo}>{res.texto}</p>
          <p style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800, lineHeight: 1.4, margin: "14px 0 0" }}>{p.nota}</p>
          <div style={{ marginTop: 10 }}><PandaArt img={p.imagen} maxH={140} /></div>
        </>
      );
      break;
    }
    // Texto libre privado (opcional): candado + campo multilínea
    case "texto_libre":
      contenido = (
        <>
          <Titulo size={26}>{p.titulo}</Titulo>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 30, color: T.text2, fontSize: 13, fontWeight: 700 }}>
            <LockIcon /> {p.privado}
          </div>
          <textarea value={respuestas[p.campo] || ""} onChange={e => setResp({ [p.campo]: e.target.value })}
            placeholder={p.placeholder} aria-label={p.titulo}
            style={{ marginTop: 26, minHeight: 240, padding: 16, borderRadius: 28, border: `1.5px solid ${T.purple}`, background: T.white,
              color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, lineHeight: 1.45, outline: "none", resize: "none", boxSizing: "border-box", width: "100%" }} />
        </>
      );
      break;
    // ── Semilla de Reestructuración Cognitiva ──
    case "triangulo":
      contenido = <PantallaTriangulo p={p} respuestas={respuestas} />;
      break;
    case "gafas": {
      // Comprobar → marca la correcta (sin penalizar) → Continuar a la siguiente frase → al final, a la pantalla 5
      const g = estadoGafas(p, respuestas);
      const accion = !g.comprobada
        ? () => g.elegida && setResp({ gafasComprobadas: [...(respuestas.gafasComprobadas || []), g.frase.id] })
        : !g.ultima ? () => setResp({ gafasRonda: g.ronda + 1 }) : continuar;
      contenido = <PantallaGafas p={p} respuestas={respuestas} setResp={setResp} />;
      boton = <PrimaryButton onClick={accion} disabled={!g.comprobada && !g.elegida}>{g.comprobada ? p.botonSiguiente : p.boton}</PrimaryButton>;
      break;
    }
    case "pensamiento":
      contenido = <PantallaPensamiento p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    case "detective":
      contenido = <PantallaDetective p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    case "alternativas":
      contenido = <PantallaAlternativas p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    case "cuidado":
      contenido = <PantallaCuidado p={p} />;
      break;
    case "juntos":
      contenido = <PantallaJuntos p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    case "listo_reto":
      contenido = Pieza ? <Pieza p={p} respuestas={respuestas} config={config} nombrePareja={nombrePareja} suyas={suyas} /> : <PantallaListoReto p={p} />;
      break;
    // ── Semilla de Regulación Emocional (DBT) ──
    case "herramienta":
      contenido = <PantallaHerramienta p={p} respuestas={respuestas} />;
      break;
    case "orden": {
      // Comprobar → acierto: filas en verde y mochi feliz, luego Continuar. Error: las filas mal puestas tiemblan
      // y se quitan (se quedan las que iban bien desde el principio). Sin límite de intentos.
      const orden = respuestas[p.campo] || [];
      const comprobar = () => {
        const c = comprobarOrden(orden, p.correcto);
        if (c.ok) { setResp({ [p.campoOk]: true, [p.campoMal]: [] }); return; }
        setResp({ [p.campoMal]: c.mal });
        setTimeout(() => setRespuestas(r => (r[p.campoOk] ? r : { ...r, [p.campo]: c.conservar, [p.campoMal]: [] })), 650);
      };
      contenido = <PantallaOrden p={p} respuestas={respuestas} setResp={setResp} />;
      boton = respuestas[p.campoOk]
        ? <PrimaryButton onClick={continuar}>{p.botonSiguiente}</PrimaryButton>
        : <PrimaryButton onClick={comprobar} disabled={orden.length !== p.correcto.length || (respuestas[p.campoMal] || []).length > 0}>{p.boton}</PrimaryButton>;
      break;
    }
    case "respiracion":
      contenido = <PantallaRespiracion p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    case "validar":
      contenido = <PantallaValidar p={p} />;
      break;
    case "quiz":
      // El botón aparece cuando elige la respuesta que valida
      contenido = <PantallaQuiz p={p} respuestas={respuestas} setResp={setResp} />;
      if (!habilitado) boton = null;
      break;
    case "frase": {
      // Guardar: la frase va a la caja de emergencia (privada). "Ahora no": sigue sin guardar.
      const guardar = () => {
        if (!habilitado || avanzando.current) return;
        const nuevas = agregarFraseCaja(frases, respuestas[p.campo]);
        setFrases(nuevas);
        onGuardarLibreta?.(config.libreta, nuevas);
        ir();
      };
      contenido = <PantallaFrase p={p} respuestas={respuestas} setResp={setResp} />;
      boton = (
        <>
          <PrimaryButton onClick={guardar} disabled={!habilitado}>{p.boton}</PrimaryButton>
          <button type="button" onClick={() => ir()}
            style={{ display: "block", width: "100%", minHeight: 44, marginTop: 6, border: "none", background: "transparent", color: T.text2, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
            {p.omitir}
          </button>
        </>
      );
      break;
    }
    // ── Semilla no.7: pasos reutilizables (src/lessons/componentes) ──
    case "lectura": {
      const idx = Math.min(respuestas.lecturaIdx || 0, p.tarjetas.length - 1);
      const Lee = con(Lectura);
      contenido = <Lee p={p} idx={idx} onIdx={i => setResp({ lecturaIdx: i })} />;
      if (idx < p.tarjetas.length - 1) boton = <PrimaryButton onClick={() => setResp({ lecturaIdx: idx + 1 })}>{p.botonSiguiente}</PrimaryButton>;
      break;
    }
    case "clasificar": {
      const Juego = con(JuegoClasificar);
      contenido = (
        // `campoTablero` (Semilla no.13): cada juego guarda su propio tablero cuando hay varios en la semilla
        <Juego p={p} tablero={respuestas[p.campoTablero || "tablero"] || (respuestas[p.campo]?.terminado ? tableroCompleto(p) : {})}
          onTablero={tablero => setResp({ [p.campoTablero || "tablero"]: tablero, ...(juegoTerminado(p, tablero) ? { [p.campo]: { terminado: true } } : {}) })} />
      );
      break;
    }
    case "elegir_varias":
      contenido = React.createElement(con(ElegirVarias), { p, respuestas, setResp });
      break;
    case "elegir_una": {
      const Una = con(ElegirUna);
      contenido = <Una p={pantallaResuelta(p, respuestas)} respuestas={respuestas} setResp={setResp} />;
      break;
    }
    case "escala":
      contenido = React.createElement(con(Escala), { p, respuestas, setResp });
      break;
    case "escribir": {
      const Campo = con(Escribir);
      contenido = <Campo p={p.deOtras ? { ...p, pistaOtra: valor(p.deOtras, otras) } : p} respuestas={respuestas} setResp={setResp} {...(Pieza ? { partes: config.hojita?.(respuestas) } : {})} />;
      break;
    }
    // ── Semilla no.8 ──
    case "mapa":
      contenido = <DosCampos p={p} respuestas={respuestas} setResp={setResp} nombrePareja={nombrePareja} />;
      break;
    // ── Semilla no.11 ──
    case "practica":
      contenido = React.createElement(con(PracticaEnVivo), { p, respuestas, setResp });
      // Semilla no.12: antes de terminar la práctica solo se ven "Empezar" (dentro) y "Luego"
      if (p.ocultarBotonHastaHecho && !habilitado) boton = null;
      break;
    // ── Semilla no.12 ──
    case "ordenar":
      contenido = React.createElement(con(JuegoOrdenar), { p, respuestas, setResp });
      break;
    // ── Semilla no.13 ──
    case "frase_final": {
      // "Guardar para decírselo": p.guardar da lo que se agrega a las respuestas (el mensaje) y sigue
      const guardar = () => {
        if (!habilitado || avanzando.current) return;
        avanzando.current = true;
        const r = { ...respuestas, ...p.guardar(respuestas, fraseActual(p, respuestas).trim()) };
        setRespuestas(r);
        if (p.fin) { onTerminar(config.resultado(r, { eleccion }), reto); return; }
        ir(r);
      };
      const Frase = con(FraseFinal);
      contenido = <Frase p={p} respuestas={respuestas} setResp={setResp} />;
      boton = <PrimaryButton onClick={guardar} disabled={!habilitado}>{valor(p.boton, respuestas)}</PrimaryButton>;
      break;
    }
    // ── Semilla no.14 ──
    case "ciclo":
      contenido = React.createElement(con(CicloTocar), { p, respuestas, setResp });
      break;
    case "ventanita": {
      // Se guarda (o se envía) en cuanto toca el botón; si regresa, la guardada se puede cambiar o enviar,
      // y la enviada ya no se puede tocar
      const prof = respuestas[p.profundidad.campo];
      const listo = !!prof && textoVentanitaListo(respuestas[p.campo], p.profundidad.opciones.map(o => o.inicio));
      const puedeEnviar = !!ventanitas?.puedeEnviar;
      const accion = enviar => {
        if (!listo || avanzando.current) return;
        avanzando.current = true;
        const id = respuestas[p.campoId] || nuevoId();
        ventanitas?.onGuardar(nuevaVentanita({ id, profundidad: prof, texto: respuestas[p.campo], enviada: enviar }));
        const r = { ...respuestas, [p.campoId]: id, ventanitaEnviada: enviar };
        setRespuestas(r);
        if (p.fin) { onTerminar(config.resultado(r, { eleccion }), reto); return; }
        ir(r);
      };
      contenido = React.createElement(con(Ventanita), { p, respuestas, setResp });
      if (!respuestas.ventanitaEnviada) {
        const nota = puedeEnviar ? p.avisoEnviar : p.sinPareja;
        boton = (
          <>
            {puedeEnviar && <PrimaryButton onClick={() => accion(true)} disabled={!listo}>{p.enviar}</PrimaryButton>}
            {puedeEnviar
              ? <SecondaryButton className="ma-segundo" onClick={() => accion(false)} disabled={!listo} style={{ marginTop: 10 }}>{p.guardar}</SecondaryButton>
              : <PrimaryButton onClick={() => accion(false)} disabled={!listo}>{p.guardar}</PrimaryButton>}
            <p style={{ textAlign: "center", color: T.text2, fontSize: 13, fontWeight: 700, lineHeight: 1.4, margin: "8px 0 0" }}>{nota}</p>
          </>
        );
      }
      break;
    }
    case "elegir_y_escribir":
      contenido = React.createElement(con(ElegirYEscribir), { p, respuestas, setResp });
      break;
    // ── Semilla no.10 ──
    case "triangulo_camino":
      contenido = <Triangulo p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    // ── Semilla no.9 ──
    case "autoevaluar":
      contenido = <Autoevaluar p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    case "escenas":
      contenido = React.createElement(con(ElegirEnSerie), { p, respuestas, setResp, nombrePareja });
      if (p.ocultarBotonHastaHecho && !habilitado) boton = null; // sale cuando ya contestó y leyó por qué (Semilla no.8)
      if (p.sinBoton) boton = null; // avanza sola al contestar (Semilla no.6: cruza el río)
      break;
    case "reflexion":
      contenido = <PantallaReflexion p={p} respuestas={respuestas} setResp={setResp} />;
      break;
    default:
      // Pantallas que solo existen en el mundo de su semilla (Semilla no.1)
      contenido = Pieza ? <Pieza p={p} respuestas={respuestas} setResp={setResp} config={config} nombrePareja={nombrePareja} vinculada={!!ventanitas?.puedeEnviar} />
        : p.tipo === "inicio" ? <PortadaGuia p={p} /> : null;
  }

  const Juntas = juntas && pieza?.Juntas; // las dos respuestas, dibujadas por el mundo
  if (Juntas) contenido = <Juntas p={p} respuestas={respuestas} suya={suya} nombreYo={nombreYo} nombrePareja={nombrePareja} />;
  else if (juntas) contenido = <MochiCompartido p={p} respuestas={respuestas} setResp={setResp} suya={suya} nombreYo={nombreYo} nombrePareja={nombrePareja} />;
  // Todavía no se juntan: quién lo verá o, si ya contestó, a quién espera
  else if (p.mochi && config.mochi && !pieza?.notaPropia) contenido = (
    <>
      {contenido}
      <p aria-live="polite" style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 700, margin: "18px 0 0" }}>
        {habilitado && !suyas ? conNombre(config.mochi.esperando, nombrePareja) : p.nota}
      </p>
    </>
  );

  // `saltarSoloAntes`: el "Saltar" (o "Luego") desaparece cuando ya puede continuar
  // En la última tarjeta de la lectura ya está "A practicar"
  const ultimaTarjeta = p.tipo === "lectura" && (respuestas.lecturaIdx || 0) >= p.tarjetas.length - 1;
  if (p.saltar && !ultimaTarjeta && !juntas && !(p.saltarSoloAntes && habilitado)) boton = <>{boton}<BotonTexto onClick={saltar}>{p.saltar}</BotonTexto></>;

  // "Mandar por WhatsApp" en la pantalla final (Semilla no.1). Al volver de WhatsApp, el botón principal ya es el de la rutina
  if (p.mandar) {
    const mandar = () => { setResp({ mandada: true }); abrirWhatsApp(p.mandar.texto(respuestas)); };
    boton = respuestas.mandada
      ? <>{boton}<BotonTexto onClick={mandar}>{p.mandar.otraVez}</BotonTexto></>
      : <><PrimaryButton onClick={mandar}>{p.mandar.boton}</PrimaryButton><BotonTexto onClick={continuar}>{p.mandar.despues}</BotonTexto></>;
  }

  // "Investigar otra idea" en la pantalla final (Semilla no.10)
  if (p.repetir && onRepetir) boton = <><BotonTexto onClick={onRepetir}>{p.repetir}</BotonTexto>{boton}</>;

  // En la lectura, la flecha regresa a la tarjeta anterior; desde la primera, a la portada (si la semilla tiene)
  const enLectura = p.tipo === "lectura";
  // En las escenas, a la escena anterior; desde la primera, a la pantalla anterior
  const escenaIdx = p.tipo === "escenas" ? estadoEscenas(p, respuestas).idx : 0;
  const onAtras = !config.atras || presentando || p.sinAtras || (enLectura && !respuestas.lecturaIdx && !historial.length) ? undefined
    : enLectura && respuestas.lecturaIdx ? () => setResp({ lecturaIdx: Math.min(respuestas.lecturaIdx, p.tarjetas.length - 1) - 1 }) : escenaIdx ? () => setResp({ [p.campo]: { ...respuestas[p.campo], idx: escenaIdx - 1 } }) : atras;

  if (Pieza || Juntas) {
    const { Escenario, Hojita, puntos } = mundoDe(config);
    // "Semilla no.7 · Parte 1 de 3", salvo en la cocina, que lo cuenta con sus puntitos
    const avance = avanceDe(config, pantalla, respuestas);
    const partes = puntos && avance?.nombre === "Parte" ? { paso: avance.paso, total: avance.total, nombrePaso: avance.nombre } : null;
    const etiqueta = [config.portada?.etiqueta, !puntos && avance && `${avance.nombre} ${avance.paso} de ${avance.total}`].filter(Boolean).join(" · "); // APROBADO 25 dic 2026
    const V = Pieza || Juntas || {};
    return (
      <Escenario paso={p.paso} total={config.totalPasos} {...V.avance?.({ p, respuestas })} {...partes} lleno={V.lleno} onCerrar={onCerrar} onAtras={onAtras} boton={boton} etiqueta={etiqueta}
        ancho={V.ancho} fondo={typeof V.fondo === "function" ? V.fondo({ p, respuestas }) : V.fondo} barra={presentando && V.Barra ? <Objetivo texto={objetivo} /> : V.Barra && <V.Barra key={pantalla} p={p} opciones={opcionesPlan} eleccion={eleccion} setEleccion={setEleccion} mision={mision} respuestas={respuestas} setResp={setResp} config={config} nombrePareja={nombrePareja} suyas={suyas} suya={suya} nombreYo={nombreYo} vinculada={!!ventanitas?.puedeEnviar} onContinuar={continuar} yaHecha={yaHecha} />} panda={!V.sinPanda} altoMin={V.altoMin}
        hojita={p.hojita && Hojita && !V.sinHojita ? <Hojita partes={config.hojita(respuestas)} actual={p.hojita} /> : null}>
        <div key={presentando ? `${pantalla}_objetivo` : juntas ? `${pantalla}_mochi` : pantalla} className={presentando ? "ml-presenta" : undefined} style={{ animation: `mlIn ${T.anim}`, ...(V.lleno ? { height: "100%" } : { minHeight: "100%", display: "flex", flexDirection: "column" }) }}>{presentando && <style>{CSS_PRESENTA}</style>}{contenido}</div>
      </Escenario>
    );
  }

  return (
    <LessonScreen paso={p.paso} total={config.totalPasos} puntos={config.puntos} onCerrar={onCerrar} boton={boton} centrado={centrado} onAtras={onAtras}>
      <div key={juntas ? `${pantalla}_mochi` : escenaIdx ? `${pantalla}_${escenaIdx}` : pantalla} style={{ animation: `mlIn ${T.anim}` }}>{contenido}</div>
    </LessonScreen>
  );
}
