// Lo que imagina que eligió su pareja. Es privado; se compara solo en su teléfono cuando los dos terminan.
import React from "react";
import { alternarOpcion, opcionDesactivada } from "../../../logic/leccionFlow";
import { TituloBandeja } from "../jacaranda/base";
import { C, Capa, DIBUJOS, Imagen, Lienzo, Mesa, ORILLA_VACIA, ORO, PANDA, VACIA } from "./dibujos";
import { Boton, Cabeza, Tarjeta, enRenglones, texto, titulo } from "./base";

export default function Adivina({ p, respuestas }) {
  const v = (respuestas[p.campo] || []).map(id => p.opciones.find(o => o.id === id)).filter(Boolean);
  return (
    <>
      <Cabeza p={p} />
      <Lienzo y0={222} alto={194} minimo="min(170px, 20vh)">
        <Capa><Mesa y={372} />
          <g stroke={C.linea} strokeWidth="2" fill="#fff"><circle cx="116" cy="300" r="5" /><circle cx="128" cy="286" r="8" /><rect x="134" y="232" width="240" height="92" rx="40" strokeWidth="2.2" /></g>
          {Array.from({ length: p.max }, (_, i) => (
            <g key={`${i}${v[i]?.id || ""}`} transform={`translate(${184 + i * 70} 278)`}><g className={v[i] ? "mj-pop" : undefined}>
              <circle r="29" fill={v[i] ? ORO : VACIA} stroke={v[i] ? C.linea : ORILLA_VACIA} strokeWidth="2.2" />{v[i] ? <g transform="scale(.9)">{DIBUJOS[v[i].icono]}</g> : <g opacity=".5" transform="scale(.85)">{DIBUJOS.pregunta}</g>}
            </g></g>
          ))}
        </Capa>
        <Imagen src={PANDA.a} x={14} y={246} w={86} />
        <div style={{ position: "absolute", left: 134, top: 334, width: 240, textAlign: "center", ...titulo(15) }}>{p.imagino}</div>
      </Lienzo>
    </>
  );
}
Adivina.fondo = "#DCCFF5";
Adivina.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo] || [];
  return (
    <>
      <TituloBandeja id="mk-adivina">{p.bandeja}</TituloBandeja>
      <div role="group" aria-labelledby="mk-adivina" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {p.opciones.map(o => <Boton key={o.id} on={v.includes(o.id)} colorOn={ORO} disabled={opcionDesactivada(p, v, o.id)} onClick={() => setResp({ [p.campo]: alternarOpcion(p, v, o.id) })} style={{ padding: "4px 2px", justifyContent: "center", textAlign: "center", borderRadius: 14, fontSize: 13.5 }}>{enRenglones(o.suya || o.label)}</Boton>)}
      </div>
      <Tarjeta color={C.verde} style={{ marginTop: 14 }}><div style={titulo(17)}>{p.cuandoTitulo}</div><p style={{ margin: "2px 0 0", ...texto(14.5) }}>{p.cuando}</p></Tarjeta>
    </>
  );
};
