// El mismo mensaje sin respuesta: al cambiar la idea, el tablero cambia lo que siente y lo que hace.
import React from "react";
import { visto } from "../../../logic/detective";
import { TituloBandeja } from "../jacaranda/base";
import { Alfiler, C, Campo, conPareja, Consejo, Encabezado, Instruccion, letra, Nubecita, Opcion, PANDA, Papel, Pares, Tablero } from "./base";

const Llama = () => <svg viewBox="-1.5 -1.5 33 41" width="27" aria-hidden="true"><path d="M15 0C17 9 30 13 30 25C30 33 23 38 15 38C7 38 0 33 0 25C0 19 3 15 6 11L10 16C13 12 15 7 15 0Z" fill={C.fuerte} stroke={C.linea} strokeWidth="2.6" strokeLinejoin="round" /><path d="M15 21C18 25 21 27 21 31C21 35 18 37 15 37C12 37 9 35 9 31C9 27 12 25 15 21Z" fill={C.amarillo} /></svg>;
const Gota = () => <svg viewBox="-1.5 -1.5 27 37" width="25" aria-hidden="true"><path d="M12 0C15 9 24 14 24 22C24 29 19 34 12 34C5 34 0 29 0 22C0 14 9 9 12 0Z" fill="#A9D3EE" stroke={C.linea} strokeWidth="2.6" strokeLinejoin="round" /></svg>;
const Globito = ({ children }) => <svg viewBox="-1.5 -1.5 47 34" width="44" aria-hidden="true"><path d="M8 0H36Q44 0 44 8V14Q44 22 36 22H20L10 31V22H8Q0 22 0 14V8Q0 0 8 0Z" fill="#fff" stroke={C.linea} strokeWidth="2.4" strokeLinejoin="round" /><text x="22" y="15.5" textAnchor="middle" fontFamily={letra.fontFamily} fontWeight="800" fontSize="13" fill={C.tinta}>{children}</text></svg>;
const Interroga = () => <span style={{ ...letra, fontSize: 30, lineHeight: 1 }}>?</span>;
const Sol = () => <svg viewBox="0 0 40 40" width="36" aria-hidden="true"><g stroke={C.linea} strokeWidth="2.6" strokeLinecap="round"><path d="M20 2V7M20 33V38M2 20H7M33 20H38M7 7L11 11M29 29L33 33M33 7L29 11M11 29L7 33" /><circle cx="20" cy="20" r="9" fill={C.amarillo} /></g></svg>;
const SIENTE = { enojo: Llama, triste: Gota, duda: Interroga, calma: Sol };
const DICE = { enojo: "ok.", triste: "…", duda: "¿?", calma: ":)" };

export default function Visto({ p, respuestas, nombrePareja }) {
  const v = visto(p, respuestas);
  const Icono = v?.siente ? SIENTE[v.animo] : null;
  const col = [
    [C.lila, v && <Nubecita animo={v.animo} ancho={42} />, v?.piensa],
    [C.durazno, Icono && <Icono />, v?.siente],
    [C.amarillo, v?.hace && <Globito>{DICE[v.animo]}</Globito>, v?.hace],
  ];
  return (
    <>
      <Encabezado titulo={p.titulo}>{conPareja(p.subtitulo, nombrePareja)}</Encabezado>
      <div style={{ flex: 1, padding: "14px 0", display: "grid", alignContent: "center" }}>
        <Tablero>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.08fr", gap: 12 }}>
            <Papel style={{ transform: "rotate(-3deg)", padding: "8px 7px 14px", display: "grid", alignItems: "center" }}>
              <Alfiler color={C.amarillo} />
              <span style={{ background: "#D8EDFA", borderRadius: 7, display: "grid", placeItems: "center" }}><img src={PANDA("detective")} alt="" style={{ width: "100%", maxHeight: 92, objectFit: "contain" }} /></span>
            </Papel>
            <Papel style={{ padding: "13px 9px 11px", ...letra, fontSize: 15.5, textAlign: "center" }}>
              <Alfiler color="#8ACB88" />
              {p.pasoTitulo}
              <span style={{ display: "block", margin: "7px 0 5px", padding: "8px 6px", borderRadius: "13px 13px 2px 13px", background: C.azul }}>{p.mensaje}</span>
              <span style={{ display: "block", textAlign: "right", color: C.tinta2, fontFamily: "inherit", fontSize: 13.5 }}>{p.hora}</span>
              <Alfiler style={{ top: "auto", bottom: -8 }} />
            </Papel>
          </div>
          <svg viewBox="0 0 100 30" preserveAspectRatio="none" width="100%" height="30" aria-hidden="true" style={{ display: "block" }}><path d="M75 0L16.3 30H83.7" fill="none" stroke={C.hilo} strokeWidth="3.4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" /></svg>
          <div aria-live="polite" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 7 }}>
            {col.map(([color, dibujo, texto], i) => (
              <Papel key={p.columnas[i]} color={color} style={{ minHeight: 122, padding: "12px 4px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, textAlign: "center" }}>
                <Alfiler />
                <span style={{ ...letra, minWidth: "74%", padding: "2px 6px", boxSizing: "border-box", borderRadius: 12, background: "#fff", fontSize: 13.5 }}>{p.columnas[i]}</span>
                <span key={texto || "vacio"} className={texto ? "md-clava" : undefined} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, maxWidth: "100%", ...letra, fontSize: 14, lineHeight: 1.15, overflowWrap: "anywhere" }}>{dibujo}{texto || (!v && <span style={{ fontSize: 26, opacity: 0.45 }}>?</span>)}</span>
              </Papel>
            ))}
          </div>
        </Tablero>
      </div>
    </>
  );
}
Visto.fondo = C.menta;
Visto.Barra = ({ p, respuestas, setResp }) => {
  const color = [C.amarillo, C.azul, C.verde], otra = respuestas.visto === "otra";
  return (
    <>
      <TituloBandeja id="md-visto">{p.bandeja}</TituloBandeja>
      <Instruccion>{p.instruccion}</Instruccion>
      <Pares role="radiogroup" aria-labelledby="md-visto">
        {p.opciones.map((o, i) => <Opcion key={o.id} on={respuestas.visto === o.id} color={color[i]} onClick={() => setResp({ visto: o.id })}>{o.piensa}</Opcion>)}
        <Opcion on={otra} onClick={() => setResp({ visto: "otra" })}>{p.otra}</Opcion>
      </Pares>
      {otra && (
        <div className="md-clava" style={{ marginTop: 11 }}>
          <Campo autoFocus={!respuestas.vistoOtra} valor={respuestas.vistoOtra} onCambio={t => setResp({ vistoOtra: t })} etiqueta={p.bandeja} placeholder={p.placeholder} max={40} />
          <div id="md-sentirias" style={{ ...letra, fontSize: 16, textAlign: "center", margin: "11px 0 9px" }}>{p.sentirias}</div>
          <Pares role="radiogroup" aria-labelledby="md-sentirias">{p.emociones.map(e => { const on = respuestas.vistoEmocion === e.id; return <Opcion key={e.id} on={on} color={on ? C.amarillo : "#fff"} onClick={() => setResp({ vistoEmocion: e.id })}>{e.siente}</Opcion>; })}</Pares>
        </div>
      )}
      <Consejo>{p.nota}</Consejo>
    </>
  );
};
