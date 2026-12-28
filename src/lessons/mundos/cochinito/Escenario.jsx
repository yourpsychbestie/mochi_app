// El marco del cochinito: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mkEntra { 0% { transform: translateY(0); opacity: 1; } 75% { transform: translateY(62px); opacity: 1; } 100% { transform: translateY(74px) scale(.6); opacity: 0; } }
@keyframes mkSale { 0% { transform: translateY(66px) scale(.6); opacity: 0; } 30% { opacity: 1; } 100% { transform: none; opacity: 1; } }
@keyframes mkCae { from { transform: translateY(-46px); opacity: 0; } 70% { transform: translateY(3px); opacity: 1; } to { transform: none; } }
@keyframes mkFlota { 50% { transform: translateY(-6px); } }
@keyframes mkBrilla { 50% { opacity: .35; } }
@keyframes mkBrinca { 0%, 100% { transform: none; } 35% { transform: translateY(-5px) scale(1.015, .99); } 70% { transform: translateY(1px); } }
.mundo-jacaranda h1 + p, .mk-lineas { white-space: pre-line; }
.mundo-jacaranda p { text-wrap: balance; }
.mk-entra { animation: mkEntra .8s ease-in .1s both; }
.mk-sale { animation: mkSale .7s ease-out both; }
.mk-entra, .mk-sale { transform-box: fill-box; transform-origin: 50% 50%; }
.mk-cae { animation: mkCae .45s ease-out both; }
.mk-flota { animation: mkFlota 2.6s ease-in-out infinite; }
.mk-brilla { animation: mkBrilla 3.4s ease-in-out infinite; }
.mk-brinca { transform-origin: 180px 454px; animation: mkBrinca .5s ease-out .5s both; }
.mundo-jacaranda .ml-primario.ml-primario:disabled { background: #E6DDF0 !important; box-shadow: 0 5px 0 #C9BDD8 !important; color: #5D4C7A !important; opacity: 1 !important; }
.mj-pantalla:has(.mk-sin-linea) + div { border-top-color: transparent !important; }
@media (max-height: 760px) { .mk-moneda { display: none !important; } } /* en pantallas bajitas, primero los pasos */
@media (max-width: 385px) { .mundo-jacaranda h1 + p { white-space: normal; } }
@media (prefers-reduced-motion: reduce) { .mk-entra { opacity: 0; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
