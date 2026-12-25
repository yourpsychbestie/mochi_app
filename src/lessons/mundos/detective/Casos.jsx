// La semilla ya terminada: "Mis casos". Cada caso se abre para leerlo y se puede borrar (con confirmación).
import React, { useState } from "react";
import { T, PrimaryButton } from "../../ui";
import { BotonTexto } from "../../componentes/base";
import { textoListo } from "../../../logic/leccionFlow";
import { cambio } from "../../../logic/detective";
import { Ficha } from "../jacaranda/base";
import { Alfiler, C, Consejo, Encabezado, letra, Nubecita, PANDA, Papel, Pares, Tablero } from "./base";
import Escenario from "./Escenario";

const fechaDe = f => new Date(f).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });

function Caso({ caso, c, tipo, onBorrar }) {
  const [abierto, setAbierto] = useState(false);
  const [seguro, setSeguro] = useState(false);
  const dif = cambio(caso.intensidadAntes, caso.intensidadDespues);
  const renglones = c.detalle.map(([k, t]) => [t, Array.isArray(caso[k]) ? caso[k].join(" · ") : caso[k]]).filter(([, x]) => textoListo(x));
  return (
    <Papel>
      <Alfiler color={tipo?.color || C.amarillo} />
      <button type="button" aria-expanded={abierto} onClick={() => { setAbierto(!abierto); setSeguro(false); }}
        style={{ width: "100%", padding: "13px 12px 11px", display: "flex", alignItems: "center", gap: 11, border: "none", background: "transparent", color: C.tinta, textAlign: "left", cursor: "pointer" }}>
        <Nubecita animo={caso.tipo === "malentendido" ? "calma" : "duda"} ancho={42} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: "block", ...letra, fontSize: 17, lineHeight: 1.2, overflowWrap: "anywhere" }}>“{caso.pensamiento}”</span>
          <span style={{ display: "block", marginTop: 3, color: C.tinta2, fontFamily: T.font, fontSize: 13.5, fontWeight: 700, lineHeight: 1.35 }}>{[fechaDe(caso.fecha), tipo?.label, dif].filter(Boolean).join(" · ")}</span>
        </span>
        <svg viewBox="0 0 16 10" width="15" aria-hidden="true" style={{ flexShrink: 0, transform: abierto ? "rotate(180deg)" : undefined }}><path d="M2 2L8 8L14 2" fill="none" stroke={C.tinta} strokeWidth="3" /></svg>
      </button>
      {abierto && (
        <div style={{ padding: "0 13px 12px" }}>
          {renglones.map(([t, x]) => <p key={t} style={{ margin: "0 0 9px", fontSize: 15, fontWeight: 700, lineHeight: 1.35, overflowWrap: "anywhere" }}><b style={{ display: "block", ...letra, fontSize: 14.5, color: C.fuerteTexto }}>{t}</b>{x}</p>)}
          {seguro ? (
            <div role="alert"><p style={{ margin: "4px 0 9px", textAlign: "center", ...letra, fontSize: 15 }}>{c.seguro}</p><Pares><Ficha onClick={() => setSeguro(false)}>{c.noBorrar}</Ficha><Ficha color={C.durazno} onClick={onBorrar}>{c.siBorrar}</Ficha></Pares></div>
          ) : <BotonTexto onClick={() => setSeguro(true)}>{c.borrar}</BotonTexto>}
        </div>
      )}
    </Papel>
  );
}

export default function Casos({ config, casos, onBorrar, onRepetir, onOtraVez, onCerrar }) {
  const c = config.completada;
  return (
    <Escenario onCerrar={onCerrar} etiqueta={config.portada.etiqueta} fondo={C.menta} boton={<><PrimaryButton onClick={onRepetir}>{c.repetir}</PrimaryButton><BotonTexto onClick={onOtraVez}>{c.otraVez}</BotonTexto></>}>
      <div key="casos" style={{ paddingBottom: 14 }}>
        <Encabezado titulo={c.titulo}>{c.subtitulo}</Encabezado>
        <img src={PANDA("detective")} alt="" className="md-panda" style={{ display: "block", margin: "8px auto 10px", maxWidth: "58%", maxHeight: 130, objectFit: "contain" }} />
        {casos.length > 0 ? (
          <Tablero><div style={{ display: "grid", gap: 16 }}>{casos.map(x => <Caso key={x.fecha} caso={x} c={c} tipo={config.pantallas.cierre.opciones.find(o => o.id === x.tipo)} onBorrar={() => onBorrar(x)} />)}</div></Tablero>
        ) : <div style={{ padding: "0 18px" }}><Consejo>{c.vacio}</Consejo></div>}
      </div>
    </Escenario>
  );
}
