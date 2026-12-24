// Al volver a abrir la semilla terminada: su cielo y, cuando los dos terminaron, el de los dos.
// Solo se ven las estrellas y lo que le llena a cada quien; el gesto de su rutina, el juego y la nube siguen siendo privados.
import React from "react";
import { T, PrimaryButton } from "../../ui";
import { ESTRELLAS, cieloTerminado } from "../../../logic/cielo";
import { nombreO } from "../../../logic/jacaranda";
import { Corazon } from "../jacaranda/dibujos";
import { TituloBandeja } from "../jacaranda/base";
import { C, EstrellaSola, NOCHE } from "./dibujos";
import { EncabezadoNoche, Texto, conPareja } from "./base";
import { Cielo, nombresEstrellas } from "./Final";
import { fraseFavorito } from "./Favorito";
import Escenario from "./Escenario";

const Tarjeta = ({ titulo, color = "#fff", children }) => (
  <section style={{ padding: "12px 14px 14px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: color }}>
    <h2 style={{ margin: "0 0 5px", textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 18, lineHeight: 1.2, color: C.tinta }}>{titulo}</h2>
    {children}
  </section>
);

export default function Completada({ config, mias, mochi, nombrePareja, onCerrar }) {
  const m = config.mochi;
  const marco = { onCerrar, boton: <PrimaryButton onClick={onCerrar}>{m.boton}</PrimaryButton>, etiqueta: config.portada.etiqueta, fondo: NOCHE };
  if (!mochi.abierto) {
    return (
      <Escenario {...marco} barra={<TituloBandeja>{conPareja(m.falta, nombrePareja)}</TituloBandeja>}>
        <div key="espera" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
          <EncabezadoNoche titulo={m.tituloEspera}>{conPareja(m.esperando, nombrePareja)}</EncabezadoNoche>
          <Cielo config={config} estrellas={cieloTerminado(mias)?.estrellas || {}} />
        </div>
      </Escenario>
    );
  }
  const mia = cieloTerminado(mochi.mia), suya = cieloTerminado(mochi.suya);
  const p = config.pantallas.favorito, nombres = nombresEstrellas(config);
  const respuesta = v => config.pantallas.dia.opciones.find(o => o.id === v)?.label || m.sinContestar;
  const Mitad = ({ quien, valor }) => (
    <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", alignItems: "center", gap: 7 }}>
      <EstrellaSola t={30} valor={valor} apagada="#E3DBF3" />
      <span style={{ minWidth: 0, fontSize: 13.5, fontWeight: 700, lineHeight: 1.2, color: C.tinta2, overflowWrap: "anywhere" }}><b style={{ display: "block", color: C.tinta, fontFamily: T.fontTitle, fontWeight: 800 }}>{quien}</b>{respuesta(valor)}</span>
    </span>
  );
  const llena = (titulo, x, color) => { const t = fraseFavorito(p, x.gesto, x.gestoPropio); return t && <Tarjeta titulo={<span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}><Corazon ancho={16} />{titulo}</span>} color={color}><p style={{ margin: 0, textAlign: "center", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 16, lineHeight: 1.3, overflowWrap: "anywhere" }}>{t}</p></Tarjeta>; };
  return (
    <Escenario {...marco}>
      <div key="abierto" style={{ paddingBottom: 14 }}>
        <EncabezadoNoche titulo={m.titulo}>{m.abierto}</EncabezadoNoche>
        <div style={{ padding: "14px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          {llena(conPareja(m.llenaSuyo, nombrePareja), suya, "#FDE0E9")}
          {llena(m.llenaTuyo, mia, "#FFF3C9")}
          <Tarjeta titulo={m.momentos}>
            {ESTRELLAS.map(id => (
              <div key={id} style={{ padding: "8px 0", borderTop: `1.6px dashed ${C.lila}` }}>
                <h3 style={{ margin: "0 0 4px", fontFamily: T.fontTitle, fontWeight: 800, fontSize: 15.5, lineHeight: 1.2 }}>{nombres[id]}</h3>
                <div style={{ display: "flex", gap: 10 }}><Mitad quien={m.tu} valor={mia.estrellas[id]} /><Mitad quien={conPareja(nombreO(nombrePareja))} valor={suya.estrellas[id]} /></div>
              </div>
            ))}
            {ESTRELLAS.some(id => mia.estrellas[id] !== suya.estrellas[id]) && <Texto>{m.distinto}</Texto>}
          </Tarjeta>
        </div>
      </div>
    </Escenario>
  );
}
