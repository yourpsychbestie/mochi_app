// La casita a oscuras. Tocar el corazón prende la cocina: es una probadita de lo que sigue.
import React, { useState } from "react";
import { Corazon } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, Casa, Cuarto } from "./dibujos";

export default function Portada({ p }) {
  const [luz, setLuz] = useState(false);
  return (
    <div className="mc-noche" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Casa corazon={luz}>
        <Cuarto id="cocinar" prendido={luz} onClick={() => setLuz(!luz)} aria-label={p.prender} />
        {["super", "pendiente", "cuidarme"].map(id => <Cuarto key={id} id={id} />)}
        {!luz && (
          <span aria-hidden="true" className="mc-latido" style={{ position: "absolute", left: 84, top: 126, width: 74, height: 74, borderRadius: "50%", background: "rgba(255,233,168,.4)", display: "grid", placeItems: "center", pointerEvents: "none" }}>
            <span style={{ width: 46, height: 46, boxSizing: "border-box", borderRadius: "50%", border: `2.4px solid ${C.linea}`, background: C.luz, display: "grid", placeItems: "center" }}><Corazon ancho={23} /></span>
          </span>
        )}
      </Casa>
    </div>
  );
}
Portada.fondo = C.nocheOscura;
Portada.Barra = ({ p }) => (
  <>
    <TituloBandeja>{p.bandeja}</TituloBandeja>
    <Fila>{p.pasos.map((x, i) => <Ficha key={x} color={[C.durazno, C.amarillo, C.azul][i]}>{x}</Ficha>)}</Fila>
    <Nota>{p.duracion}</Nota>
  </>
);
