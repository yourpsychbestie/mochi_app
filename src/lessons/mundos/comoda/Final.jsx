import React from "react";
import { T } from "../../ui";
import { valor } from "../../../logic/leccionFlow";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { Encabezado, Nota } from "../jacaranda/base";
import { fraseTarjeta, pistasGuardadas, regaloElegido, textosRegalo } from "../../../logic/comoda";
import Ayuda from "./Ayuda";
import { Banderines, C, Comoda } from "./dibujos";

// Los cajones que dejó vacíos llevan un detallito, para que la cómoda sí se vea llena
const RELLENO = { antojos: ["nota", "corazon"], acabo: ["corazon", "flor"], menciono: ["concha", "taza", "libro"], gustos: ["corazon", "nota"], recuerdos: ["foto", "corazon"] };

export default function Final({ p, respuestas, config }) {
  const { cajones } = config.pantallas.pistas;
  const cosasDe = id => { const x = pistasGuardadas(config.pantallas.pistas, respuestas, id); return x.length ? x : RELLENO[id].map(dibujo => ({ id: dibujo, dibujo })); };
  return (
    <>
      <Encabezado titulo={p.titulo}>{valor(p.subtitulo, respuestas)}</Encabezado>
      <Comoda cajones={cajones} alturas={[66, 96, 66]} abiertos={cajones.map(c => c.id)} cosasDe={cosasDe} bajar={20}><Banderines /></Comoda>
    </>
  );
}
Final.fondo = C.pared;
Final.Barra = ({ p, respuestas, config, nombrePareja }) => {
  const { pistas, envuelve } = config.pantallas, pareja = nombreO(nombrePareja);
  const regalo = regaloElegido(pistas, envuelve, respuestas), frase = fraseTarjeta(pistas, respuestas);
  const nota = conNombre(p.nota, pareja);
  return (
    <>
      {regalo && (
        <div style={{ padding: "12px 16px", borderRadius: 18, border: `2.4px solid ${C.linea}`, background: C.amarillo, textAlign: "center", overflowWrap: "anywhere" }}>
          <div style={{ fontFamily: T.fontTitle, fontWeight: 800, fontSize: 19, lineHeight: 1.25 }}>{conNombre(textosRegalo(regalo).para, pareja)}</div>
          {frase && <div style={{ marginTop: 4, color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{frase}</div>}
        </div>
      )}
      <Nota>{nota.charAt(0).toUpperCase() + nota.slice(1)}</Nota>
      <Ayuda style={{ margin: "4px 0 0" }}>{p.ayuda}</Ayuda>
    </>
  );
};
