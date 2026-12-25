// Campo libre con pistas e interruptor opcional "Compartir con mi pareja" (apagado por defecto).
// Guarda { texto, compartido } en p.campo. El botón "Saltar" lo pone LessonFlow.
// Opcionales (Semilla no.10): sin `p.compartir` no hay interruptor (todo privado); `p.citar` muestra arriba lo que
// escribió en otro campo; `p.escala` agrega debajo una Escala (con su propio campo).
// Semilla no.13: `p.arriba` (texto arriba del título), `p.pistaOtra` (dato de otra semilla, en chiquito) y
// `p.aviso` (función de las respuestas: un aviso suave debajo del campo que no impide seguir).
import React, { useRef } from "react";
import { T, Chip, PandaArt, ToggleCard } from "../ui";
import { Titulo, Ayuda, NotaPrivada, TarjetaCita } from "./base";
import Escala from "./Escala";
import { insertarPista, textoListo, valor } from "../../logic/leccionFlow";

// La lógica del campo (texto, pistas y aviso), sin dibujo. La usan también los mundos (src/lessons/mundos).
export function useEscribir(p, respuestas, setResp) {
  const ref = useRef(null);
  const v = respuestas[p.campo] || {};
  const texto = v.texto || "";
  const aviso = valor(p.aviso, respuestas);
  const cambiar = patch => setResp({ [p.campo]: { texto, compartido: !!v.compartido, ...patch } });
  const pista = x => {
    cambiar({ texto: insertarPista(texto, x.inserta, p.pistas || []) });
    setTimeout(() => { const el = ref.current; if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 0);
  };
  return { ref, v, texto, aviso, cambiar, pista };
}

export default function Escribir({ p, respuestas, setResp }) {
  const { ref, v, texto, aviso, cambiar, pista } = useEscribir(p, respuestas, setResp);
  const cita = p.citar ? respuestas[p.citar]?.texto : null;
  return (
    <>
      {textoListo(cita) && <TarjetaCita>{cita.trim()}</TarjetaCita>}
      <PandaArt img={p.imagen} maxH={130} />
      {p.arriba && <p style={{ textAlign: "center", color: T.text, fontSize: 16, fontWeight: 700, lineHeight: 1.4, margin: "4px 0 0" }}>{p.arriba}</p>}
      {textoListo(p.pistaOtra) && <p style={{ textAlign: "center", color: T.text2, fontSize: 13, fontWeight: 700, lineHeight: 1.4, margin: "6px 0 0", overflowWrap: "anywhere" }}>{p.pistaOtra}</p>}
      <Titulo size={24} style={{ marginTop: 12 }}>{p.titulo}</Titulo>
      <Ayuda>{p.ayuda}</Ayuda>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 16 }}>
        {(p.pistas || []).map(x => <Chip key={x.label} label={x.label} selected={false} onClick={() => pista(x)} ariaLabel={`Pista: ${x.label}`} />)}
      </div>
      <textarea ref={ref} value={texto} onChange={e => cambiar({ texto: e.target.value })} placeholder={p.placeholder} aria-label={p.titulo} rows={4}
        style={{ width: "100%", boxSizing: "border-box", marginTop: 14, padding: "14px 16px", borderRadius: T.radius, border: `1.5px solid ${T.purple}`,
          background: T.white, color: T.text, fontSize: 16, fontWeight: 600, fontFamily: T.font, outline: "none", resize: "none", lineHeight: 1.4 }} />
      <div aria-live="polite">
        {textoListo(aviso) && <p style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 700, lineHeight: 1.45, margin: "10px 0 0", animation: `mlIn ${T.anim}` }}>{aviso}</p>}
      </div>
      {p.compartir && (
        <div style={{ marginTop: 12 }}>
          <ToggleCard label={p.compartir} checked={!!v.compartido} onChange={compartido => cambiar({ compartido })} />
        </div>
      )}
      {v.compartido
        ? <p style={{ textAlign: "center", color: T.text2, fontSize: 13, fontWeight: 700, margin: "12px 0 0" }}>{p.notaCompartido}</p>
        : p.privado && <NotaPrivada>{p.privado}</NotaPrivada>}
      {p.escala && <div style={{ marginTop: 26 }}><Escala p={{ ...p.escala, tamTitulo: 20 }} respuestas={respuestas} setResp={setResp} /></div>}
    </>
  );
}
