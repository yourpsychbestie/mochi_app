// Cada contacto que elige se cose en la cobija; tocar un parche lo descose.
import React from "react";
import { alternarOpcion, opcionDesactivada } from "../../../logic/leccionFlow";
import { LUGARES } from "../../../logic/cobija";
import { Encabezado, Ficha, Fila, TituloBandeja } from "../jacaranda/base";
import { Aguja, COLOR, Cobija, Imagen, Lienzo, PANDA, PISO, Sala, Sillon } from "./dibujos";
import { conPareja } from "./base";

const elegidos = (p, r) => (r[p.campo] || []).map(id => p.opciones.find(o => o.id === id)).filter(Boolean);

export default function Parches({ p, respuestas, setResp, nombrePareja }) {
  const parches = elegidos(p, respuestas);
  const pobre = parches.length === 1 && parches[0].excluyente;
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <Lienzo piso={PISO} corto={{ y0: 292, alto: 316 }} minimo="min(250px, 26vh)">
        <Sala /><Sillon />
        <Imagen src={PANDA.a} x={66} y={300} w={131} /><Imagen src={PANDA.b} x={193} y={300} w={131} />
        <Cobija y={424} h={78} parches={parches} onQuitar={id => setResp({ [p.campo]: alternarOpcion(p, respuestas[p.campo], id) })} />
        {/* La aguja espera en el último lugar vacío, sin tapar el "+" del que sigue */}
        {!pobre && parches.length < LUGARES.length - 1 && <Aguja x={254} y={498} />}
      </Lienzo>
    </>
  );
}
Parches.fondo = "#FFE3D3";
Parches.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo] || [];
  return (
    <>
      <TituloBandeja aria-live="polite">{v.length >= p.max ? p.lleno : p.bandeja}</TituloBandeja>
      {/* Alto fijo para que la cobija no brinque al irse acabando los parches */}
      <div style={{ minHeight: 99 }}><Fila>
        {p.opciones.filter(o => !v.includes(o.id)).map(o => (
          <Ficha key={o.id} color={COLOR[o.id]} disabled={opcionDesactivada(p, v, o.id)} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })}>{o.label}</Ficha>
        ))}
      </Fila></div>
    </>
  );
};
