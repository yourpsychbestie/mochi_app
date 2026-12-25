import React from "react";
import { TituloBandeja } from "../jacaranda/base";
import { Alfiler, C, Campo, Encabezado, Escala, letra, Nubecita, Opcion, Papel, Pares, SoloTu, Tablero } from "./base";

const ID = "md-pensamiento";
export default function Caso({ p, respuestas, setResp }) {
  const titulo = { ...letra, fontSize: 16.5, minHeight: 30, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0 2px 6px" };
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ flex: 1, padding: "14px 0", display: "grid", alignContent: "center" }}>
        <Tablero style={{ padding: "13px 11px" }}>
          <Papel style={{ padding: "7px 10px 12px" }}>
            <div style={titulo}>{p.loQuePaso}</div>
            <Campo valor={respuestas.loQuePaso} onCambio={t => setResp({ loQuePaso: t })} etiqueta={p.loQuePaso} placeholder={p.loQuePasoEj} max={p.max} fondo="#D8EDFA" borde={false} />
            <Alfiler style={{ top: "auto", bottom: -8 }} />
          </Papel>
          <span aria-hidden="true" style={{ display: "block", width: 4, height: 20, margin: "0 auto", background: C.hilo }} />
          <Papel style={{ padding: "7px 10px 12px" }}>
            <Alfiler />
            <div style={titulo}>{p.loQuePense}<Nubecita ancho={36} /></div>
            <div id={ID}><Campo valor={respuestas.pensamiento} onCambio={t => setResp({ pensamiento: t })} etiqueta={p.loQuePense} placeholder={p.loQuePenseEj} max={p.max} fondo="#E6DBF9" borde={false} /></div>
          </Papel>
        </Tablero>
      </div>
    </>
  );
}
Caso.fondo = C.menta;
Caso.Barra = ({ p, respuestas, setResp }) => {
  const propia = !!respuestas.pensamiento?.trim() && !p.ideas.includes(respuestas.pensamiento);
  // "Escribir la mía" limpia la idea sugerida y lleva al campo del tablero
  const escribir = () => { if (!propia) setResp({ pensamiento: "" }); document.querySelector(`#${ID} textarea`)?.focus(); };
  return (
    <>
      <TituloBandeja id="md-ideas"><span style={{ fontSize: 16.5 }}>{p.bandeja}</span></TituloBandeja>
      <Pares role="radiogroup" aria-labelledby="md-ideas">
        {p.ideas.map(x => { const on = respuestas.pensamiento === x; return <Opcion key={x} on={on} color={on ? C.lila : "#fff"} onClick={() => setResp({ pensamiento: x })}>{x}</Opcion>; })}
        <Opcion on={propia} color={propia ? C.lila : "#fff"} onClick={escribir}>{p.otra}</Opcion>
      </Pares>
      <div style={{ height: 13 }} />
      <TituloBandeja id="md-fuerza"><span style={{ fontSize: 16.5 }}>{p.fuerza}</span></TituloBandeja>
      <Escala id="md-fuerza" p={p} valor={respuestas.intensidadAntes} onElegir={n => setResp({ intensidadAntes: n })} />
      <SoloTu>{p.privado}</SoloTu>
    </>
  );
};
