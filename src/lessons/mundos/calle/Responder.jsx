// ¿Cómo responderías? Tu pareja se asoma a su ventana y te cuenta algo. Cada respuesta trae su porqué.
import React from "react";
import { C, Capa, Casa, Globo, Lienzo, NOTA, Panda, Piso, Ventana } from "./dibujos";
import { comillas, Encabezado, Opcion, Privado, Recuadro, useALaVista } from "./base";

export default function Responder({ p, respuestas }) {
  const o = p.opciones.find(x => x.id === respuestas[p.campo]);
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={182} alto={330} corto={{ y0: 182, alto: 250 }} minimo="min(250px, 30vh)">
        <Capa>
          <Casa x={300} top={276} w={100} color="#F5A8BD" /><Casa x={-6} top={240} w={200} color={C.azul} /><Piso />
          <Ventana x={46} y={290} w={96} h={110} panda="b" color={C.amarillo} cortinas flores ab={o && !o.abre ? 0.45 : 1} /><Panda id="a" x={256} h={142} />
        </Capa>
        <Globo x={186} y={188} w={192} cola="izquierda" colaEn={36} arriba={p.arriba}>{comillas(p.frase)}</Globo>
      </Lienzo>
    </>
  );
}
Responder.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo], o = p.opciones.find(x => x.id === v);
  const nota = useALaVista(v);
  return (
    <>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {p.opciones.map((x, i) => (
          <Opcion key={x.id} alto={40} on={v === x.id} color={[C.amarillo, C.azul, "#fff", C.lila][i]} onClick={() => setResp({ [p.campo]: x.id })}>
            <span style={{ display: "block", fontSize: 15.5 }}>{comillas(x.label)}</span>{x.detalle && <span style={{ display: "block", fontSize: 14.5 }}>{x.detalle}</span>}
          </Opcion>
        ))}
      </div>
      <div ref={nota} aria-live="polite">{o && <Recuadro color={NOTA}>{o.retro.texto}{!o.abre && <span style={{ display: "block", marginTop: 5 }}><b style={{ fontWeight: 800 }}>{p.mejor}</b> {comillas(o.retro.cita).split("\n").join(" · ")}</span>}</Recuadro>}</div>
      <div style={{ marginTop: 10 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
