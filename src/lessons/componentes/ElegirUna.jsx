// Opciones grandes de selección única. La tarjeta de retroalimentación puede ser la misma
// para todas (p.retro) o distinta por opción (opcion.retro); una opción con `sinRetro` no muestra tarjeta.
// Una opción puede llevar `detalle` (texto debajo) e `imagen` (Semilla no.12: las tarjetas de TIPP).
// Una opción con `abreCampo` abre un campo corto guardado en p.campoOtro (Semilla no.11).
// `p.arriba` (Semilla no.14): una línea arriba de la frase ("Tu pareja te dice:").
import React from "react";
import { T, OptionRow, PandaArt } from "../ui";
import { Titulo, Ayuda, NotaPrivada } from "./base";
import TarjetaRetro from "./TarjetaRetro";

export default function ElegirUna({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  const elegida = p.opciones.find(o => o.id === v);
  const retro = elegida && !elegida.sinRetro ? elegida.retro || p.retro : null;
  return (
    <>
      <PandaArt img={p.imagen} maxH={130} />
      <Titulo size={24} style={{ marginTop: 12 }}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      {/* Semilla no.13: una frase en tarjeta debajo del título */}
      {p.arriba && <p style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800, lineHeight: 1.4, margin: "14px 0 0" }}>{p.arriba}</p>}
      {p.frase && <div id={`frase_${p.campo}`} style={{ background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 20, padding: "16px 18px", marginTop: p.arriba ? 8 : 14,
        textAlign: "center", color: T.text, fontSize: 18, fontWeight: 800, lineHeight: 1.4 }}>{p.frase}</div>}
      {p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
      <div role="radiogroup" aria-label={p.frase ? `${p.titulo} ${p.frase}` : p.titulo} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
        {p.opciones.map(o => <OptionRow key={o.id} label={o.label} detalle={o.detalle} imagen={o.imagen} modo="radio" selected={v === o.id} onClick={() => setResp({ [p.campo]: o.id })} />)}
      </div>
      {elegida?.abreCampo && (
        <input value={respuestas[p.campoOtro] || ""} onChange={e => setResp({ [p.campoOtro]: e.target.value })} aria-label={elegida.label} maxLength={p.maxOtro}
          style={{ width: "100%", boxSizing: "border-box", marginTop: 12, minHeight: 52, padding: "0 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`, background: T.white,
            color: T.text, fontSize: 16, fontWeight: 600, fontFamily: T.font, outline: "none", animation: `mlIn ${T.anim}` }} />
      )}
      <TarjetaRetro texto={retro?.texto} cita={retro?.cita} titulo={retro?.titulo} />
    </>
  );
}
