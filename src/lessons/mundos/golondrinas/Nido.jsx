// El juego: cada golondrina trae un llamadito. Si volteas o avisas, entra al nido; si no, da otra vuelta y regresa.
import React, { useEffect, useRef } from "react";
import { contestar, estadoNido } from "../../../logic/golondrinas";
import { Encabezado } from "../jacaranda/base";
import { C, Capa, Cara, Escena, FONDO, Golondrina, Maceta, NidoChico, PAPEL, Ventana, ave } from "./dibujos";
import { Bandeja, Globo, NotaChica, Opcion, conPareja, titulo } from "./base";

export default function Nido({ p, respuestas, nombrePareja }) {
  const { golondrina, elegida, dentro, vuelta } = estadoNido(p, respuestas);
  const arriba = useRef(null);
  // En pantallas bajitas: con cada golondrina nueva regresa a verla
  useEffect(() => { if (vuelta && !elegida) arriba.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); }, [vuelta]);
  const color = id => ave(p.golondrinas.findIndex(g => g.id === id));
  const vuelo = !elegida ? "none" : elegida.alNido ? "translate(-196px, 2px) scale(.36)" : "translate(150px, -120px) rotate(16deg)";
  return (
    <>
      <div ref={arriba}><Encabezado titulo={conPareja(p.titulo, nombrePareja)}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado></div>
      <Escena corto={{ y0: 208, alto: 192 }}>
        <Ventana x={26} y={288} w={192} h={152} pandas={{ x: 32, y: 311, w: 180 }} />
        <Capa>
          {dentro.map((id, i) => <Cara key={id} x={44 + i * 17} y={236} k={0.95} color={color(id)[0]} pop espera={id === golondrina.id ? 650 : 0} />)}
          <NidoChico x={30} y={240} />
          <Maceta x={298} />
          {!elegida && <path d="M262 270L280 330" stroke={C.linea} strokeWidth="2.2" />}
          {!elegida && [[238, 262], [224, 268], [209, 270], [194, 268]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.8" fill="#fff" />)}
          <g key={vuelta} className="mg-llega">
            <g className="mg-vuela" style={{ transform: vuelo, transformOrigin: "300px 270px", opacity: elegida ? 0 : 1 }}><Golondrina x={246} y={218} color={color(golondrina.id)} /></g>
          </g>
        </Capa>
        <div aria-live="polite" style={{ position: "absolute", left: 136, top: 228, minWidth: 92, boxSizing: "border-box", padding: "2px 10px", borderRadius: 13, border: `2px solid ${C.linea}`, background: PAPEL, textAlign: "center", ...titulo(13.5) }}>Nido: {dentro.length} de {p.golondrinas.length}</div>
        <div key={vuelta} aria-live="polite"><GloboNota golondrina={golondrina} p={p} nombrePareja={nombrePareja} /></div>
      </Escena>
    </>
  );
}
const GloboNota = ({ golondrina, p, nombrePareja }) => (
  <Globo x={229} abajo={394} w={156} tam={16} etiqueta={conPareja(golondrina.hace ? p.hace : p.dice, nombrePareja)}>{golondrina.texto}</Globo>
);
Nido.fondo = FONDO.cielo;
Nido.Barra = ({ p, respuestas, setResp }) => {
  const { golondrina, elegida } = estadoNido(p, respuestas);
  const retro = useRef(null);
  // …y al contestar se acerca lo que pasó
  useEffect(() => { if (elegida) retro.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); }, [elegida]);
  return (
    <>
      <Bandeja ayuda={p.ayuda}>{p.bandeja}</Bandeja>
      <div role="radiogroup" aria-label={p.bandeja} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {golondrina.opciones.map((o, i) => <Opcion key={`${golondrina.id}_${o.id}`} on={elegida?.id === o.id} color={[C.amarillo, C.azul, C.verde][i]} alto={43} onClick={() => setResp(contestar(p, respuestas, o.id))}>{o.label}</Opcion>)}
      </div>
      <div ref={retro} aria-live="polite" style={{ minHeight: 48, display: "grid", placeItems: "center" }}>{elegida && <NotaChica>{elegida.retro}</NotaChica>}</div>
    </>
  );
};
