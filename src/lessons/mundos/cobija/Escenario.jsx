// El marco de la cobija: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mcCose { from { transform: scale(.6); opacity: 0; } 65% { transform: scale(1.08); opacity: 1; } to { transform: none; } }
@keyframes mcBrilla { 50% { opacity: .35; } }
@keyframes mcLlama { 0%, 100% { transform: none; } 50% { transform: scale(1.04, .95); } }
@keyframes mcAguja { 0%, 100% { transform: none; } 50% { transform: translate(-5px, 4px); } }
@keyframes mcGlobo { from { transform: scale(.7); opacity: 0; } 65% { transform: scale(1.05); opacity: 1; } to { transform: none; } }
@keyframes mcCarta { from { transform: translateX(60px) rotate(6deg); opacity: 0; } to { transform: none; opacity: 1; } }
.mundo-jacaranda p { text-wrap: balance; }
.mc-parche { animation: mcCose .4s ease-out; }
.mc-brilla { animation: mcBrilla 3.4s ease-in-out infinite; }
.mc-llama { transform-origin: 22px 56px; animation: mcLlama 1.6s ease-in-out infinite; }
.mc-aguja { animation: mcAguja 1.8s ease-in-out infinite; }
.mc-globo { animation: mcGlobo .35s ease-out; }
.mc-carta { animation: mcCarta .35s ease-out; }
@media (max-height: 740px) { .mc-adorno { display: none !important; } .mc-mazo { height: 52px !important; margin-top: 12px !important; } .mc-globo { font-size: 19px !important; } .mc-tapados { flex: none !important; height: 88px; } } /* en pantallas bajitas, primero las opciones */
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda [class^="mc-"] { animation: none !important; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
