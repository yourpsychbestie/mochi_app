// Página de prueba de la Semilla 13 (solo con el servidor de desarrollo; no entra en la app publicada).
// No usa cuenta ni internet: el avance vive en esta pestaña.
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import LessonFlow from "../../src/lessons/LessonFlow";
import { SEMILLA_13 } from "../../src/lessons/semilla13.config";

const nada = () => {};
const q = new URLSearchParams(location.search).get("p");
const boton = { display: "block", width: "100%", margin: "14px 0 0", padding: 16, border: "none", borderRadius: 20, background: "#E8608C", color: "#fff", font: "800 19px 'Baloo 2'", cursor: "pointer" };

function Prueba() {
  const [desde, setDesde] = useState(q);
  const [avance, setAvance] = useState(null);
  if (desde) return <LessonFlow key={desde} config={SEMILLA_13} guardado={avance?.pantalla ? avance : { pantalla: desde, respuestas: desde === "c_siento" ? { cPaso: { texto: "Los platos se quedaron tres noches" } } : {} }}
    onGuardarProgreso={setAvance} onCerrar={() => setDesde(null)} onAtrasInicio={() => setDesde(null)} onTerminar={() => setDesde(null)}
    onCrearRetoRutina={(c, r) => ({ ...r, id: "prueba" })} onGuardarFrasquito={nada} onGuardarLibreta={nada} onCrearReto={nada} onCrearPlan={nada} nombreYo="Ana" nombrePareja="Dani" claveLocal="prueba" />;
  const abrir = p => () => { setAvance(null); setDesde(p); };
  return (
    <main style={{ maxWidth: 360, margin: "0 auto", padding: "80px 20px", fontFamily: "Nunito", color: "#3F2F5A", textAlign: "center" }}>
      <h1 style={{ font: "800 30px 'Baloo 2'", margin: 0 }}>Prueba de la Semilla 13</h1>
      <button style={boton} onClick={abrir("lectura")}>La lectura</button>
      <button style={boton} onClick={abrir("c_siento")}>Cómo me siento</button>
      {avance?.pantalla && <button style={{ ...boton, background: "#3F2F5A" }} onClick={() => setDesde(avance.pantalla)}>Seguir donde me quedé</button>}
    </main>
  );
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
