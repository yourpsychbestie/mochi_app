// El marco del puente: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mpTabla { from { transform: translateY(46px) scale(.85); opacity: 0; } 65% { transform: translateY(-4px); opacity: 1; } to { transform: none; } }
@keyframes mpBrinca { 0%, 100% { transform: none; } 45% { transform: translateY(-30px); } }
@keyframes mpSuena { 0%, 60%, 100% { transform: none; } 10%, 30%, 50% { transform: rotate(11deg); } 20%, 40% { transform: rotate(-11deg); } }
@keyframes mpGlobo { from { transform: scale(.7); opacity: 0; } 65% { transform: scale(1.05); opacity: 1; } to { transform: none; } }
@keyframes mpAgua { 50% { transform: translateX(9px); } }
@keyframes mpFiesta { from { transform: translateY(-46px) rotate(-120deg); opacity: 0; } to { transform: none; opacity: 1; } }
.mp-tabla { animation: mpTabla .42s ease-out; }
.mp-brinca { animation: mpBrinca .42s ease-out; }
.mp-suena { transform-origin: 32px 0; animation: mpSuena 2.4s ease-in-out infinite; }
.mp-globo { transform-origin: 60% 100%; animation: mpGlobo .35s ease-out; }
.mp-agua { animation: mpAgua 4s ease-in-out infinite; }
.mp-fiesta { transform-box: fill-box; transform-origin: center; animation: mpFiesta .8s ease-out backwards; }
@media (max-height: 740px) { .mp-adorno { display: none !important; } .mp-escala { gap: 5px !important; } .mp-escala > button { min-height: 38px !important; } } /* en pantallas bajitas, primero las opciones */
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda [class^="mp-"] { animation: none !important; transition: none !important; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
