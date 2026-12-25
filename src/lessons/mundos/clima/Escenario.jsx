// El marco del clima: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mkGota { 0% { transform: translateY(-5px); opacity: .2; } 40% { opacity: 1; } 100% { transform: translateY(7px); opacity: .2; } }
@keyframes mkSol { to { transform: rotate(45deg); } }
@keyframes mkVeleta { 50% { transform: scaleX(.72); } }
@keyframes mkRespira { 50% { transform: scale(1.018); } }
@keyframes mkSale { from { transform: scale(.7); opacity: 0; } 65% { transform: scale(1.05); opacity: 1; } to { transform: none; } }
@keyframes mkTiembla { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
.mk-gota { animation: mkGota 1.8s linear infinite; }
.mk-sol { animation: mkSol 9s linear infinite; }
.mk-veleta { animation: mkVeleta 5s ease-in-out infinite; }
.mk-respira { transform-origin: 50% 100%; animation: mkRespira 5s ease-in-out infinite; }
.mk-sale { animation: mkSale .35s ease-out; }
.mk-tiembla { animation: mkTiembla .15s ease-out 2; }
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda [class^="mk-"] { animation: none !important; transition: none !important; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
