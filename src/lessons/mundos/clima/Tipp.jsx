// ¿Qué parte de TIPP te late probar? Al elegir, abajo del renglón se lee cómo se hace y qué cuidar.
import React, { useEffect, useRef } from "react";
import { C, Capa, CIELO, Flores, Lienzo, NOTA, Nube, Panda, Pasto, Prado } from "./dibujos";
import { Encabezado, Privado, Renglon } from "./base";
import { T } from "../../ui";

const mayuscula = t => t.replace(/^./, l => l.toUpperCase());

export default function Tipp({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo} largo>{p.ayuda}</Encabezado>
      <Lienzo y0={200} alto={194}>
        <Capa><Nube x={6} y={206} w={72} /><Nube x={316} y={206} w={66} /><Prado /><Pasto en={[[40, 340]]} /><Flores en={[[340, 310, C.rosa]]} /></Capa>
        <Panda id="tipp" x={95} piso={388} w={200} />
      </Lienzo>
    </>
  );
}
Tipp.fondo = CIELO;
Tipp.Barra = ({ p, respuestas, setResp }) => {
  const v = respuestas[p.campo], caja = useRef(null), tocada = useRef(false);
  useEffect(() => { if (tocada.current) caja.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); }, [v]);
  return (
    <>
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {p.opciones.map((o, i) => {
          const [letra, nombre] = o.label.split(" · "), on = v === o.id;
          return (
            <React.Fragment key={o.id}>
              <Renglon role="radio" aria-checked={on} aria-label={`${nombre}: ${o.resumen}`} letra={letra} nombre={<>{nombre}<span style={{ display: "block", fontFamily: T.font, fontSize: 14, fontWeight: 700, lineHeight: 1.25 }}>{o.resumen}</span></>} on={on} color={[C.azul, C.durazno, C.verde, C.lila][i]} onClick={() => { tocada.current = true; setResp({ [p.campo]: o.id }); }} />
              {on && (
                <div ref={caja} className="mk-sale" aria-live="polite" style={{ padding: "9px 13px", borderRadius: 14, background: NOTA, fontSize: 15, fontWeight: 700, lineHeight: 1.36 }}>
                  <p style={{ margin: 0 }}>{mayuscula(o.detalle.replace(o.retro.texto, "").trim())}</p>
                  <p style={{ margin: "6px 0 0", color: C.fuerteTexto }}>{o.retro.texto}</p>
                  {o.retro.cita && <p style={{ margin: "4px 0 0" }}>{o.retro.cita}</p>}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ marginTop: 10 }}><Privado>{p.privado}</Privado></div>
    </>
  );
};
