// "¿Qué paso te cuesta más?": cuatro ollitas colgadas, como las de la casita (public/casa/obj/ollas.webp).
import React from "react";
import TarjetaRetro from "../../componentes/TarjetaRetro";
import { conNombre } from "../../componentes/base";
import { enFilas, Encabezado, Nombre } from "./Repisa";
import { C, Ollita } from "./piezas";

const COLORES = ["coral", "azul", "crema", "verde"];
const Riel = () => <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 20, boxSizing: "border-box", background: C.madera, border: `2.5px solid ${C.linea}`, borderRadius: 10 }} />;

// La ollita que eligió cada quien, con su nombre. Sin `suya` (o sin `mia`) solo cuelga la otra.
export function DosOllitas({ p, mia, suya, nombreYo, nombrePareja }) {
  const cuelgan = [[nombrePareja, suya], [nombreYo, mia]].map(([nombre, id]) => [nombre, p.opciones.findIndex(o => o.id === id)]).filter(([, i]) => i >= 0);
  return (
    <div style={{ position: "relative", display: "grid", gridTemplateColumns: `repeat(${cuelgan.length}, minmax(0, 1fr))`, marginTop: 12 }}>
      <Riel />
      {cuelgan.map(([nombre, i], n) => (
        <div key={n} style={{ position: "relative", minWidth: 0, padding: "4px 4px 2px", display: "flex", flexDirection: "column", alignItems: "center", gap: 5, textAlign: "center" }}>
          <Ollita color={COLORES[i % COLORES.length]} />
          <span style={{ maxWidth: "100%", fontSize: 14, fontWeight: 800, lineHeight: 1.25, color: C.tinta2, overflowWrap: "anywhere" }}>{nombre}</span>
          <Nombre>{p.opciones[i].label}</Nombre>
        </div>
      ))}
    </div>
  );
}

export default function Ollitas({ p, respuestas, setResp }) {
  const v = respuestas[p.campo];
  return (
    <>
      <Encabezado size={27} ayuda={p.ayuda}>{p.titulo}</Encabezado>
      <div role="radiogroup" aria-label={p.titulo} style={{ marginTop: 14 }}>
        {enFilas(p.opciones, 2).map((fila, n) => (
          <div key={n} style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", marginBottom: 12 }}>
            <Riel />
            {fila.map((o, i) => {
              const on = v === o.id;
              return (
                <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setResp({ [p.campo]: o.id })}
                  style={{ position: "relative", minWidth: 0, padding: "4px 4px 2px", border: "none", background: "transparent", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, cursor: "pointer" }}>
                  <Ollita color={COLORES[n * 2 + i]} elegida={on} />
                  <Nombre on={on}>{o.label}</Nombre>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}
Ollitas.altoMin = 700;

// Cuando ya se juntaron las dos respuestas
Ollitas.Juntas = ({ p, respuestas, suya, nombreYo, nombrePareja }) => (
  <>
    <Encabezado size={27}>{conNombre(p.mochi.titulo, nombrePareja)}</Encabezado>
    <DosOllitas p={p} mia={respuestas[p.campo]} suya={suya} nombreYo={nombreYo} nombrePareja={nombrePareja} />
    <TarjetaRetro texto={p.mochi.retroTexto} />
  </>
);
