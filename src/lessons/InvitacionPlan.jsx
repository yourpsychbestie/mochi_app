// Invitación a un plan (pantalla 08 de la Semilla no.2). Reutilizable por las siguientes semillas:
// todo el texto sale de `config.invitacion`.
//  - La pareja invitada ve el plan y puede "Aceptar" o "Proponer otro día".
//  - Si la pareja propuso otro día, quien invitó ve la nueva fecha y puede aceptarla.
import React, { useState } from "react";
import { T, titleStyle, PrimaryButton, SecondaryButton, PandaArt, LessonScreen, PlanCard } from "./ui";
import { ChipGroup, detallesPlan } from "./LessonFlow";

export default function InvitacionPlan({ config, plan, miRol, onAceptar, onProponer, onCerrar }) {
  const inv = config.invitacion;
  const cuandoOpciones = Object.values(config.pantallas).find(x => x.tipo === "elegir_plan")?.grupos?.find(g => g.campo === "cuando")?.opciones || [];
  const esPropuesta = plan.estado === "reprogramado" && plan.creadoPor === miRol;
  const [vista, setVista] = useState("invitacion");
  const [cuando, setCuando] = useState(null);

  if (vista === "proponer") {
    return (
      <LessonScreen onCerrar={() => setVista("invitacion")}
        boton={<PrimaryButton disabled={!cuando} onClick={() => onProponer(cuando)}>{inv.enviarPropuesta}</PrimaryButton>}>
        <h1 style={{ ...titleStyle, fontSize: 26 }}>{inv.proponerTitulo}</h1>
        <div style={{ marginTop: 24 }}>
          <PlanCard titulo={inv.planTitulo} texto={plan.actividad} detalles={detallesPlan(config, plan)} />
        </div>
        <ChipGroup titulo={inv.cuandoTitulo} opciones={cuandoOpciones} valor={cuando} onChange={setCuando} />
      </LessonScreen>
    );
  }

  const planMostrado = esPropuesta ? { ...plan, cuando: plan.propuestaCuando } : plan;
  return (
    <LessonScreen onCerrar={onCerrar}
      boton={esPropuesta
        ? <PrimaryButton onClick={onAceptar}>{inv.aceptarPropuesta}</PrimaryButton>
        : <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <SecondaryButton onClick={() => setVista("proponer")}>{inv.proponer}</SecondaryButton>
            <PrimaryButton onClick={onAceptar}>{inv.aceptar}</PrimaryButton>
          </div>}>
      <div style={{ marginTop: 8 }}><PandaArt img={inv.imagen} /></div>
      <h1 style={{ ...titleStyle, fontSize: 28, marginTop: 28 }}>{esPropuesta ? inv.propuestaTitulo : inv.titulo}</h1>
      <div style={{ marginTop: 40 }}>
        <PlanCard titulo={inv.planTitulo} texto={planMostrado.actividad} detalles={detallesPlan(config, planMostrado)} />
      </div>
    </LessonScreen>
  );
}
