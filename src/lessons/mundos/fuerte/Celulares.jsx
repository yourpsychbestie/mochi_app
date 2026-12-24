// Los dos celulares se van a dormir a la canasta. Tocar uno dormido lo despierta.
import React from "react";
import { textoListo } from "../../../logic/leccionFlow";
import { lugarElegido } from "../../../logic/fuerte";
import { EscribirPropio, Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, CaraCel, Flecha, Imagen, Lienzo, NocheAtras, NocheCanasta, PANDA, PISO_NOCHE, Zzz } from "./dibujos";

const CELS = {
  rosa: { color: C.rosa, despierto: [110, 206, -8], dormido: [116, 318], flecha: 130, z: { x: 104, y: 314, x2: 81, y2: 286 } },
  azul: { color: C.azul, despierto: [214, 206, 8], dormido: [208, 318], flecha: 234, z: { x: 288, y: 314, x2: 311, y2: 286 } },
};

export default function Celulares({ p, respuestas, setResp }) {
  const dormidos = respuestas.dormidos || [];
  const siguiente = p.cels.find(c => !dormidos.includes(c.id));
  const tocar = id => setResp({ dormidos: dormidos.includes(id) ? dormidos.filter(x => x !== id) : [...dormidos, id] });
  return (
    <div className="mf-noche" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo piso={PISO_NOCHE}>
        <NocheAtras />
        {p.cels.map(c => {
          const d = CELS[c.id], on = dormidos.includes(c.id);
          const [x, y, giro = 0] = on ? d.dormido : d.despierto;
          return (
            <button key={c.id} type="button" aria-pressed={on} aria-label={c.label} onClick={() => tocar(c.id)} className="mf-cel"
              style={{ position: "absolute", left: x, top: y, width: 66, height: 116, boxSizing: "border-box", padding: "9px 6px", borderRadius: 14, border: `2.3px solid ${C.linea}`, background: d.color, transform: `rotate(${giro}deg)`, cursor: "pointer" }}>
              <span style={{ width: "100%", height: "100%", borderRadius: 7, background: C.papel, display: "flex", justifyContent: "center", paddingTop: 34, boxSizing: "border-box" }}><CaraCel dormido={on} /></span>
            </button>
          );
        })}
        <NocheCanasta />
        <Imagen src={PANDA.a} x={12} y={444} w={76} /><Imagen src={PANDA.b} x={302} y={444} w={76} />
        {p.cels.filter(c => dormidos.includes(c.id)).map(c => <Zzz key={c.id} {...CELS[c.id].z} />)}
        {siguiente && <Flecha x={CELS[siguiente.id].flecha} />}
      </Lienzo>
    </div>
  );
}
Celulares.fondo = "#5B4A96";
Celulares.Barra = ({ p, respuestas, setResp }) => {
  const lugar = lugarElegido(p, respuestas);
  const suyo = lugar === "otro" && textoListo(respuestas.lugarOtro);
  return (
    <>
      <TituloBandeja>{p.bandeja}</TituloBandeja>
      <Fila role="group" aria-label={p.bandeja}>
        {p.lugares.map(l => { const on = lugar === l.id; return <Ficha key={l.id} aria-pressed={on} orilla={on} color={on ? C.amarillo : l.id === "canasta" ? "#fff" : C.azul} onClick={() => setResp({ lugar: l.id })}>{l.label}</Ficha>; })}
        {suyo ? <Ficha aria-pressed orilla color={C.amarillo} onClick={() => setResp({ lugar: null, lugarOtro: "" })}>{respuestas.lugarOtro}</Ficha>
          : <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={24} onAgregar={t => setResp({ lugar: "otro", lugarOtro: t.trim() })} />}
      </Fila>
      <Nota>{p.nota}</Nota>
    </>
  );
};
