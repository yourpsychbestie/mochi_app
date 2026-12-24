// El marco de la cómoda: el mismo de la jacaranda con sus propios movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mcGuarda { from { transform: translateY(-46px) scale(.7); opacity: 0; } 60% { transform: translateY(4px) scale(1.05); opacity: 1; } to { transform: none; } }
@keyframes mcTapa { from { transform: translateY(-16px); } 60% { transform: translateY(3px); } to { transform: none; } }
@keyframes mcBrilla { 50% { opacity: .35; } }
.mc-guarda { animation: mcGuarda .45s ease-out; }
.mc-tapa { animation: mcTapa .4s ease-out; }
.mc-brilla { animation: mcBrilla 3.4s ease-in-out infinite; }
.mc-cajon, .mc-frente { transition: top .28s ease, height .28s ease; }
@media (max-height: 700px) { .mc-adorno { display: none !important; } } /* en pantallas bajitas, primero las opciones */
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda .mc-brilla, .mc-guarda, .mc-tapa { animation: none !important; } .mc-cajon, .mc-frente { transition: none; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
