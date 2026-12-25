// "Arma tu mensaje": la hojita completa, que se puede editar, con dos tazas ya servidas en la barra.
import React from "react";
import TarjetaRetro from "../../componentes/TarjetaRetro";
import { NotaPrivada } from "../../componentes/base";
import { fraseActual } from "../../../logic/leccionFlow";
import { sinEmoji } from "../../../logic/mundos";
import { Encabezado } from "./Repisa";
import { campoPapel, papel, TituloPapel } from "./EscribirHojita";
import { DosTazas } from "./piezas";

export default function MensajeListo({ p, respuestas, setResp }) {
  const base = p.armar(respuestas);
  return (
    <>
      <Encabezado ayuda={p.ayuda}>{p.titulo}</Encabezado>
      <div style={{ ...papel, marginTop: 10 }}>
        <TituloPapel>Mi mensaje</TituloPapel>
        <textarea value={fraseActual(p, respuestas)} onChange={e => setResp({ [p.campo]: { texto: e.target.value, base } })} aria-label={p.titulo} rows={6} style={{ ...campoPapel, fontWeight: 800, marginBottom: 6 }} />
      </div>
      {p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
      {p.ejemplo && <TarjetaRetro titulo={sinEmoji(p.ejemplo.titulo)} texto={p.ejemplo.texto} />}
    </>
  );
}
MensajeListo.Barra = () => <DosTazas />;
