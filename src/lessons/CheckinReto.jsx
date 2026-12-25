// Check-in de las semillas.
//  - CheckinReto (Semilla no.1, 3 días después): ¿Ya se lo dijiste a tu pareja? Sí → cómo reaccionó; Todavía no → sin culpa.
//    Se ve como "Mi frasquito", porque la frase salió de ahí.
//  - CheckinPlan (Semilla no.2, al terminar el periodo del plan): ¿Lo hicieron? Sí → "hecho"; Todavía no → otro día.
import React, { useState } from "react";
import { T, titleStyle, PrimaryButton, SecondaryButton, OptionRow, PandaArt, LessonScreen, PlanCard, LESSON_CSS } from "./ui";
import { ElegirFrase, ChipGroup, detallesPlan } from "./LessonFlow";
import { textoListo } from "../logic/leccionFlow";
import { usePantallaVisible } from "../usePantallaVisible";

// Colores de "Mi frasquito"
const C = { pared: "#CBC0EB", papel: "#FFF6D9", linea: "#3E3C3E", tinta: "#3E2C63", tinta2: "#5A4585", rosa: "#E8608C", rosa2: "#B8406A" };
const CSS = `
.checkin-reto button:focus-visible { outline: 3px solid ${C.tinta}; outline-offset: 3px; }
.checkin-reto .cr-boton:active { transform: translateY(3px); }
.cr-pandas { display: block; position: relative; z-index: 1; width: 190px; height: auto; margin: 22px auto -7px; }
@media (max-height: 640px) { .cr-pandas { width: 120px; margin: 10px auto -5px; } }
`;

const Boton = ({ children, onClick, claro = false }) => (
  <button type="button" className="cr-boton" onClick={onClick}
    style={{ width: "100%", minHeight: 56, flexShrink: 0, borderRadius: 999, cursor: "pointer", fontFamily: T.fontTitle, fontSize: 20, fontWeight: 800,
      border: claro ? `2px solid ${C.linea}` : "none", background: claro ? T.white : C.rosa, boxShadow: claro ? "none" : `0 5px 0 ${C.rosa2}`, color: claro ? C.tinta : T.white }}>
    {children}
  </button>
);

// La pregunta: de dónde salió la frase, la frase en su papelito y los dos botones
function PreguntaReto({ c, frase, canal, onSi, onTodavia, onCerrar }) {
  const visible = usePantallaVisible();
  return (
    <div className="mochi-lesson checkin-reto" style={{ position: "fixed", left: 0, right: 0, ...visible, zIndex: 6000, background: C.pared, fontFamily: T.font, color: C.tinta, display: "flex", justifyContent: "center" }}>
      <style>{LESSON_CSS + CSS}</style>
      <div style={{ width: "100%", maxWidth: 480, height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={{ flexShrink: 0, padding: "calc(var(--margen-arriba, 0px) + 10px) 14px 0" }}>
          <button type="button" onClick={onCerrar} aria-label={c.cerrar} className="ml-press"
            style={{ width: 44, height: 44, borderRadius: "50%", border: "none", background: T.white, padding: 0, display: "grid", placeItems: "center", cursor: "pointer" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke={C.tinta} strokeWidth="3" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column" }}>
          <div style={{ margin: "auto 0", padding: "8px 28px 20px", textAlign: "center" }}>
            <h1 style={{ ...titleStyle, color: C.tinta, fontSize: "clamp(28px, 8.6vw, 34px)", lineHeight: 1.1, textWrap: "balance" }}>{c.titulo}</h1>
            <p style={{ margin: "10px auto 0", maxWidth: 330, fontSize: 17, fontWeight: 700, lineHeight: 1.4 }}>{c.contexto}</p>
            {/* Los pandas se asoman con las patitas sobre el papelito */}
            <img src="/raices/pandas-asomados.webp" alt="" width="1146" height="599" className="cr-pandas" />
            <div style={{ position: "relative", background: C.papel, border: `2.5px solid ${C.linea}`, borderRadius: 26, padding: "22px 20px 20px" }}>
              <div style={{ color: C.tinta2, fontSize: 15, fontWeight: 800 }}>{c.fraseTitulo}</div>
              <p style={{ margin: "8px 0 0", fontFamily: T.fontTitle, fontWeight: 800, fontSize: frase.length > 110 ? 19 : 23, lineHeight: 1.3, overflowWrap: "anywhere" }}>{frase}</p>
              {canal && <div style={{ marginTop: 12, color: C.tinta2, fontSize: 15, fontWeight: 700 }}>{c.canalTitulo} {canal.toLowerCase()}</div>}
              <img src="/frasquito/amarilla.webp" alt="" style={{ position: "absolute", right: -12, bottom: -16, width: 50, transform: "rotate(12deg)" }} />
            </div>
          </div>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: 16, padding: "12px 28px calc(env(safe-area-inset-bottom, 0px) + 18px)" }}>
          <Boton onClick={onSi}>{c.si}</Boton>
          <Boton claro onClick={onTodavia}>{c.todavia}</Boton>
        </div>
      </div>
    </div>
  );
}

const Secundario = ({ children, onClick }) => <SecondaryButton onClick={onClick} style={{ marginTop: 10 }}>{children}</SecondaryButton>;

// Panda, pregunta, tarjeta del reto/plan y los dos botones grandes
export function CheckinPregunta({ imagen, titulo, tarjeta, si, todavia, onSi, onTodavia, onCerrar }) {
  return (
    <LessonScreen onCerrar={onCerrar}>
      <PandaArt img={imagen} />
      <h1 style={{ ...titleStyle, fontSize: 28, marginTop: 24 }}>{titulo}</h1>
      <div style={{ marginTop: 20 }}>{tarjeta}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
        <OptionRow label={si} modo="grande" onClick={onSi} />
        <OptionRow label={todavia} modo="grande" onClick={onTodavia} />
      </div>
    </LessonScreen>
  );
}

export function CheckinPlan({ config, plan, onHecho, onOtroDia, onCerrar }) {
  const c = config.checkin;
  const pPlan = Object.values(config.pantallas).find(x => x.tipo === "elegir_plan");
  const cuandoOpciones = pPlan?.grupos?.find(g => g.campo === "cuando")?.opciones || [];
  const [vista, setVista] = useState("pregunta");
  const [cuando, setCuando] = useState(null);

  if (vista === "todavia") {
    return (
      <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton disabled={!cuando} onClick={() => onOtroDia(cuando)}>{c.guardarCambio}</PrimaryButton>}>
        <PandaArt img={config.invitacion.imagen} />
        <p style={{ ...titleStyle, fontSize: 22, marginTop: 24 }}>{c.noCulpa}</p>
        <ChipGroup titulo={c.cuandoTitulo} opciones={cuandoOpciones} valor={cuando} onChange={setCuando} />
      </LessonScreen>
    );
  }

  return (
    <CheckinPregunta imagen={config.invitacion.imagen} titulo={c.titulo} si={c.si} todavia={c.todavia}
      tarjeta={<PlanCard titulo={config.pantallas.sembrada.planTitulo} texto={plan.actividad} detalles={detallesPlan(config, plan)} />}
      onSi={onHecho} onTodavia={() => setVista("todavia")} onCerrar={onCerrar} />
  );
}

export default function CheckinReto({ config, reto, frasquito, onHecho, onPosponer, onCambiar, onCerrar }) {
  const c = config.checkin;
  const pElige = config.pantallas.elige_una;
  const [vista, setVista] = useState("pregunta");
  const [reaccion, setReaccion] = useState(null);
  const [otra, setOtra] = useState("");
  const [eleccion, setEleccion] = useState({ fraseId: frasquito.find(f => f.texto === reto.frase)?.id, canal: reto.canal });
  const canalLabel = id => pElige.canales.find(x => x.id === id)?.label || id;

  if (vista === "reaccion") {
    return (
      <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton disabled={!reaccion} onClick={() => onHecho(reaccion, reaccion === "otra" && textoListo(otra) ? otra.trim() : undefined)}>{c.continuar}</PrimaryButton>}>
        <h1 style={{ ...titleStyle, fontSize: 28 }}>{c.graciasSi}</h1>
        <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
          {c.reacciones.map(o => (
            <React.Fragment key={o.id}>
              <OptionRow label={o.label} modo="radio" selected={reaccion === o.id} onClick={() => setReaccion(o.id)} />
              {o.abreCampo && reaccion === o.id && (
                <input autoFocus value={otra} onChange={e => setOtra(e.target.value)} aria-label={o.label}
                  style={{ minHeight: 52, padding: "0 16px", borderRadius: T.radius, border: `1.5px solid ${T.border}`, background: T.white, color: T.text, fontSize: 15, fontWeight: 600, fontFamily: T.font, outline: "none" }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </LessonScreen>
    );
  }

  if (vista === "todavia") {
    return (
      <LessonScreen onCerrar={onCerrar} centrado boton={<>
        <PrimaryButton onClick={onPosponer}>{c.moverSemana}</PrimaryButton>
        <Secundario onClick={() => setVista("cambiar")}>{c.cambiar}</Secundario>
      </>}>
        <PandaArt img={config.pantallas.se_lo_dices.imagen} />
        <p style={{ ...titleStyle, fontSize: 22, marginTop: 28 }}>{c.noCulpa}</p>
      </LessonScreen>
    );
  }

  if (vista === "cambiar") {
    const ok = eleccion.fraseId && eleccion.canal;
    return (
      <LessonScreen onCerrar={onCerrar} boton={<PrimaryButton disabled={!ok} onClick={() => onCambiar({ frase: frasquito.find(f => f.id === eleccion.fraseId).texto, canal: eleccion.canal })}>{c.guardarCambio}</PrimaryButton>}>
        <ElegirFrase titulo={pElige.titulo({ seLoDice: "si" })} canalTitulo={pElige.canalTitulo} canales={pElige.canales}
          frases={frasquito} eleccion={eleccion} setEleccion={setEleccion} />
      </LessonScreen>
    );
  }

  return (
    <PreguntaReto c={c} frase={reto.frase} canal={canalLabel(reto.canal)}
      onSi={() => setVista("reaccion")} onTodavia={() => setVista("todavia")} onCerrar={onCerrar} />
  );
}
