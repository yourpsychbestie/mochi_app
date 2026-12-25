// Nuestro plan de emergencia: lo que me ayuda y la palabra que propongo. Cuando los dos contestan, se ve junto (Plan.Juntas).
import React from "react";
import { T } from "../../ui";
import { alternarOpcion, opcionDesactivada } from "../../../logic/leccionFlow";
import { elegirPalabra, nuestraPalabra, palabrasPropuestas } from "../../../logic/semilla12";
import { Arcoiris, C, Capa, CIELO, Flores, Lienzo, Nube, Panda, Prado, Sol, SOL } from "./dibujos";
import { campo, conPareja, COLORES, Encabezado, Opcion, Pregunta, Texto } from "./base";

const letra = { fontFamily: T.fontTitle, fontWeight: 800 };

export default function Plan({ p }) {
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.ayuda}</Encabezado>
      <Lienzo y0={206} alto={234} minimo="min(170px, 20vh)">
        <Capa><Sol x={24} y={214} d={40} r={12} /><Nube x={42} y={236} w={52} /><Nube x={296} y={212} w={76} /><Prado /><Flores en={[[24, 370, C.lila], [348, 360, C.rosa]]} /></Capa>
        <Panda id="portada" x={75} piso={434} w={240} />
      </Lienzo>
    </>
  );
}
Plan.fondo = CIELO;
Plan.notaPropia = true; // quién lo verá se dice en la bandeja
Plan.Barra = ({ p, respuestas, setResp, config, nombrePareja, suyas }) => {
  const { chips, corto } = p, pc = { ...chips, modo: "checkbox" };
  const v = Array.isArray(respuestas[chips.campo]) ? respuestas[chips.campo] : [];
  const texto = typeof respuestas[corto.campo] === "string" ? respuestas[corto.campo] : "";
  return (
    <>
      <Pregunta id="mk-ayuda">{chips.titulo}</Pregunta>
      <p aria-live="polite" style={{ margin: "-7px 0 9px", textAlign: "center", color: C.tinta2, fontSize: 14.5, fontWeight: 700 }}>{chips.contador.replace("{n}", v.length).replace("{max}", chips.max)}</p>
      <div role="group" aria-labelledby="mk-ayuda" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {chips.opciones.map((o, i) => <div key={o.id} style={{ flex: "1 1 auto" }}><Opcion rol="checkbox" alto={40} on={v.includes(o.id)} disabled={opcionDesactivada(pc, v, o.id)} color={COLORES[i]} onClick={() => setResp({ [chips.campo]: alternarOpcion(pc, v, o.id) })}><span style={{ fontSize: 14 }}>{o.label}</span></Opcion></div>)}
      </div>
      <label style={{ display: "block", marginTop: 16 }}>
        <Pregunta nota={corto.ayuda}>{corto.titulo}</Pregunta>
        <input value={texto} onChange={e => setResp({ [corto.campo]: e.target.value })} maxLength={corto.max} enterKeyHint="done" style={campo} />
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 9, marginTop: 9 }}>
        <span style={{ color: C.tinta2, fontSize: 15, fontWeight: 700 }}>{corto.ideas}</span>
        {corto.pistas.map(x => <button key={x} type="button" className="ml-press" aria-pressed={texto === x} onClick={() => setResp({ [corto.campo]: x })} style={{ minHeight: 40, padding: "4px 16px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: texto === x ? C.amarillo : "#fff", color: C.tinta, ...letra, fontSize: 15, cursor: "pointer" }}>{x}</button>)}
      </div>
      <Texto aria-live="polite">{(v.length || texto.trim()) && !suyas ? conPareja(config.mochi.esperando, nombrePareja) : p.nota}</Texto>
    </>
  );
};

// Las dos partes juntas. También se usa al volver a abrir la semilla terminada.
export function PlanJunto({ p, mias = {}, suya = null, nombreYo, nombrePareja, onElegir }) {
  const m = p.mochi, con = (t, n) => conPareja(t.replace("{nombre}", "{pareja}"), n);
  const parte = (nombre, r, color) => {
    const lista = (r?.meAyuda || []).map(id => p.chips.opciones.find(o => o.id === id)?.label).filter(Boolean);
    return lista.length > 0 && (
      <div style={{ marginBottom: 9, padding: "9px 14px", borderRadius: 15, border: `2.2px solid ${C.linea}`, background: color, overflowWrap: "anywhere" }}>
        <span style={{ display: "block", fontSize: 14.5, fontWeight: 700 }}>{con(m.leAyuda, nombre)}</span>
        <span style={{ display: "block", ...letra, fontSize: 17, lineHeight: 1.25 }}>{lista.join(" · ")}</span>
      </div>
    );
  };
  const propuestas = palabrasPropuestas(mias, suya || {}), nuestra = nuestraPalabra(mias, suya || {});
  return (
    <>
      {parte(nombreYo, mias, C.azul)}{parte(nombrePareja, suya, C.rosa)}
      {propuestas.length > 0 && (
        <section style={{ marginTop: 14 }}>
          {suya && propuestas.length > 1 ? (
            <>
              <Pregunta nota={m.palabraInstruccion}>{m.palabraTitulo}</Pregunta>
              <div role="radiogroup" aria-label={m.palabraTitulo} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {propuestas.map(x => (
                  <Opcion key={x.texto} alto={62} on={nuestra === x.texto} color={nuestra === x.texto ? C.amarillo : "#fff"} onClick={() => onElegir(x.texto)}>
                    <span style={{ display: "block", fontSize: 18, overflowWrap: "anywhere" }}>{x.texto}</span>
                    <span style={{ display: "block", marginTop: 2, color: C.tinta2, fontFamily: T.font, fontSize: 14, fontWeight: 700 }}>{con(m.propuso, x.quien === "yo" ? nombreYo : nombrePareja)}</span>
                  </Opcion>
                ))}
              </div>
            </>
          ) : (
            <><Pregunta>{m.palabraTitulo}</Pregunta><div style={{ width: "fit-content", maxWidth: "100%", boxSizing: "border-box", margin: "0 auto", padding: "6px 26px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: C.amarillo, ...letra, fontSize: 20, overflowWrap: "anywhere" }}>{nuestra}</div></>
          )}
        </section>
      )}
    </>
  );
}

Plan.Juntas = function Juntas({ p }) {
  return (
    <>
      <Encabezado titulo={p.mochi.titulo}>{p.mochi.listo}</Encabezado>
      <Lienzo y0={164} alto={278}>
        <Capa><Arcoiris /><Nube x={14} y={214} w={72} /><Nube x={304} y={214} w={72} /><Prado /><Flores en={[[26, 370, C.rosa], [346, 370, "#fff"]]} /></Capa>
        <Panda id="juntos" x={70} piso={436} w={250} />
      </Lienzo>
    </>
  );
};
Plan.Juntas.fondo = SOL;
Plan.Juntas.Barra = ({ p, respuestas, setResp, suya, nombreYo, nombrePareja }) => <PlanJunto p={p} mias={respuestas} suya={suya} nombreYo={nombreYo} nombrePareja={nombrePareja} onElegir={t => setResp(elegirPalabra(t))} />;
