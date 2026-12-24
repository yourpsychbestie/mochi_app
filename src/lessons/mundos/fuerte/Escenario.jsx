// El marco del fuerte: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus propios movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mfCojin { from { transform: translateY(70px) scale(.8); opacity: 0; } 65% { transform: translateY(-7px) scale(1.04); opacity: 1; } to { transform: none; } }
@keyframes mfLuz { from { transform: scale(.4); } to { transform: none; } }
@keyframes mfBrilla { 50% { opacity: .35; } }
@keyframes mfZ { 0%, 100% { transform: none; } 50% { transform: translateY(-6px); } }
@keyframes mfFlecha { 50% { transform: translateY(7px); } }
@keyframes mfPieza { from { transform: translateY(-12px); } 65% { transform: translateY(3px); } to { transform: none; } }
.mf-cojin { animation: mfCojin .45s ease-out; }
.mf-toca::after { content: ""; position: absolute; inset: -12px 0; }
.mf-luz { animation: mfLuz .35s ease-out; }
.mf-brilla { animation: mfBrilla 3.4s ease-in-out infinite; }
.mf-z { animation: mfZ 2.6s ease-in-out infinite; }
.mf-flecha { animation: mfFlecha 1.4s ease-in-out infinite; }
.mf-pieza { animation: mfPieza .4s ease-out; }
.mf-cel { transition: left .5s ease-in-out, top .5s ease-in-out, transform .5s; }
.mf-noche h1 { color: #fff !important; } .mf-noche p { color: #EFE7FF !important; }
@media (max-height: 740px) { .mf-adorno { display: none !important; } } /* en pantallas bajitas, primero las opciones */
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda .mf-brilla, .mundo-jacaranda .mf-z, .mundo-jacaranda .mf-flecha { animation: none !important; } .mf-cel { transition: none; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
