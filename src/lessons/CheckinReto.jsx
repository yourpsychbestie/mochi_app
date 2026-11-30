// Check-in de las semillas.
//  - CheckinReto (Semilla no.1, 3 días después): ¿Se lo dijiste? Sí → cómo reaccionó; Todavía no → sin culpa.
//  - CheckinPlan (Semilla no.2, al terminar el periodo del plan): ¿Lo hicieron? Sí → "hecho"; Todavía no → otro día.
// Las dos usan CheckinPregunta, reutilizable por las siguientes semillas.
import React, { useState } from "react";
import { T, titleStyle, PrimaryButton, SecondaryButton, OptionRow, PandaArt, LessonScreen, PlanCard } from "./ui";
import { ElegirFrase, RetoCard, ChipGroup, detallesPlan } from "./LessonFlow";
import { textoListo } from "../logic/leccionFlow";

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
  const pReaccion = config.pantallas.reaccion;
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
          {pReaccion.opciones.map(o => (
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
    <CheckinPregunta imagen={config.pantallas.se_lo_dices.imagen} titulo={c.titulo} si={c.si} todavia={c.todavia}
      tarjeta={<RetoCard titulo={config.pantallas.listo.retoTitulo} frase={reto.frase} canal={canalLabel(reto.canal)} />}
      onSi={() => setVista("reaccion")} onTodavia={() => setVista("todavia")} onCerrar={onCerrar} />
  );
}
