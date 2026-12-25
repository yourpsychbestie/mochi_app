// Prueba suelta: el Jardín con la tarjeta "Hoy" cuando falta la pareja, y con un jardín ya decorado
import "../../src/fonts";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import Hoy from "../../src/components/Hoy";
import JardinMapa from "../../src/components/JardinMapa";
const falta = !location.search.includes("junta");
const nodos = [{ kind: "conoce", key: "q", status: "current", suParte: true }];
const Prueba = () => {
  const [r, setR] = useState({ seleccion: ["n_comoTeFue"], dias: {} });
  return <div style={{ background: "#f3ecfb", minHeight: "100vh" }}>
    <JardinMapa compacto falta={falta ? "b" : null} alto={falta ? "clamp(220px, 32dvh, 340px)" : "clamp(250px, 40dvh, 420px)"} tapa={62} garden={falta ? {} : { cherry: true, pond: true, heart_gate: true, lantern2: true }} water={60}
      gratitud={falta ? [] : [{ id: "a", time: "2026-12-01T10:00:00Z", texto: "x" }]} onEntrar={() => alert("casita")} />
    <Hoy nodos={falta ? [] : nodos} raices={r} estado={null} fecha="2026-12-25" pareja={falta ? "tu pareja" : "Maximiliano Alejandro"} falta={falta}
      onHabito={h => setR({ ...r, dias: { "2026-12-25": [h.id] } })} onPaso={() => {}} onInvitar={() => {}} onDecorar={() => {}} onJuegos={() => {}} />
  </div>;
};
createRoot(document.getElementById("raiz")).render(<Prueba />);
