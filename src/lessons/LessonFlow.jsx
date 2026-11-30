// Motor genérico de las semillas: dibuja la pantalla actual según la config
// (leccion1.config.js, semilla2.config.js…) y guarda el avance para retomar donde se quedó.
import React, { useEffect, useRef, useState } from "react";
import { T, titleStyle, LockIcon, PrimaryButton, Chip, OptionRow, PhraseCard, ReasonCarousel, PandaArt, LessonScreen, ToggleCard, PlanCard } from "./ui";
import { valor, siguientePantalla, puedeContinuar, alternarOpcion, opcionDesactivada, opcionesElegidas, razonesVisibles, textoListo, nuevoId, crearReto } from "../logic/leccionFlow";

const Titulo = ({ children, size = 25 }) => <h1 style={{ ...titleStyle, fontSize: size }}>{children}</h1>;

// Lista de frases (pantalla 03)
function ListaFrases({ p, frases, setFrases }) {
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
export function ChipGroup({ titulo, opciones, valor: actual, onChange, opcional = false }) {
  return (
    <>
      <div style={{ marginTop: 28, fontSize: 17, fontWeight: 800, color: T.text }}>{titulo}</div>
      <div role="radiogroup" aria-label={titulo} style={{ display: "flex", gap: 8, marginTop: 12 }}>
        {opciones.map(o => (
          <Chip key={o.id} label={o.label} role="radio" estirar selected={actual === o.id}
            onClick={() => onChange(opcional && actual === o.id ? null : o.id)} />
        ))}
      </div>
    </>
  );
}

// Elegir un plan / detalle: radio entre opciones, grupos de chips y un interruptor opcional.
// Lo usan la Semilla no.2 (plan) y las siguientes (detalle, etc.).
export function ElegirPlan({ p, opciones, eleccion, setEleccion }) {
  const set = patch => setEleccion({ ...eleccion, ...patch });
  return (
    <>
      <h1 style={{ ...titleStyle, fontSize: 26 }}>{p.titulo}</h1>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 28 }}>
        {opciones.map(o => (
          <OptionRow key={o.id} label={o.label} modo="radio" selected={eleccion[p.campo] === o.id} onClick={() => set({ [p.campo]: o.id })} />
        ))}
      </div>
      {(p.grupos || []).map(g => (
        <ChipGroup key={g.campo} titulo={g.titulo} opciones={g.opciones} opcional={g.opcional}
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

// Opciones del radio de "elegir_plan": salen de lo que eligió en otra pantalla de casillas
export function opcionesDePlan(config, p, respuestas) {
  const origen = config.pantallas[p.opcionesDe];
  return origen ? opcionesElegidas(origen, respuestas) : [];
}

// Detalles de la PlanCard: cuándo, interruptor (si está encendido) y estado
export function detallesPlan(config, plan) {
  if (!plan) return [];
  const p = Object.values(config.pantallas).find(x => x.tipo === "elegir_plan");
  const cuando = p?.grupos?.find(g => g.campo === "cuando")?.opciones.find(o => o.id === plan.cuando)?.label;
  const toggle = p?.toggle && plan[p.toggle.campo] ? p.toggle.label : null;
  return [cuando, toggle];
}
export const estadoPlanTexto = (config, plan) =>
  !plan ? null : plan.pendienteEnvio ? config.sinPareja : config.estados?.[plan.estado] ?? null;

export default function LessonFlow({ config, guardado, onGuardarProgreso, onGuardarFrasquito, onCrearReto, onCrearPlan, obtenerPlan, onTerminar, onCerrar }) {
  const [pantalla, setPantalla] = useState(guardado?.pantalla && config.pantallas[guardado.pantalla] ? guardado.pantalla : config.inicio);
  const [respuestas, setRespuestas] = useState(guardado?.respuestas || {});
  const [frases, setFrases] = useState(guardado?.frases || []);
  const [eleccion, setEleccion] = useState(guardado?.eleccion || {});
  const [reto, setReto] = useState(guardado?.reto || null);
  const [plan, setPlan] = useState(guardado?.plan || null);
  const avanzando = useRef(false);

  // Guarda el avance (pantalla, camino y borradores) para retomar si cierran la app
  useEffect(() => {
    const t = setTimeout(() => onGuardarProgreso({ pantalla, respuestas, frases, eleccion, reto, plan }), 300);
    return () => clearTimeout(t);
  }, [pantalla, respuestas, frases, eleccion, reto, plan]);

  const p = config.pantallas[pantalla];
  const setResp = patch => setRespuestas(r => ({ ...r, ...patch }));
  const habilitado = puedeContinuar(p, { respuestas, frases, eleccion });
  // El plan en vivo (Burbuja) se actualiza si la pareja ya respondió
  const planVivo = plan ? (obtenerPlan?.(plan.id) || plan) : null;

  const ir = (r = respuestas) => {
    const sig = siguientePantalla(config, pantalla, r);
    if (sig) setPantalla(sig);
    avanzando.current = false;
  };

  const continuar = () => {
    if (!habilitado || avanzando.current) return;
    if (p.tipo === "lista_frases") onGuardarFrasquito(frases.filter(f => textoListo(f.texto)));
    if (p.tipo === "elegir_frase") {
      const f = frases.find(x => x.id === eleccion.fraseId);
      const nuevo = crearReto({ tipo: config.reto.tipo, frase: f.texto, canal: eleccion.canal, dias: config.reto.diasCheckin });
      setReto(nuevo);
      onCrearReto(nuevo);
    }
    if (p.tipo === "elegir_plan") {
      const op = opcionesDePlan(config, p, respuestas).find(o => o.id === eleccion[p.campo]);
      if (!op) return;
      const nuevo = onCrearPlan({ actividad: op.label, cuando: eleccion.cuando, sinCelulares: !!valorToggle(p, eleccion) });
      setPlan(nuevo);
    }
    if (p.tipo === "listo" || p.tipo === "sembrada") {
      onTerminar(config.resultado(respuestas));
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

  const canalLabel = id => config.pantallas.elige_una?.canales.find(c => c.id === id)?.label || id;
  let contenido, boton = <PrimaryButton onClick={continuar} disabled={!habilitado}>{p.boton}</PrimaryButton>, centrado = false;

  switch (p.tipo) {
    case "lista_frases":
      contenido = <ListaFrases p={p} frases={frases} setFrases={setFrases} />;
      break;
    case "opcion_grande":
      boton = null;
      contenido = (
        <>
          <div style={{ marginTop: 8 }}><PandaArt img={p.imagen} /></div>
          <div style={{ marginTop: 28 }}><Titulo size={28}>{p.titulo}</Titulo></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 30 }}>
            {p.opciones.map(o => <OptionRow key={o.id} label={o.label} modo="grande" selected={respuestas[p.campo] === o.id} onClick={() => elegirGrande(o.id)} />)}
          </div>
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
    case "elegir_plan":
      contenido = <ElegirPlan p={p} opciones={opcionesDePlan(config, p, respuestas)} eleccion={eleccion} setEleccion={setEleccion} />;
      break;
    case "sembrada":
      contenido = (
        <>
          <div style={{ marginTop: 12 }}><PandaArt img={p.imagen} /></div>
          <div style={{ marginTop: 22 }}><Titulo size={34}>{p.titulo}</Titulo></div>
          {planVivo && (
            <div style={{ marginTop: 56 }} aria-live="polite">
              <PlanCard titulo={p.planTitulo} texto={planVivo.actividad} detalles={[...detallesPlan(config, planVivo), estadoPlanTexto(config, planVivo)]} />
            </div>
          )}
        </>
      );
      break;
    default:
      contenido = null;
  }

  return (
    <LessonScreen paso={p.paso} total={config.totalPasos} onCerrar={onCerrar} boton={boton} centrado={centrado}>
      <div key={pantalla} style={{ animation: `mlIn ${T.anim}` }}>{contenido}</div>
    </LessonScreen>
  );
}
