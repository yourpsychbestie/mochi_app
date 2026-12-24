// Cinco cajones para guardar pistas. Se toca un cajón y la bandeja enseña qué podría ir ahí.
import React from "react";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { Encabezado, EscribirPropio, Ficha, Fila, TituloBandeja } from "../jacaranda/base";
import { alternarPista, cajonAbierto, cajonLleno, escribirPista, pistasGuardadas } from "../../../logic/comoda";
import Ayuda from "./Ayuda";
import { C, Comoda, LUGARES } from "./dibujos";

export default function Cajones({ p, respuestas, setResp, nombrePareja }) {
  const abierto = cajonAbierto(p, respuestas);
  const fila = LUGARES[p.cajones.indexOf(abierto)].fila;
  const cuantas = c => pistasGuardadas(p, respuestas, c.id).length;
  return (
    <>
      <Encabezado titulo={conNombre(p.titulo, nombreO(nombrePareja))}>{p.subtitulo}</Encabezado>
      <Comoda cajones={p.cajones} conTexto alturas={[0, 1, 2].map(i => (i === fila ? 124 : 52))} abiertos={[abierto.id]} cosasDe={id => pistasGuardadas(p, respuestas, id)}
        alTocar={id => setResp({ cajon: id })} etiqueta={c => `${c.label}: ${cuantas(c) === 1 ? "1 pista" : `${cuantas(c)} pistas`}`} />
    </>
  );
}
Cajones.fondo = C.pared;
const COLOR = [C.rosa, C.amarillo, C.azul, C.verde];
Cajones.Barra = ({ p, respuestas, setResp }) => {
  const c = cajonAbierto(p, respuestas);
  const guardadas = pistasGuardadas(p, respuestas, c.id);
  const lleno = cajonLleno(respuestas, c.id);
  return (
    <>
      <TituloBandeja aria-live="polite">{c.pregunta}</TituloBandeja>
      <Ayuda>{p.ayuda}</Ayuda>
      <Fila key={c.id} role="group" aria-label={c.pregunta}>
        {[...c.opciones, ...guardadas.filter(x => x.propia)].map((o, i) => {
          const on = guardadas.some(x => x.id === o.id);
          return <Ficha key={o.id} aria-pressed={on} orilla={on} color={on ? COLOR[i % 4] : "#fff"} disabled={!on && lleno} onClick={() => setResp(alternarPista(respuestas, c.id, o.id))}>{o.label}</Ficha>;
        })}
        <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={32} disabled={lleno} onAgregar={t => setResp(escribirPista(p, respuestas, c.id, t))} />
      </Fila>
    </>
  );
};
