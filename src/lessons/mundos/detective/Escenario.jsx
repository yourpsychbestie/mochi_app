// El marco del detective: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus propios movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mdClava { from { transform: translateY(-22px) rotate(-4deg); opacity: 0; } 65% { transform: translateY(4px) rotate(1deg); opacity: 1; } to { transform: none; } }
@keyframes mdVoltea { from { transform: perspective(700px) rotateX(80deg); } to { transform: none; } }
@keyframes mdSello { from { transform: scale(1.8) rotate(-14deg); opacity: 0; } 70% { transform: scale(.94) rotate(-4deg); opacity: 1; } to { transform: rotate(-4deg); } }
@keyframes mdCarta { from { transform: translateY(28px); } to { transform: none; } }
@keyframes mdFlota { 50% { transform: translateY(-6px); } }
.md-clava { animation: mdClava .38s ease-out; }
.md-voltea { animation: mdVoltea .32s ease-out; }
.md-sello { animation: mdSello .4s ease-out forwards; }
.md-carta { animation: mdCarta .35s ease-out; }
.md-flota { animation: mdFlota 3.4s ease-in-out infinite; }
.md-campo:focus-within { outline: 3px solid #3F2F5A; outline-offset: 1px; }
@media (max-height: 700px) { .md-panda { max-height: 104px !important; } }
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda .md-flota { animation: none !important; } .md-sello { transform: rotate(-4deg); } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
