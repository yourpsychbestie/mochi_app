// El marco de la calle: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";
import { C, TARDE } from "./dibujos";

const CSS = `
@keyframes maRespira { 50% { transform: scale(1.015); } }
@keyframes maSale { from { transform: scale(.7); opacity: 0; } 65% { transform: scale(1.05); opacity: 1; } to { transform: none; } }
.ma-respira { transform-box: fill-box; transform-origin: 50% 100%; animation: maRespira 5s ease-in-out infinite; }
.ma-sale { transform-box: fill-box; transform-origin: 50% 100%; animation: maSale .4s ease-out; }
.mundo-calle .ma-segundo { height: 50px !important; border: 2.2px solid ${C.linea} !important; border-radius: 18px !important; background: #fff !important; color: ${C.tinta} !important; }
.mundo-calle textarea:focus-visible { outline: 3px solid ${C.lila} !important; outline-offset: 1px; }
@media (prefers-reduced-motion: reduce) { .mundo-calle [class^="ma-"], .mundo-calle svg g { animation: none !important; transition: none !important; } }
`;

export default function Escenario({ fondo = TARDE, ...props }) {
  return <div className="mundo-calle"><style>{CSS}</style><Marco fondo={fondo} {...props} /></div>;
}
