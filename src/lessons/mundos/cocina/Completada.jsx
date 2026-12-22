// Al volver a abrir la semilla: las ollitas de los dos, "Mis mensajes" en el refri y las preguntas para platicar.
// Los datos y lo que se guarda los decide SemillaCompletada; `suya` solo llega cuando los dos terminaron.
import React from "react";
import { T, PrimaryButton } from "../../ui";
import MisMensajes from "../../componentes/MisMensajes";
import { conNombre } from "../../componentes/base";
import { sinEmoji } from "../../../logic/mundos";
import Escenario from "./Escenario";
import { DosOllitas } from "./Ollitas";
import { nota, Puerta } from "./Refri";
import { Encabezado } from "./Repisa";
import { C, DosTazas, Iman } from "./piezas";

const h2 = { margin: "26px 0 0", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 23, lineHeight: 1.2, color: C.tinta };
const vista = {
  titulo: { ...h2, margin: "0 0 14px", textAlign: "left" },
  lista: { display: "flex", flexDirection: "column", gap: 18 },
  mensaje: i => ({ ...nota(i), borderColor: C.linea, marginTop: 0 }),
  campo: { border: `2.5px solid ${C.rosa}`, background: "#fff", color: C.tinta },
  boton: { color: C.tinta },
  Adorno: () => <span aria-hidden="true" style={{ position: "absolute", top: -11, left: "50%", marginLeft: -11 }}><Iman /></span>,
};

export default function Completada({ config, mias, suya, estado, nombreYo, nombrePareja, mensajes, onCambiar, onBorrar, onArmar, onCerrar }) {
  const c = config.completada;
  const p = config.pantallas[c.bloques[0].pantalla];
  const mia = mias[p.campo];
  const deElla = suya?.[p.campo];
  return (
    <Escenario etiqueta={config.portada.etiqueta} onCerrar={onCerrar} altoMin={720} barra={<DosTazas />} boton={<PrimaryButton onClick={onCerrar}>{config.mochi.boton}</PrimaryButton>}>
      <Encabezado size={27}>{config.portada.titulo}</Encabezado>

      {(mia || deElla) && (
        <section>
          <h2 style={{ ...h2, marginTop: 10, fontSize: 20 }}>{deElla ? conNombre(c.bloques[0].titulo, nombrePareja) : p.titulo}</h2>
          <DosOllitas p={p} mia={mia} suya={deElla} nombreYo={nombreYo} nombrePareja={nombrePareja} />
        </section>
      )}
      {estado && <p aria-live="polite" style={{ textAlign: "center", color: C.tinta2, fontSize: 14.5, fontWeight: 800, margin: "12px 0 0" }}>{estado}</p>}

      <div style={{ marginTop: 22 }}>
        <Puerta>
          {mensajes.length > 0 && <MisMensajes t={c.mensajes} mensajes={mensajes} onCambiar={onCambiar} onBorrar={onBorrar} vista={vista} />}
          <button type="button" className="ml-press" onClick={onArmar} style={{ display: "block", width: "100%", minHeight: 50, marginTop: mensajes.length ? 18 : 0, borderRadius: 16, border: `2.5px solid ${C.linea}`,
            background: C.papel, color: C.tinta, fontFamily: T.fontTitle, fontSize: 18, fontWeight: 800, cursor: "pointer" }}>{c.mensajes.armar.boton}</button>
        </Puerta>
      </div>

      <section style={{ marginTop: 22, padding: "14px 16px 16px", background: C.papel, border: `2.5px solid ${C.linea}`, borderRadius: 24 }}>
        <h2 style={{ ...h2, margin: 0 }}>{sinEmoji(c.platicar.titulo)}</h2>
        {c.platicar.preguntas.map(q => <p key={q} style={{ margin: "8px 0 0", textAlign: "center", fontSize: 16.5, fontWeight: 700, lineHeight: 1.4 }}>{q}</p>)}
      </section>
    </Escenario>
  );
}
