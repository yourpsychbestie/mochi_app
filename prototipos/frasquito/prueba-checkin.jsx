// Página de prueba del check-in de la frase (solo con el servidor de desarrollo; frases inventadas, sin cuenta).
// ?larga=1 usa una frase larga
import React from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import CheckinReto from "../../src/lessons/CheckinReto";
import { PALABRAS_ANTERIOR } from "../../src/lessons/leccion1Anterior.config";

const larga = new URLSearchParams(location.search).get("larga") === "1";
const frase = larga ? "Me gusta que siempre me preguntes cómo me fue y de verdad te quedes a escuchar toda la historia, aunque sea la misma de ayer con mi jefe y ya te la sepas de memoria." : "Me encanta cómo te ríes cuando algo te da pena.";
const frasquito = [{ id: "a", texto: frase }, { id: "b", texto: "Admiro cómo cuidas a tu familia." }];
const fin = que => (...x) => { document.title = `${que} ${JSON.stringify(x)}`; };
createRoot(document.getElementById("raiz")).render(<CheckinReto config={PALABRAS_ANTERIOR} reto={{ id: "r", frase, canal: "persona" }} frasquito={frasquito}
  onHecho={fin("hecho")} onPosponer={() => fin("pospuesto")()} onCambiar={fin("cambiado")} onCerrar={() => fin("cerrado")()} />);
