// El marco del estanque: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes meAgua { 50% { transform: translateX(8px); } }
@keyframes meNada { 50% { transform: translate(-7px, 5px) rotate(-6deg); } }
@keyframes meRespira { 50% { transform: scale(1.018); } }
@keyframes meSale { from { transform: scale(.7); opacity: 0; } 65% { transform: scale(1.05); opacity: 1; } to { transform: none; } }
@keyframes meFlota { 50% { transform: translateY(-7px); } }
@keyframes meVibra { 25% { transform: translate(-2px, 1px); } 75% { transform: translate(2px, -1px); } }
@keyframes meSube { from { transform: translateY(24px); opacity: 0; } 30% { opacity: 1; } to { transform: translateY(-70px); opacity: 0; } }
.me-agua { animation: meAgua 4s ease-in-out infinite; }
.me-koi { animation: meNada 5s ease-in-out infinite; }
.me-respira { transform-origin: 50% 100%; animation: meRespira 5s ease-in-out infinite; }
.me-sale { animation: meSale .35s ease-out; }
.me-flota { animation: meFlota 2.6s ease-in-out infinite; }
.me-vibra { animation: meVibra 110ms linear infinite; }
.me-sube { animation: meSube 1.5s linear infinite; }
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda [class^="me-"] { animation: none !important; transition: none !important; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
