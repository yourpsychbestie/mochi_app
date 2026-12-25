import React from "react";
import { C, Capa, Charco, GRIS, Lienzo, NOTA, Nube, Panda, Pasto, Prado, Tormenta, TORMENTA } from "./dibujos";
import { COLORES, Encabezado, Opcion, Privado, Recuadro } from "./base";

export default function Exploto({ p }) {
  return (
    <>
      <Encabezado largo titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={200} alto={268}>
        <Capa><Nube x={-20} y={212} w={90} color={GRIS} /><Prado /><Tormenta x={246} y={204} w={130} /><Charco x={8} y={400} w={76} /><Pasto en={[[350, 400]]} /></Capa>
        <Panda id="sentir" x={85} piso={462} w={220} />
      </Lienzo>
    </>
  );
}
Exploto.fondo = TORMENTA;
Exploto.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo], o = p.opciones.find(x => x.id === v);
  return (
    <>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {p.opciones.map((x, i) => <Opcion key={x.id} alto={40} on={v === x.id} color={x.sinRetro ? "#fff" : COLORES[i]} onClick={() => setResp({ [p.campo]: x.id })}><span style={{ fontSize: 15 }}>{x.label}</span></Opcion>)}
      </div>
      <div aria-live="polite">{o && !o.sinRetro && <div key={v} className="mk-sale"><Recuadro color={NOTA}>{p.retro.texto}</Recuadro></div>}</div>
      <div style={{ marginTop: 10 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
