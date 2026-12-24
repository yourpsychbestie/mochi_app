// Cada cuarto es una ayuda y prende su luz. Las de la bandeja cuelgan foquitos en el techo.
import React from "react";
import { agregarPropia, alternar, elegidas, estaLlena } from "../../../logic/casita";
import { EscribirPropio, Encabezado, Ficha, Fila, TituloBandeja } from "../jacaranda/base";
import { C, COLORES, Casa, Cuarto } from "./dibujos";

export default function Cuartos({ p, respuestas, setResp }) {
  const luces = elegidas(p, respuestas).map(x => x.id);
  const deMas = luces.filter(id => !p.cuartos.some(c => c.id === id)).length;
  return (
    <div className="mc-noche" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Casa corazon={luces.length > 0} foquitos={deMas}>
        {p.cuartos.map(c => { const on = luces.includes(c.id); return <Cuarto key={c.id} id={c.id} prendido={on} marca={on} onClick={() => setResp(alternar(p, respuestas, c.id))}>{c.label}</Cuarto>; })}
      </Casa>
    </div>
  );
}
Cuartos.fondo = C.noche;
Cuartos.Barra = ({ p, respuestas, setResp }) => {
  const luces = elegidas(p, respuestas);
  const llena = estaLlena(p, respuestas);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <Fila>
        {[...p.opciones, ...luces.filter(x => x.propia)].map((o, i) => { const on = luces.some(x => x.id === o.id); return <Ficha key={o.id} color={COLORES[i % COLORES.length]} orilla={on} aria-pressed={on} disabled={llena && !on} onClick={() => setResp(alternar(p, respuestas, o.id))}>{o.label}</Ficha>; })}
        <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={28} disabled={llena} onAgregar={t => setResp(agregarPropia(p, respuestas, t))} />
      </Fila>
    </>
  );
};
