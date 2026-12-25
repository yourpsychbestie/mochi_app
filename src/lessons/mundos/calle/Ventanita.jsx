// Una ventanita: qué tan profundo ir y la frase que empieza ya escrita. Entre más profunda, más se abre la ventana.
// Los botones (enviar, guardar, saltar) los pone LessonFlow. Ya enviada, se lee pero no se cambia.
import React from "react";
import { T } from "../../ui";
import { textoAlCambiar } from "../../../logic/ventanitas";
import { Palomita } from "../jacaranda/dibujos";
import { C, Lienzo, Mini, Una } from "./dibujos";
import { campo, Encabezado, letra, Pregunta, Privado, Texto, useALaVista } from "./base";

export const ABRE = { ligera: 0.4, media: 0.7, profunda: 1 };

export default function Ventanita({ p, respuestas }) {
  return <><Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado><Lienzo y0={188} alto={324} minimo="min(190px, 15vh)"><Una papel ventana={{ panda: "a", cortinas: true, flores: true, ab: ABRE[respuestas[p.profundidad.campo]] ?? 0.15 }} /></Lienzo></>;
}
Ventanita.Barra = ({ p, respuestas, setResp }) => {
  const prof = p.profundidad, texto = respuestas[p.campo] || "";
  const elegida = prof.opciones.find(o => o.id === respuestas[prof.campo]);
  const enviada = !!respuestas.ventanitaEnviada, guardada = !enviada && !!respuestas[p.campoId];
  const hoja = useALaVista(elegida?.id);
  const elegir = o => !enviada && setResp({ [prof.campo]: o.id, [p.campo]: textoAlCambiar(texto, o.inicio, prof.opciones.map(x => x.inicio)) });
  return (
    <>
      <Pregunta id="ma-prof">{prof.titulo}</Pregunta>
      <div role="radiogroup" aria-labelledby="ma-prof" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
        {prof.opciones.map((o, i) => {
          const on = elegida?.id === o.id;
          return (
            <button key={o.id} type="button" role="radio" aria-checked={on} disabled={enviada && !on} className="ml-press" onClick={() => elegir(o)}
              style={{ position: "relative", minWidth: 0, minHeight: 62, padding: "2px 4px 5px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 15, border: on ? `3.6px solid ${C.fuerte}` : `2.2px solid ${C.linea}`, background: ["#fff", C.azul, C.amarillo][i], ...letra, fontSize: 15.5, lineHeight: 1.1, opacity: enviada && !on ? 0.45 : 1, cursor: enviada ? "default" : "pointer" }}>
              <Mini ab={ABRE[o.id]} size={38} />{o.label}{on && <Palomita size={24} style={{ position: "absolute", top: -10, right: -6 }} />}
            </button>
          );
        })}
      </div>
      {!elegida && <Texto>{prof.pista}</Texto>}
      <div ref={hoja}>{elegida && (enviada
        ? <div style={{ ...campo, marginTop: 10, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{texto.trim()}</div>
        : <textarea value={texto} onChange={e => setResp({ [p.campo]: e.target.value })} aria-label={`${p.titulo}: ${elegida.label}`} rows={3} maxLength={p.maxTexto} style={{ ...campo, marginTop: 10, fontFamily: T.font }} />)}</div>
      <div aria-live="polite">{(enviada || guardada) && <Texto fuerte>{enviada ? p.enviada : p.guardada}</Texto>}</div>
      {!enviada && <div style={{ marginTop: 9 }}><Privado>{p.privado}</Privado></div>}
    </>
  );
};
