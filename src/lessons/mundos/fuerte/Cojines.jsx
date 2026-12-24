// Cada cojín que mete al fuerte prende un foquito; tocarlo adentro lo saca.
import React from "react";
import { alternarCojin, cojinesElegidos, meterPropio, MAX_COJINES } from "../../../logic/fuerte";
import { EscribirPropio, Encabezado, Ficha, Fila, TituloBandeja } from "../jacaranda/base";
import { COLORES, Cojin, Fuerte, Imagen, Lienzo, PANDA, PISO } from "./dibujos";

// Hasta 3, como en el diseño; con más, los otros dos van atrás, a los lados
const TRES = [[38, 528], [145, 538], [252, 528]];
const CINCO = [[38, 540], [145, 550], [252, 540], [2, 486], [288, 486]];
const colorDe = (p, r, id) => {
  const i = p.opciones.findIndex(o => o.id === id);
  return COLORES[(i >= 0 ? i : p.opciones.length + (r.propios || []).findIndex(x => x.id === id)) % COLORES.length];
};

export default function Cojines({ p, respuestas, setResp }) {
  const dentro = cojinesElegidos(p, respuestas);
  const lugares = dentro.length > 3 ? CINCO : TRES;
  const enOrden = dentro.map((x, i) => ({ ...x, i })).sort((a, b) => (b.i > 2) - (a.i > 2)); // los de atrás se dibujan primero
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo piso={PISO} min="min(290px, 44vh)">{/* en pantallas chicas, cojines que se puedan tocar */}
        <Fuerte prendidos={dentro.length} />
        <Imagen src={PANDA.sentados} x={92} y={386} w={206} />
        {enOrden.map(x => (
          <Cojin key={x.id} x={lugares[x.i][0]} y={lugares[x.i][1]} color={colorDe(p, respuestas, x.id)} onClick={() => setResp(alternarCojin(respuestas, x.id))} aria-label={`Sacar del fuerte: ${x.label}`}>{x.label}</Cojin>
        ))}
      </Lienzo>
    </>
  );
}
Cojines.fondo = "#DCCDF8";
Cojines.Barra = ({ p, respuestas, setResp }) => {
  const dentro = respuestas.cojines || [];
  const lleno = dentro.length >= MAX_COJINES;
  return (
    <>
      <TituloBandeja aria-live="polite">{lleno ? p.lleno : p.bandeja}</TituloBandeja>
      {/* Alto fijo de dos renglones para que el fuerte no brinque al irse acabando los cojines */}
      <div style={{ minHeight: 98 }}><Fila>
        {p.opciones.filter(o => !dentro.includes(o.id)).map(o => <Ficha key={o.id} color={colorDe(p, respuestas, o.id)} disabled={lleno} onClick={() => setResp(alternarCojin(respuestas, o.id))}>{o.label}</Ficha>)}
        <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={28} disabled={lleno} onAgregar={t => setResp(meterPropio(p, respuestas, t))} />
      </Fila></div>
    </>
  );
};
