// El marco de la casita: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus propios movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mcLuz { 0% { filter: brightness(1.7); } 100% { filter: none; } }
@keyframes mcLatido { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.09); } }
@keyframes mcBrilla { 50% { opacity: .35; } }
@keyframes mcCae { from { transform: translateY(-34px); opacity: 0; } 65% { transform: translateY(5px); opacity: 1; } to { transform: none; } }
@keyframes mcVoltea { from { transform: perspective(700px) rotateY(85deg); } to { transform: none; } }
@keyframes mcFlota { 50% { transform: translateY(-9px); } }
.mc-luz { animation: mcLuz .5s ease-out; }
.mc-latido { animation: mcLatido 1.8s ease-in-out infinite; }
.mc-brilla { animation: mcBrilla 3.4s ease-in-out infinite; }
.mc-cae { animation: mcCae .4s ease-out; }
.mc-voltea { animation: mcVoltea .32s ease-out; }
.mc-flota { animation: mcFlota 3s ease-in-out infinite; }
.mc-mueve { transition: transform .35s ease-out; }
.mc-noche h1 { color: #fff !important; } .mc-noche p { color: #FFE9B0 !important; }
.mc-rango:focus-visible + .mc-perilla { outline: 3px solid #3F2F5A; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda .mc-latido, .mundo-jacaranda .mc-brilla, .mundo-jacaranda .mc-flota { animation: none !important; } .mc-mueve { transition: none; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
