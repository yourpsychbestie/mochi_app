// Página de prueba de la casita (solo con el servidor de desarrollo). Sin cuenta ni internet.
// ?cuarto=cocina|sala|recamara|bano · ?nueva (muestra de la Sala rediseñada) · ?noche
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import CasaMapa from "../../src/components/CasaMapa";
import { CUARTOS } from "../../src/content/casa";
import { claveMueble } from "../../src/logic/casa";
import sala from "./nueva/sala-app.svg?raw";

const q = new URLSearchParams(location.search), nueva = q.has("nueva");
localStorage.setItem("mochi-pista-casa", "9");
const garden = Object.fromEntries(CUARTOS.flatMap(c => c.muebles.filter(() => !(nueva && c.id === "sala")).map(m => [claveMueble(m.id), true])));
const avance = { lessonsDone: Object.fromEntries([...Array(9)].map((_, i) => [i, { owner: true }])) };
function Prueba() {
  const [cuarto, setCuarto] = useState(q.get("cuarto") || "sala");
  useEffect(() => {
    if (!nueva) return;
    const d = document.createElement("div");
    d.style.cssText = "position:absolute;left:1330px;top:0;z-index:1";
    d.innerHTML = sala;
    d.querySelectorAll("image").forEach(i => { i.style.position = "static"; });
    document.querySelector(".jm-mapa").append(d);
  }, []);
  return <div style={{ maxWidth: 480, margin: "0 auto" }}><CasaMapa garden={garden} accessories={{}} night={q.has("noche")} cuarto={cuarto} onCuarto={setCuarto} avance={avance} onPet={() => {}} onSalir={() => {}} /></div>;
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
