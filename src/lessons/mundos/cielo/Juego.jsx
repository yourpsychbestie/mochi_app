// La pareja dice algo chiquito: ¿te acercas o lo dejas pasar? Se puede cambiar de respuesta y ninguna regaña.
import React, { useEffect, useRef } from "react";
import { T } from "../../ui";
import { estadoEscenas } from "../../../logic/leccionFlow";
import { responder } from "../../../logic/cielo";
import { nombreO } from "../../../logic/jacaranda";
import { Encabezado } from "../jacaranda/base";
import { C, Capa, Imagen, Lienzo, Loma, NubeD, PANDA, lomita } from "./dibujos";
import { Cuenta, Pregunta, Renglon, Texto, conPareja } from "./base";

const Nombre = ({ x, children }) => <span style={{ position: "absolute", left: x - 60, top: 428, width: 120, display: "grid", placeItems: "center" }}><span className="mz-nombre" style={{ maxWidth: 96, boxSizing: "border-box", padding: "2px 11px", borderRadius: 14, border: `2px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 13.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{children}</span></span>;

export default function Juego({ p, respuestas, nombrePareja }) {
  const { escena, elegida } = estadoEscenas(p, respuestas);
  const cerca = elegida && elegida !== "luego"; // quien se acerca, camina hacia su pareja
  const quien = nombreO(nombrePareja);
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <Lienzo piso={lomita(402)} y0={196} alto={272} minimo="min(200px, 24vh)">
        <Capa><circle cx="123" cy="307" r="74" fill="#EE6F57" stroke={C.linea} strokeWidth="2.2" /><NubeD x={15} y={300} w={73} color="#FBDCE6" /><NubeD x={317} y={300} w={61} color="#FBDCE6" /></Capa>
        <Loma y={402} />
        <div key={escena.id} className="mz-globo mz-dice" aria-live="polite" style={{ position: "absolute", left: 158, top: 204, width: 218, height: 94, boxSizing: "border-box", padding: "8px 14px", display: "grid", placeItems: "center", textAlign: "center", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: "#fff", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.25 }}>
          {escena.dice}
          <svg viewBox="0 0 26 30" width="26" aria-hidden="true" style={{ position: "absolute", left: 104, top: 88 }}><path d="M1 1L10 27L24 1" fill="#fff" stroke={C.linea} strokeWidth="2.2" strokeLinejoin="round" /></svg>
        </div>
        <span style={{ position: "absolute", inset: 0, transform: cerca ? "translateX(62px)" : "none", transition: "transform .5s cubic-bezier(.3,1.3,.5,1)" }}><Imagen src={PANDA.a} x={93} y={334} w={64} /><Nombre x={52}>{p.tu}</Nombre></span>
        <Imagen src={PANDA.b} x={248} y={334} w={64} />
        <Nombre x={345}>{quien === "tu pareja" ? "Tu pareja" : quien}</Nombre>
      </Lienzo>
    </>
  );
}
Juego.fondo = "#FFD9C4";
Juego.Barra = ({ p, respuestas, setResp }) => {
  const { idx, escena, elegida } = estadoEscenas(p, respuestas);
  // En pantallas bajitas, lo que le contesta el juego sube a la vista
  const retro = useRef(null);
  useEffect(() => { if (elegida) retro.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); }, [elegida, escena.id]);
  return (
    <>
      <Cuenta>{p.cuenta.replace("{n}", idx + 1).replace("{total}", p.escenas.length)}</Cuenta>
      <Pregunta id="mz-juego">{escena.donde}</Pregunta>
      <div role="radiogroup" aria-labelledby="mz-juego" style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 11 }}>
        {escena.opciones.map(o => <Renglon key={o.id} on={elegida === o.id} color={elegida === o.id ? C.amarillo : "#fff"} onClick={() => setResp(responder(p, respuestas, escena.id, o.id))}>{o.label}</Renglon>)}
      </div>
      <div ref={retro} aria-live="polite" style={{ minHeight: 42, marginTop: 9, display: "grid", alignItems: "center" }}><Texto style={{ margin: 0 }}>{escena.opciones.find(o => o.id === elegida)?.retro || p.pista}</Texto></div>
    </>
  );
};
