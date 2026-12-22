// Página de prueba de la Semilla 13 (solo con el servidor de desarrollo; no entra en la app publicada).
// No usa cuenta ni internet: el avance vive en esta pestaña.
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import LessonFlow from "../../src/lessons/LessonFlow";
import SemillaCompletada from "../../src/lessons/componentes/SemillaCompletada";
import { SEMILLA_13 } from "../../src/lessons/semilla13.config";

const nada = () => {};
const q = new URLSearchParams(location.search).get("p");
const boton = { display: "block", width: "100%", margin: "14px 0 0", padding: 16, border: "none", borderRadius: 20, background: "#E8608C", color: "#fff", font: "800 19px 'Baloo 2'", cursor: "pointer" };

function Prueba() {
  const [desde, setDesde] = useState(q);
  const [avance, setAvance] = useState(null);
  // Al volver a abrirla: sola (esperando a la pareja) o cuando ya terminaron los dos
  const [mias, setMias] = useState({ meCuesta: "sentir", mensajes: [
    { id: "a", fecha: "2026-12-14T18:00:00.000Z", dicho: true, frase: "Ayer llegaste 40 minutos tarde. Siento tristeza, porque necesito tiempo para los dos. ¿Podríamos cenar juntos el jueves?" },
    { id: "b", fecha: "2026-12-20T18:00:00.000Z", dicho: false, frase: "Esta semana los platos se quedaron en el fregadero tres noches. Siento cansancio, porque necesito apoyo. ¿Podríamos repartirnos los días?" }] });
  if (desde === "sola" || desde === "dos") return <SemillaCompletada config={SEMILLA_13} mias={mias} mochi={{ mia: mias, suya: desde === "dos" ? { meCuesta: "pedir" } : null, abierto: desde === "dos" }}
    nombreYo="Ana" nombrePareja="Dani" claveLocal="prueba" onActualizar={c => setMias(m => ({ ...m, ...c }))} onCerrar={() => setDesde(null)} />;
  if (desde) return <LessonFlow key={desde} config={SEMILLA_13} guardado={avance?.pantalla ? avance : { pantalla: desde, respuestas: desde === "c_siento" ? { cPaso: { texto: "Los platos se quedaron tres noches" } } : {} }}
    onGuardarProgreso={setAvance} onCerrar={() => setDesde(null)} onAtrasInicio={() => setDesde(null)} onTerminar={() => setDesde(null)}
    onCrearRetoRutina={(c, r) => ({ ...r, id: "prueba" })} onGuardarFrasquito={nada} onGuardarLibreta={nada} onCrearReto={nada} onCrearPlan={nada} nombreYo="Ana" nombrePareja="Dani" claveLocal="prueba" suyas={desde === "cuesta" ? { meCuesta: "pedir" } : null} />;
  const abrir = p => () => { setAvance(null); setDesde(p); };
  return (
    <main style={{ maxWidth: 360, margin: "0 auto", padding: "80px 20px", fontFamily: "Nunito", color: "#3F2F5A", textAlign: "center" }}>
      <h1 style={{ font: "800 30px 'Baloo 2'", margin: 0 }}>Prueba de la Semilla 13</h1>
      <button style={boton} onClick={abrir("lectura")}>Desde el principio</button>
      <button style={boton} onClick={abrir("observacion")}>Los juegos</button>
      <button style={boton} onClick={abrir("necesidad_1")}>Los frascos</button>
      <button style={boton} onClick={abrir("c_paso")}>Mi mensaje</button>
      <button style={boton} onClick={abrir("cuesta")}>Ollitas, misión y final</button>
      <button style={boton} onClick={abrir("sola")}>Al volver: esperando a Dani</button>
      <button style={boton} onClick={abrir("dos")}>Al volver: ya terminaron los dos</button>
      {avance?.pantalla && <button style={{ ...boton, background: "#3F2F5A" }} onClick={() => setDesde(avance.pantalla)}>Seguir donde me quedé</button>}
    </main>
  );
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
