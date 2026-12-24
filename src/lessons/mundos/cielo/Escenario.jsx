// El marco del cielo: el mismo de la jacaranda (botones redondos, bandeja de papel y botón a la vista) con sus movimientos.
import React from "react";
import Marco from "../jacaranda/Escenario";

const CSS = `
@keyframes mzPrende { from { transform: scale(.3) rotate(-40deg); } 60% { transform: scale(1.25) rotate(8deg); } to { transform: none; } }
@keyframes mzGira { to { transform: rotate(360deg); } }
@keyframes mzBrilla { 50% { opacity: .3; } }
@keyframes mzGlobo { from { transform: scale(.7); opacity: 0; } 65% { transform: scale(1.05); opacity: 1; } to { transform: none; } }
@keyframes mzSalta { 0%, 100% { transform: none; } 40% { transform: translateY(-14px); } }
.mundo-jacaranda p { text-wrap: balance; }
.mz-prende { animation: mzPrende .5s ease-out; }
.mz-rayos { animation: mzGira 60s linear infinite; }
.mz-brilla { animation: mzBrilla 3.2s ease-in-out infinite; }
.mz-globo { animation: mzGlobo .35s ease-out; }
.mz-salta { animation: mzSalta .55s ease-out; }
.mz-nube { transition: transform .6s cubic-bezier(.3,1.3,.5,1), opacity .6s; }
.mz-sol { transition: transform .6s cubic-bezier(.3,1.5,.5,1); }
/* en pantallas bajitas la escena se encoge: su letra crece y las tarjetas dejan ver la bandeja */
@media (max-height: 740px) {
  .mz-dice { font-size: 23px !important; } .mz-nombre { font-size: 17px !important; max-width: 120px !important; } .mz-letrero { font-size: 17.5px !important; } .mz-malrato { font-size: 19px !important; top: 36px !important; }
  .mz-tarjetas { grid-auto-rows: 120px !important; padding-top: 12px !important; padding-bottom: 12px !important; } .mz-tarjeta { min-height: 0 !important; padding: 8px !important; gap: 4px !important; } .mz-tarjeta svg:not([width]), .mz-tarjeta img { height: 50px !important; }
}
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda [class^="mz-"] { animation: none !important; transition: none !important; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
