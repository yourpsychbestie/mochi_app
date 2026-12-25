// Un momento y una ayuda completan la frase de arriba: "Cuando termine de cenar yo lavo los trastes".
import React from "react";
import { T } from "../../ui";
import { conNombre } from "../../componentes/base";
import { nombreO } from "../../../logic/jacaranda";
import { textoListo } from "../../../logic/leccionFlow";
import { encargo, opcionesEncargo } from "../../../logic/casita";
import { EscribirPropio, Encabezado, Ficha, Fila, Nota, TituloBandeja } from "../jacaranda/base";
import { C, Capa, Escena, Estrella, Imagen, PANDA, mueble } from "./dibujos";

const ALTO = 172;
// [ancho, y] para que cada mueble quede parado en el piso
const TAM = { fregadero: [116, 20], frutas: [128, 36], comoda: [116, 32], reloj: [84, 34] };

const Hueco = ({ antes, texto, vacio, color }) => (
  <>
    <span style={{ fontSize: 17, textAlign: "center" }}>{antes}</span>
    <span key={texto} className={texto ? "mj-embona" : undefined} style={{ minHeight: 40, boxSizing: "border-box", padding: "6px 10px", display: "grid", placeItems: "center", borderRadius: 13, border: texto ? `3.2px solid ${C.fuerte}` : `2.4px dashed ${C.tinta2}`, background: texto ? color : "#fff", color: texto ? C.tinta : C.tinta2, fontSize: 17, lineHeight: 1.2, textAlign: "center", overflowWrap: "anywhere" }}>{texto || vacio}</span>
  </>
);

export default function Encargo({ p, respuestas, nombrePareja }) {
  const { cuando, ayuda } = encargo(p, respuestas);
  const m = ayuda?.mueble || (ayuda ? null : "fregadero");
  return (
    <>
      <Encabezado titulo={p.titulo}>{p.subtitulo}</Encabezado>
      <div style={{ padding: "14px 18px 0" }}>
        <div aria-live="polite" style={{ padding: "15px 16px 13px", borderRadius: 24, border: `2.4px solid ${C.linea}`, background: "#fff" }}>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: "11px 14px", fontFamily: T.fontTitle, fontWeight: 800 }}>
            <Hueco antes="Cuando" texto={cuando?.frase} vacio={p.vacioCuando} color={C.rosaClaro} />
            <Hueco antes="yo" texto={ayuda && conNombre(ayuda.frase, nombreO(nombrePareja))} vacio={p.vacioAyuda} color={C.azul} />
          </div>
          <Nota>{p.claro}</Nota>
        </div>
      </div>
      <Escena h={ALTO} piso={{ y: 144, color: C.naranja }} min="min(130px, 16vh)">
        <Capa h={ALTO}>{[[182, 14, C.fuerte, 16], [340, 32, "#A98DDB", 13], [38, 78, C.fuerte, 13]].map(([x, y, c, t], i) => <Estrella key={x} x={x} y={y} t={t} color={c} i={i} />)}</Capa>
        <Imagen src={PANDA.a} x={m ? 81 : 101} y={26} w={84} />
        {m ? <Imagen key={m} src={mueble(m)} x={268 - TAM[m][0] / 2} y={TAM[m][1]} w={TAM[m][0]} /> : <Imagen src={PANDA.b} x={205} y={26} w={84} />}
      </Escena>
    </>
  );
}
Encargo.fondo = "#FFF0C7";
Encargo.Barra = ({ p, respuestas, setResp, nombrePareja }) => {
  const suya = respuestas.encargo === "otro" && textoListo(respuestas.encargoOtro);
  return (
    <>
      <TituloBandeja id="mc-cuando">{p.cuandoTitulo}</TituloBandeja>
      <Fila role="radiogroup" aria-labelledby="mc-cuando">
        {p.cuandos.map(o => { const on = respuestas.cuando === o.id; return <Ficha key={o.id} role="radio" aria-checked={on} orilla={on} color={on ? C.rosaClaro : "#fff"} onClick={() => setResp({ cuando: o.id })}>{o.label}</Ficha>; })}
      </Fila>
      <div style={{ height: 14 }} />
      <TituloBandeja id="mc-ayuda">{p.ayudaTitulo}</TituloBandeja>
      <Fila role="group" aria-labelledby="mc-ayuda">
        {opcionesEncargo(p, respuestas).map(o => { const on = respuestas.encargo === o.id; return <Ficha key={o.id} aria-pressed={on} orilla={on} color={on ? C.azul : "#fff"} onClick={() => setResp({ encargo: o.id })}>{conNombre(o.label, nombreO(nombrePareja))}</Ficha>; })}
        {suya ? <Ficha aria-pressed orilla color={C.azul} onClick={() => setResp({ encargo: null, encargoOtro: "" })}>{respuestas.encargoOtro}</Ficha>
          : <EscribirPropio label={p.otro} placeholder={p.placeholder} agregar={p.agregar} max={30} onAgregar={t => setResp({ encargo: "otro", encargoOtro: t.trim() })} />}
      </Fila>
      <Nota>{p.nota}</Nota>
    </>
  );
};
