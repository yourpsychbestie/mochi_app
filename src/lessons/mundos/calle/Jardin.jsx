// Las ventanitas en el Jardín: el aviso de abajo y la casita de quien se abrió, con las tres respuestas listas.
// El aviso nunca enseña el texto (por si alguien más ve el teléfono) y nada guarda si se abrió o se leyó.
import React, { useState } from "react";
import { T, LESSON_CSS, PrimaryButton } from "../../ui";
import Escenario from "./Escenario";
import { C, Casita, Lienzo, Mini } from "./dibujos";
import { campo, ConCorazon, conPareja, Encabezado, letra, Opcion, Pregunta, Texto } from "./base";

const pildora = rosa => ({ minHeight: 44, padding: "0 16px", borderRadius: 16, border: `2.2px solid ${C.linea}`, background: rosa ? C.fuerte : "#fff", ...letra, color: rosa ? "#fff" : C.tinta, fontSize: 16, cursor: "pointer", whiteSpace: "nowrap" });

export function AvisoVentanita({ t, tipo, nombrePareja, respuesta, onAbrir, onLuego, onCerrar }) {
  const recibida = tipo === "recibida", x = recibida ? t.recibida : t.respuesta;
  return (
    <div role="status" style={{ boxSizing: "border-box", padding: "10px 12px", borderRadius: 20, border: `2.2px solid ${C.linea}`, background: C.papel, fontFamily: T.font }}>
      <style>{LESSON_CSS}</style>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Mini ab={recibida ? 0.35 : 1} size={50} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...letra, fontSize: 17, lineHeight: 1.25 }}>{conPareja(x.aviso, nombrePareja)}</div>
          <div style={{ marginTop: 2, color: C.tinta2, fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{recibida ? x.calma : <span style={{ color: C.tinta }}><ConCorazon>{x.respuestas.find(o => o.id === respuesta)?.label}</ConCorazon></span>}</div>
          {respuesta === "cuentame_mas" && <div style={{ marginTop: 3, color: C.tinta2, fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{x.masTexto}</div>}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, marginTop: 8 }}>
        {recibida ? <><button type="button" className="ml-press" onClick={onLuego} style={pildora(false)}>{x.luego}</button><button type="button" className="ml-press" onClick={onAbrir} style={pildora(true)}>{x.abrir}</button></>
          : <button type="button" className="ml-press" onClick={onCerrar} style={pildora(true)}>{x.cerrar}</button>}
      </div>
    </div>
  );
}

export function VentanitaRecibida({ t, ventanita, nombrePareja, onResponder, onCerrar }) {
  const r = t.recibida;
  const [enviada, setEnviada] = useState(null);
  const responder = id => { if (enviada) return; setEnviada(id); onResponder(id); };
  return (
    <Escenario fondo="#CFE4F4" onCerrar={onCerrar} boton={enviada ? <PrimaryButton onClick={onCerrar}>{r.cerrar}</PrimaryButton> : null}
      barra={(
        <>
          <Pregunta>{conPareja(r.titulo, nombrePareja)}</Pregunta>
          <div style={{ ...campo, textAlign: "center", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{ventanita.texto}</div>
          <h2 id="ma-responder" style={{ ...letra, margin: "13px 0 9px", textAlign: "center", fontSize: 16.5 }}>{r.instruccion}</h2>
          <div role="radiogroup" aria-labelledby="ma-responder" style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {r.respuestas.map((o, i) => <Opcion key={o.id} alto={44} on={enviada === o.id} disabled={!!enviada && enviada !== o.id} color={[C.amarillo, C.rosa, C.azul][i]} onClick={() => responder(o.id)}><ConCorazon>{o.label}</ConCorazon></Opcion>)}
          </div>
          <div aria-live="polite">{enviada && <Texto fuerte>{conPareja(r.listo, nombrePareja)}</Texto>}</div>
        </>
      )}>
      <div key="recibida" style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}><Encabezado titulo={conPareja(r.aviso, nombrePareja)} /><Lienzo y0={118} alto={394}><Casita /></Lienzo></div>
    </Escenario>
  );
}
