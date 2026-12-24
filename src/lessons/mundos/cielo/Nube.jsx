// Cinco gestos buenos: con cada uno la nube del mal rato se aparta un poco y al final sale el sol.
import React from "react";
import { T } from "../../ui";
import { alternarGesto } from "../../../logic/cielo";
import { Palomita } from "../jacaranda/dibujos";
import { Encabezado, Fila, Ficha, TituloBandeja } from "../jacaranda/base";
import { C, Capa, CorazonD, Flor, Imagen, Lienzo, Loma, NubeD, PANDA, Sol, lomita } from "./dibujos";
import { Texto } from "./base";

export default function Nube({ p, respuestas }) {
  const n = (respuestas[p.campo] || []).length, total = p.gestos.length;
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <Lienzo piso={lomita(432)} y0={184} alto={318} minimo="min(230px, 26vh)">
        <Capa>
          <NubeD x={20} y={205} w={62} /><NubeD x={312} y={196} w={54} />
          <Sol x={195 - (total - n) * 9} y={272} r={52} escala={0.84 + n * 0.05} claro="#FDE9A6" />
        </Capa>
        <Loma y={432} />
        <Capa><Flor x={50} y={472} color="#fff" /><Flor x={338} y={470} color={C.rosa} />{p.gestos.map((g, i) => <g key={g.id} className={i === n - 1 ? "mz-salta" : undefined}><CorazonD x={121 + i * 31} y={366} color={i < n ? C.fuerte : "#fff"} /></g>)}</Capa>
        <div className="mz-nube" aria-hidden={n === total} style={{ position: "absolute", left: 128, top: 246, width: 188, height: 103, transform: `translateX(${n * 22}px) scale(${1 - n * 0.09})`, opacity: n === total ? 0 : 1 - n * 0.1 }}>
          <svg viewBox="-1 -1 46 26" width="188" aria-hidden="true" style={{ position: "absolute", inset: 0 }}><NubeD x={0} y={0} color="#D0CADC" /></svg>
          <span className="mz-malrato" style={{ position: "absolute", left: 20, right: 20, top: 42, textAlign: "center", whiteSpace: "pre-line", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15, lineHeight: 1.2 }}>{p.malRato}</span>
        </div>
        <Imagen src={PANDA.platicando} x={119} y={392} w={152} />
      </Lienzo>
    </>
  );
}
Nube.fondo = "#D9EEFB";
Nube.Barra = ({ p, respuestas, setResp }) => {
  const lista = respuestas[p.campo] || [], n = lista.length;
  return (
    <>
      <TituloBandeja aria-live="polite">{!n ? p.empieza : n === p.gestos.length ? p.listo : p.cuenta.replace("{n}", n)}</TituloBandeja>
      <Fila>
        {p.gestos.map(g => {
          const on = lista.includes(g.id);
          return <span key={g.id} style={{ position: "relative", flex: "1 1 auto", display: "grid" }}><Ficha aria-pressed={on} orilla={on} color={on ? C[g.color] : "#fff"} onClick={() => setResp({ [p.campo]: alternarGesto(lista, g.id) })}>{g.label}</Ficha>{on && <Palomita size={22} style={{ position: "absolute", top: -9, right: -5, pointerEvents: "none" }} />}</span>;
        })}
      </Fila>
      <Texto style={{ marginTop: 12 }}>{p.nota}</Texto>
    </>
  );
};
