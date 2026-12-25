// El mismo marco del puente, con lluvia y un paraguas que se mueve.
import React from "react";
import Marco from "../puente/Escenario";

const CSS = `
@keyframes mgLluvia { from { transform: translate(4px, -14px); opacity: 0; } 35%, 70% { opacity: 1; } to { transform: translate(-4px, 14px); opacity: 0; } }
@keyframes mgNube { from { transform: scale(.4); opacity: 0; } 65% { transform: scale(1.08); opacity: 1; } to { transform: none; } }
@keyframes mgTiembla { 25% { transform: rotate(-5deg); } 75% { transform: rotate(5deg); } }
@keyframes mgSale { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }
.mg-gota { animation: mgLluvia 1.3s linear infinite; }
.mg-nube { animation: mgNube .38s ease-out; }
.mg-mueve { transition: transform .5s cubic-bezier(.3, 1.4, .5, 1); }
.mg-tiembla { transform-box: fill-box; transform-origin: 50% 100%; animation: mgTiembla .3s 2; }
.mg-sale { animation: mgSale .7s ease-out; }
@media (prefers-reduced-motion: reduce) { .mundo-jacaranda [class^="mg-"] { animation: none !important; transition: none !important; } }
`;

export default function Escenario(props) {
  return <><style>{CSS}</style><Marco {...props} /></>;
}
