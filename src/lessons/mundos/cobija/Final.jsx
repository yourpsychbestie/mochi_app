import React from "react";
import { T } from "../../ui";
import { Encabezado, Nota } from "../jacaranda/base";
import { C, Cobija, Imagen, Lienzo, PANDA, PISO, Sala, Sillon } from "./dibujos";
import { conPareja } from "./base";

export const parchesDe = (config, ids) => (ids || []).map(id => config.pantallas.parches.opciones.find(o => o.id === id)).filter(Boolean);
export const SalaLista = ({ parches }) => (
  <Lienzo piso={PISO} corto={{ y0: 288, alto: 320 }}>
    <Sala fiesta /><Sillon /><Imagen src={PANDA.corazon} x={92} y={296} w={206} />
    <Cobija y={452} h={64} parches={parches} />
  </Lienzo>
);

export default function Final({ p, respuestas, config, nombrePareja, suyas }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(suyas ? p.yaTermino : p.subtitulo, nombrePareja)}</Encabezado>
      <SalaLista parches={parchesDe(config, respuestas.contactoFavorito)} />
    </>
  );
}
Final.fondo = "#FFD9CF";
Final.Barra = ({ p, respuestas, config }) => {
  const { gesto } = config.resultado(respuestas);
  return (
    <>
      {gesto && (
        <div style={{ padding: "11px 14px", borderRadius: 18, border: `2.2px solid ${C.linea}`, background: "#FDE0E8", textAlign: "center" }}>
          <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.25 }}>{gesto.texto}</div>
          <div style={{ color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.yaEsta} · {gesto.detalle}</div>
        </div>
      )}
      <Nota>{p.nota}</Nota>
    </>
  );
};
