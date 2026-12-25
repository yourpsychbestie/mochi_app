// Al volver a abrir la semilla terminada: los dos cochinitos, cuando los dos terminaron.
// Solo se ve lo compartido; lo que adivinó se compara aquí, con sus propios datos, y nunca le llega a la pareja.
import React from "react";
import { PrimaryButton } from "../../ui";
import { monedasDe } from "../../semilla8.config";
import { atinadas, retroCochinitos } from "../../../logic/cochinito";
import { Encabezado, Nota, TituloBandeja } from "../jacaranda/base";
import { Palomita } from "../jacaranda/dibujos";
import { C, LILA, MonedaIcono, PapelPicado } from "./dibujos";
import Escenario from "./Escenario";
import { Fiesta } from "./Final";
import { Nivel } from "./Hoy";
import { Tarjeta, conPareja, texto, titulo } from "./base";

const Monedas = ({ ids, suya, marcadas = [] }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: 6 }}>
    {monedasDe(ids).map(m => (
      <span key={m.id} style={{ position: "relative", flex: "1 1 0", minWidth: 0, maxWidth: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, textAlign: "center", ...titulo(13.5), lineHeight: 1.2 }}>
        <MonedaIcono icono={m.icono} size={50} />{(suya && m.suya) || m.label}
        {marcadas.includes(m.id) && <Palomita size={24} style={{ position: "absolute", top: 0, left: "50%", marginLeft: 12 }} />}
      </span>
    ))}
  </div>
);

export default function Completada({ config, mias, mochi, nombrePareja, onCerrar }) {
  const m = config.mochi;
  const marco = { onCerrar, etiqueta: config.portada.etiqueta, fondo: "#FFD9C7", boton: <PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton> };
  if (!mochi.abierto) {
    return (
      <Escenario {...marco} barra={monedasDe(mias?.depositos).length > 0 ? <><TituloBandeja>{m.tuyas}</TituloBandeja><Monedas ids={mias.depositos} /></> : undefined}>
        <div key="espera" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
          <Encabezado titulo={m.tituloEspera}>{conPareja(m.esperando, nombrePareja)}</Encabezado><PapelPicado /><Fiesta />
        </div>
      </Escenario>
    );
  }
  const { mia, suya } = mochi, bien = atinadas(mias?.adivino, suya.depositos), total = monedasDe(suya.depositos).length;
  const jugo = (mias?.adivino || []).length > 0 && total > 0;
  const atinaste = !bien.length ? m.atinaste.ninguna : bien.length === total ? m.atinaste.todas : m.atinaste.algunas.replace("{n}", bien.length).replace("{total}", total);
  const { niveles } = config.pantallas.hoy, retro = retroCochinitos(m.retro, mia.saldo, suya.saldo);
  const Quien = ({ nombre, saldo }) => { const x = niveles.find(n => n.valor === saldo); return x ? <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", ...titulo(15), overflowWrap: "anywhere" }}>{nombre}<Nivel n={x.monedas} />{x.label}</span> : null; };
  const h2 = { margin: "0 0 8px", ...titulo(18.5) };
  return (
    <Escenario {...marco}>
      <div key="abiertos" style={{ paddingBottom: 14 }}>
        <Encabezado titulo={m.titulo}>{m.abierto}</Encabezado><PapelPicado />
        <div style={{ padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          {total > 0 && <Tarjeta color={LILA}>
            <h2 style={h2}>{conPareja(m.suyas, nombrePareja)}</h2><Monedas ids={suya.depositos} suya marcadas={bien} />
            {jugo && <><div style={{ marginTop: 10, ...titulo(17), color: C.fuerteTexto }}>{atinaste}</div>{bien.length > 0 && <div style={texto(14)}>{m.marca}</div>}</>}
          </Tarjeta>}
          {monedasDe(mia.depositos).length > 0 && <Tarjeta><h2 style={h2}>{m.tuyas}</h2><Monedas ids={mia.depositos} /></Tarjeta>}
          {retro && <Tarjeta color={C.amarillo}><h2 style={h2}>{m.sienten}</h2><div style={{ display: "flex" }}><Quien nombre={m.tu} saldo={mia.saldo} /><Quien nombre={conPareja("{pareja}", nombrePareja)} saldo={suya.saldo} /></div><p style={{ margin: "8px 0 0", ...texto(15) }}>{retro}</p></Tarjeta>}
          <Nota>{m.platicar}</Nota>
        </div>
      </div>
    </Escenario>
  );
}
