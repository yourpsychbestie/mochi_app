// Página de prueba de la casita (solo con el servidor de desarrollo). Sin cuenta ni internet.
// ?cuarto=cocina|sala|recamara|bano · ?noche
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import CasaMapa from "../../src/components/CasaMapa";
import { CUARTOS } from "../../src/content/casa";
import { claveMueble } from "../../src/logic/casa";

const q = new URLSearchParams(location.search);
localStorage.setItem("mochi-pista-casa", "9");
const garden = Object.fromEntries(CUARTOS.flatMap(c => c.muebles.map(m => [claveMueble(m.id), true])));
const avance = { lessonsDone: Object.fromEntries([...Array(9)].map((_, i) => [i, { owner: true }])) };
function Prueba() {
  const [cuarto, setCuarto] = useState(q.get("cuarto") || "sala");
  return <div style={{ maxWidth: 480, margin: "0 auto" }}><CasaMapa garden={garden} accessories={{}} night={q.has("noche")} cuarto={cuarto} onCuarto={setCuarto} avance={avance} onPet={() => {}} onSalir={() => {}} /></div>;
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
