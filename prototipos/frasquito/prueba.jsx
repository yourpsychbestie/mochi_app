// Página de prueba de "Mi frasquito" (solo con el servidor de desarrollo; frases inventadas, sin cuenta).
// ?n=12 cambia cuántas frases hay · ?reto=0 quita el reto
import React from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import Frasquito from "../../src/lessons/Frasquito";

const q = new URLSearchParams(location.search);
const IDEAS = ["Me encanta cómo te ríes cuando algo te da pena.", "Gracias por esperarme con cena aunque llegue tarde.", "Admiro cómo cuidas a tu familia.", "Contigo hasta ir al súper es divertido.",
  "Me gusta que siempre me preguntes cómo me fue y de verdad te quedes a escuchar toda la historia, aunque sea la misma de ayer con mi jefe y ya te la sepas de memoria."];
const frases = Array.from({ length: Number(q.get("n") ?? 12) }, (_, i) => ({ id: `p${i * 37}`, texto: IDEAS[i % IDEAS.length] }));
const retos = q.get("reto") === "0" ? [] : [{ id: "r", estado: "pendiente", frase: IDEAS[0], canal: "nota" }];
createRoot(document.getElementById("raiz")).render(<Frasquito frasquito={frases} retos={retos} onBack={() => { document.title = "regresó"; }} />);
