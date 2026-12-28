// El marco de las golondrinas: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus vuelos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mgPop { from { transform: scale(0); } 65% { transform: scale(1.18); } to { transform: none; } }
@keyframes mgAleteo { 0%, 100% { transform: none; } 50% { transform: scaleY(.62); } }
@keyframes mgFlota { 0%, 100% { transform: none; } 50% { transform: translateY(-6px); } }
@keyframes mgLlega { from { transform: translate(190px, -70px); } to { transform: none; } }
@keyframes mgVoltea { from { transform: rotateX(80deg); } to { transform: none; } }
@keyframes mgCae { 0% { transform: translateY(-30px); opacity: 0; } 25%, 70% { opacity: 1; } 100% { transform: translateY(60px); opacity: 0; } }
.mundo-jacaranda p { text-wrap: balance; }
.mundo-jacaranda .ml-primario.ml-primario:disabled { background: #E6DDF0 !important; box-shadow: 0 5px 0 #C9BDD8 !important; color: #5D4C7A !important; opacity: 1 !important; }
.mg-pop { transform-box: fill-box; transform-origin: 50% 100%; animation: mgPop .4s ease-out backwards; }
.mg-ala { transform-origin: 62px 60px; animation: mgAleteo .5s ease-in-out infinite; }
.mg-flota { animation: mgFlota 2.4s ease-in-out infinite; }
.mg-llega { animation: mgLlega .8s ease-out; }
.mg-vuela { transition: transform .85s cubic-bezier(.45, .05, .4, 1), opacity .3s .55s; }
.mg-voltea { animation: mgVoltea .3s ease-out; }
.mg-cae { animation: mgCae 4.5s linear infinite; }
@media (max-height: 740px) { .mg-adorno { display: none !important; } } /* en pantallas bajitas, primero las opciones */
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda [class^="mg-"] { animation: none !important; transition: none !important; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
