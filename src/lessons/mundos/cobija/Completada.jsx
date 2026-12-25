// Al volver a abrir la semilla terminada: su cobija y, cuando los dos terminaron, las dos cobijas.
// Solo se ven los parches y los momentos; la chimenea y el gesto siguen siendo privados.
import React from "react";
import { T, PrimaryButton } from "../../ui";
import { compararCobijas } from "../../../logic/cobija";
import { Corazon } from "../jacaranda/dibujos";
import { Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, COLOR } from "./dibujos";
import Escenario from "./Escenario";
import { SalaLista, parchesDe } from "./Final";
import { conPareja } from "./base";

const Tarjeta = ({ titulo, color = "#fff", children }) => (
  <section style={{ padding: "12px 14px 14px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: color }}>
    <h2 style={{ margin: "0 0 9px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18.5, lineHeight: 1.2, color: C.tinta }}>{titulo}</h2>
    {children}
  </section>
);

export default function Completada({ config, mias, mochi, nombrePareja, onCerrar }) {
  const m = config.mochi, { abierto } = mochi;
    const boton = <PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton>;
  const marco = { onCerrar, boton, etiqueta: config.portada.etiqueta, fondo: "#FFD9CF" };
  if (!abierto) {
    return (
      <Escenario {...marco} barra={<TituloBandeja>{conPareja(m.falta, nombrePareja)}</TituloBandeja>}>
        <div key="espera" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
          <Encabezado titulo={m.tituloEspera}>{conPareja(m.esperando, nombrePareja)}</Encabezado>
          <SalaLista parches={parchesDe(config, mias?.contactoFavorito)} />
        </div>
      </Escenario>
    );
  }
  const { mia, suya } = mochi, comun = compararCobijas(mia, suya);
  const nombres = { ...config.momentosAntes, ...Object.fromEntries(config.pantallas.momentos.escenas.map(e => [e.id, e.label])) };
  const momentos = (x, k) => (x[k] || []).map(id => (id === "otro" ? x.espacioOtro : nombres[id])).filter(Boolean);
  const Cobijita = ({ titulo, x }) => (
    <Tarjeta titulo={titulo}>
      <Fila>{parchesDe(config, x.contactoFavorito).map(o => <Ficha key={o.id} color={COLOR[o.id]}>{o.label}</Ficha>)}</Fila>
      {[["una", "momentosDisfruta"], ["dos", "momentosEspacio"], ["depende", "momentosDepende"]].map(([t, k]) => {
        const lista = momentos(x, k);
        return lista.length > 0 && <p key={k} style={{ margin: "10px 0 0", fontSize: 15, fontWeight: 700, lineHeight: 1.4, color: C.tinta2, textAlign: "center" }}><b style={{ display: "block", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5 }}>{m[t]}</b>{lista.join(" · ")}</p>;
      })}
    </Tarjeta>
  );
  return (
    <Escenario {...marco}>
      <div key="abiertas" style={{ paddingBottom: 14 }}>
        <Encabezado titulo={m.titulo}>{m.abierto}</Encabezado>
        <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          <Tarjeta titulo={<span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>{comun.parches.length > 0 && <Corazon ancho={17} />}{comun.parches.length > 0 ? m.enComun : m.sinComun}</span>} color="#FDE0E8">
            {comun.parches.length > 0 && <Fila>{parchesDe(config, comun.parches).map(o => <Ficha key={o.id} color={COLOR[o.id]}>{o.label}</Ficha>)}</Fila>}
          </Tarjeta>
          <Cobijita titulo={m.tuya} x={mia} />
          <Cobijita titulo={conPareja(m.suya, nombrePareja)} x={suya} />
          <Nota>{m.nota}</Nota>
        </div>
      </div>
    </Escenario>
  );
}
