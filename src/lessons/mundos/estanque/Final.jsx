import React from "react";
import { Capa, Charco, Hoja, Lienzo, Nube, Ondas, Pasto, Prado, Sol, SOL } from "./dibujos";
import { Abrazo, conPareja, Encabezado, Koi, Loto, Pregunta, Recuadro, Sauce, TarjetaRutina, Texto } from "./base";

export default function Final({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo y0={180} alto={332}>
        <Capa><Sol /><Nube x={150} y={190} /><Prado /><Charco x={24} y={424} w={342} h={80} /><Hoja cx={140} cy={470} w={56} /><Hoja cx={312} cy={450} w={44} /><Ondas en={[[70, 468], [274, 486]]} /><Pasto en={[[40, 360], [70, 400], [336, 390]]} /></Capa>
        <Sauce x={252} y={206} w={134} /><Koi x={88} y={444} /><Loto x={206} y={444} w={52} /><Abrazo x={114} y={284} />
      </Lienzo>
    </>
  );
}
Final.fondo = SOL;
Final.Barra = ({ p, mision, respuestas, nombrePareja, suyas }) => (
  <>
    <Pregunta>{p.bandeja}</Pregunta>
    {mision && <TarjetaRutina texto={mision.texto} privado={[p.privado, mision.detalle].filter(Boolean).join(" · ")} color="#FDE0EA" />}
    <Texto fuerte>{p.nota}</Texto>
    <Recuadro color="#E3D7FA">{[respuestas.valores?.length ? conPareja(suyas ? p.yaTermino : p.comparte, nombrePareja) : null, respuestas.defusionPensamiento?.texto?.trim() ? p.enTelefono : null].filter(Boolean).join(" ") || p.soloTuyo}</Recuadro>
  </>
);
