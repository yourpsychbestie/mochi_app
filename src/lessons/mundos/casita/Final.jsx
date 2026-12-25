import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { encargo } from "../../../logic/casita";
import { Encabezado, Nota } from "../jacaranda/base";
import { C, Casa, Cuarto, PANDA } from "./dibujos";

export default function Final({ p, config }) {
  return (
    <div className="mc-noche" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Casa corazon fiesta foquitos={10} pandas={PANDA.abrazo}>
        {config.pantallas.cuartos.cuartos.map(c => <Cuarto key={c.id} id={c.id} prendido>{c.label}</Cuarto>)}
      </Casa>
    </div>
  );
}
Final.fondo = C.noche;
Final.Barra = ({ p, respuestas, config, nombrePareja }) => {
  const { ayuda } = encargo(config.pantallas.encargo, respuestas);
  return (
    <>
      {ayuda && (
        <div style={{ padding: "12px 14px", borderRadius: 18, border: `2.4px solid ${C.linea}`, background: C.amarillo, textAlign: "center" }}>
          <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.25, overflowWrap: "anywhere" }}>Yo me encargo {conNombre(ayuda.encargo, nombreO(nombrePareja))}</div>
          <div style={{ marginTop: 3, color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{p.empieza(respuestas)}</div>
        </div>
      )}
      <Nota>{p.nota}</Nota>
    </>
  );
};
