// Página de prueba de Acuerdos (solo con el servidor de desarrollo; no entra en la app publicada). No usa cuenta ni internet.
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import Acuerdos from "../../src/acuerdos/Acuerdos";
import { firmar } from "../../src/acuerdos/estado";
import { BURBUJA_SECTIONS } from "../../src/content/burbuja";

const f = (approvedText, d) => ({ status: "approved", approvedText, approvedAt: `2026-12-${d}T18:00:00` });
const inicio = {
  disc1: f("Decimos “tiempo” y los dos paramos.", "18"), disc4: f("Media hora. Si es muy noche, lo hablamos al otro día.", "19"),
  plan1: f("Una vez cada quien.", "10"), cont1: f("Un mensaje al mediodía.", "11"),
  semilla4_reparto_tareas: f("Quien cocina no lava.", "12"),
  disc3: { status: "firmar", owner: "Un cafecito", partner: "Un cafecito", textoFirmar: "Un cafecito y platicar", firmas: { partner: { at: "2026-12-20" } } },
  eco1: { owner: "Mixto", partner: "Juntos" },
};
const secciones = [...BURBUJA_SECTIONS, { id: "semillas", title: "Nuestra casa", items: [{ id: "semilla4_reparto_tareas", q: "¿Cómo nos repartimos las tareas de la casa?" }] }];
function Prueba() {
  const [burbuja, setBurbuja] = useState(location.hash === "#vacio" ? {} : inicio);
  const nada = async () => {};
  return <div style={{ maxWidth: 480, margin: "0 auto" }}><Acuerdos burbuja={burbuja} rol="owner" nombres={{ owner: "Ana", partner: "Leo" }} secciones={secciones} onBack={() => {}}
    acciones={{ guardarMia: nada, proponer: nada, aceptar: nada, enPersona: nada, revisar: nada,
      firmar: async (id, texto) => { const r = firmar(burbuja[id], "owner", texto); setBurbuja(b => ({ ...b, [id]: r.doc })); return r; } }} /></div>;
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
