// Opciones grandes de selección única. La tarjeta de retroalimentación puede ser la misma
// para todas (p.retro) o distinta por opción (opcion.retro).
import React from "react";
import { OptionRow, PandaArt } from "../ui";
import { Titulo, NotaPrivada } from "./base";
import TarjetaRetro from "./TarjetaRetro";

export default function ElegirUna({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  const retro = v ? p.opciones.find(o => o.id === v)?.retro || p.retro : null;
  return (
    <>
      <PandaArt img={p.imagen} maxH={130} />
      <Titulo size={24} style={{ marginTop: 12 }}>{p.titulo}</Titulo>
      {p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
      <div role="radiogroup" aria-label={p.titulo} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
        {p.opciones.map(o => <OptionRow key={o.id} label={o.label} imagen={o.imagen} modo="radio" selected={v === o.id} onClick={() => setResp({ [p.campo]: o.id })} />)}
      </div>
      <TarjetaRetro texto={retro?.texto} cita={retro?.cita} titulo={retro?.titulo} />
    </>
  );
}
