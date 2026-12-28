// Pon en orden los 4 pasos: cada paso que entra en su lugar despeja una nube y le deja su número.
import React from "react";
import { T } from "../../ui";
import { ordenTerminado, tocarEnOrden } from "../../../logic/leccionFlow";
import { C, Capa, Charco, Flores, GRIS, Gotas, Lienzo, NOTA, Nube, Panda, Pasto, Prado, TORMENTA } from "./dibujos";
import { Encabezado, Letras, Pregunta, Recuadro, Renglon } from "./base";

const estadoDe = (p, r) => (r[p.campo]?.terminado ? { puestas: p.tarjetas.map(t => t.id) } : r[p.campoJuego] || {});

export default function Ordenar({ p, respuestas }) {
  const { puestas = [] } = estadoDe(p, respuestas);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={184} alto={328}>
        <Capa><Prado /><Charco x={8} y={440} w={70} /><Flores en={[[340, 400, C.rosa]]} /><Pasto en={[[346, 470]]} />
          {p.tarjetas.map((t, k) => {
            const x = 8 + k * 95, on = k < puestas.length;
            return (
              <g key={`${t.id}_${on}`}>
                {!on && <Gotas w={8} en={[[x + 24, 240], [x + 54, 240]]} />}<Nube x={x} y={190} w={88} h={46} color={on ? "#fff" : GRIS} />
                <text x={x + 45} y={on ? 224 : 222} textAnchor="middle" fill={on ? C.fuerteTexto : C.tinta} style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: on ? 25 : 20 }}>{on ? t.letra : k + 1}</text>
              </g>
            );
          })}
        </Capa>
        <Panda id="stop" x={85} piso={502} w={220} />
      </Lienzo>
    </>
  );
}
Ordenar.fondo = TORMENTA;
Ordenar.Barra = ({ p, respuestas, setResp }) => {
  const estado = estadoDe(p, respuestas), { puestas = [], ultima } = estado;
  if (ordenTerminado(p, estado)) return <><Pregunta>{p.retro.texto}</Pregunta><Letras letras={p.tarjetas} /></>;
  const tocar = id => {
    const nuevo = tocarEnOrden(p, estado, id);
    setResp({ [p.campoJuego]: { ...nuevo, intentos: (estado.intentos || 0) + 1 }, ...(ordenTerminado(p, nuevo) ? { [p.campo]: { terminado: true } } : {}) });
  };
  return (
    <>
      <Pregunta id="mk-orden">{puestas.length ? p.sigue : p.primero}</Pregunta>
      <div role="group" aria-labelledby="mk-orden" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {p.revueltas.map((id, i) => {
          const t = p.tarjetas.find(x => x.id === id), puesta = puestas.includes(id), mal = ultima && !ultima.ok && ultima.id === id;
          return <Renglon key={`${id}_${mal ? estado.intentos : 0}`} className={mal ? "mk-tiembla" : "ml-press"} letra={p.sinNumero ? null : t.letra} nombre={t.nombre} color={[C.azul, C.rosa, C.lila, C.amarillo][i]} apagado={puesta} disabled={puesta} onClick={() => tocar(id)} />;
        })}
      </div>
      <div aria-live="polite">{ultima && !ultima.ok && <Recuadro color={NOTA}>{p.equivocada}</Recuadro>}</div>
    </>
  );
};
