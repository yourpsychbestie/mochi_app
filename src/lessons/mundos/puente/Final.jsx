import React from "react";
import { cosasQueAyudan, tablasDe } from "../../../logic/puente";
import { Puente } from "./dibujos";
import { conPareja, Encabezado, Pregunta, Recuadro, TarjetaRutina, Texto } from "./base";

export default function Final({ p, respuestas, config, nombrePareja }) {
  const tablas = tablasDe(config.pantallas.calma, respuestas.meAyuda);
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo.replace("{cosas}", cosasQueAyudan(tablas.length)), nombrePareja)}</Encabezado>
      <Puente tablas={tablas} juntos fiesta />
    </>
  );
}
Final.fondo = "#FFD3DC";
Final.Barra = ({ p, respuestas, config, nombrePareja, suyas }) => {
  const habito = config.habitoYo(config.resultado(respuestas));
  return (
    <>
      <Pregunta>{p.bandeja}</Pregunta>
      {habito && <TarjetaRutina texto={habito.texto} privado={config.pantallas.gesto.privado} color="#FDE0EA" />}
      <Texto fuerte>{p.nota}</Texto>
      <Recuadro color="#E3D7FA">{conPareja(suyas ? p.yaTermino : p.comparte, nombrePareja)}</Recuadro>
    </>
  );
};
