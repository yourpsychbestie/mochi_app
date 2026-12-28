// ¿Depende de mí o de mi pareja? Se toca una frase en la bandeja y luego la hoja donde va. La elegida vive en el tablero, que nunca se guarda en la cuenta.
import React from "react";
import { T } from "../../ui";
import { juegoTerminado, soltarTarjeta, tableroCompleto } from "../../../logic/leccionFlow";
import { BotonHoja, C, Capa, Charco, CIELO, Letrero, Lienzo, Nube, NubeTexto, Ondas, Pasto, Prado } from "./dibujos";
import { comillas, Encabezado, Koi, Opcion, Panda, Pregunta, Recuadro } from "./base";

const LUGAR = { meta: [102, 424], valor: [286, 436] };
const COLORES = [C.amarillo, C.rosa, C.azul, C.lila, C.durazno];
const limpia = t => t.replace(/^"|"$/g, "");

export default function MetaValor({ p, tablero, onTablero }) {
  const { ultima, elegida, colocadas = {} } = tablero;
  const puesta = ultima?.ok ? p.tarjetas.find(t => t.id === ultima.tarjeta) : null;
  const soltar = caja => {
    if (!elegida) return;
    const nuevo = soltarTarjeta(p, tablero, elegida, caja);
    // En la otra hoja: la frase se queda elegida para intentar de nuevo
    onTablero(nuevo.ultima?.ok ? nuevo : { ...nuevo, elegida });
  };
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={184} alto={328}>
        <Capa><Nube x={284} y={190} w={80} /><Prado /><Charco x={8} y={340} w={374} h={166} /><Ondas en={[[60, 480]]} /><Pasto en={[[220, 310]]} /></Capa>
        <Koi x={182} y={462} /><Panda x={30} y={196} w={136} />
        {p.cajas.map(c => {
          const [x, y] = LUGAR[c.id], dentro = p.tarjetas.filter(t => colocadas[t.id] === c.id);
          return <BotonHoja key={c.id} cx={x} cy={y} w={158} on={!!elegida} aria-disabled={!elegida} aria-label={[c.label, ...dentro.map(t => limpia(t.texto))].join(". ")} onClick={() => soltar(c.id)}>
            <span style={{ position: "absolute", left: 14, width: 92, top: 36, fontSize: 21, lineHeight: 1.2 }}>{c.label}</span></BotonHoja>;
        })}
        {puesta && !elegida && (([x, y]) => (
          <div key={puesta.id} className="me-sale" style={{ pointerEvents: "none" }}>
            <NubeTexto aria-hidden="true" x={x - 93} y={y - 112} w={186} h={78} size={14.5}>{limpia(puesta.texto)}</NubeTexto>
            <Letrero x={x - 72} y={y + 40} w={144}>{puesta.retro.replace(".", "")}</Letrero>
          </div>
        ))(LUGAR[puesta.caja])}
      </Lienzo>
    </>
  );
}
MetaValor.fondo = CIELO;
MetaValor.Barra = ({ p, respuestas, setResp }) => {
  const tablero = respuestas.tablero || (respuestas[p.campo]?.terminado ? tableroCompleto(p) : {});
  const { ultima, elegida, colocadas = {} } = tablero;
  const mal = ultima && !ultima.ok && ultima.tarjeta === elegida ? p.tarjetas.find(t => t.id === elegida) : null;
  const buena = ultima?.ok ? p.tarjetas.find(t => t.id === ultima.tarjeta) : null;
  if (juegoTerminado(p, tablero)) {
    return (
      <>
        <Pregunta>{p.terminado}</Pregunta>
        {p.cajas.map((c, i) => (
          <Recuadro key={c.id} color={[C.amarillo, C.verde][i]} orilla={C.linea}>
            <b style={{ display: "block", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 17 }}>{c.label}: {c.porque}</b>
            {p.tarjetas.filter(t => t.caja === c.id).map(t => <span key={t.id} style={{ display: "block" }}>{limpia(t.texto)}</span>)}
          </Recuadro>
        ))}
      </>
    );
  }
  return (
    <>
      <Pregunta id="me-frases">{p.bandeja}</Pregunta>
      <div aria-live="polite" style={{ minHeight: mal ? 0 : undefined }}>
        {mal ? <div style={{ marginBottom: 10 }}><Recuadro>{mal.equivocada} {p.intenta}</Recuadro></div> : buena && <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{limpia(buena.texto)}: {buena.retro}</span>}
      </div>
      <div role="group" aria-labelledby="me-frases" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {p.tarjetas.map((t, i) => !colocadas[t.id] && <Opcion key={t.id} rol="checkbox" alto={42} on={elegida === t.id} color={COLORES[i]} onClick={() => setResp({ tablero: { ...tablero, elegida: elegida === t.id ? null : t.id } })}><span style={{ fontSize: 15 }}>{comillas(t.texto)}</span></Opcion>)}
      </div>
    </>
  );
};
