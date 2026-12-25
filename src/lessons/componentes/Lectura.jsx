// Lección en tarjetas que se deslizan, una por bloque, con su ilustración arriba.
// Una tarjeta puede llevar `lista` = [{ id, label, detalle, imagen }] debajo del texto,
// `numero` (Semilla no.13): número grande arriba del título.
// `letras` = [{ letra, nombre, texto }] (Semilla no.12: cada letra de STOP y TIPP en grande),
// y `nota` = línea chiquita con candado debajo del título (Semilla no.10). El texto respeta los saltos de línea.
// `idx` / `onIdx`: tarjeta actual (se guarda para retomar). El botón "Siguiente" lo pone LessonFlow,
// así también se puede avanzar sin deslizar (lector de pantalla, teclado).
import React, { useEffect, useRef } from "react";
import { T, titleStyle, PandaArt } from "../ui";
import { FilaIlustrada } from "./Autoevaluar";
import { NotaPrivada } from "./base";
import { LetraGrande } from "./JuegoOrdenar";

// Letras de una técnica (Semilla no.12: STOP y TIPP): la letra grande, el nombre en bold y su texto
export const ListaLetras = ({ letras }) => (
  <ul style={{ listStyle: "none", margin: "16px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12, textAlign: "left" }}>
    {letras.map((l, i) => (
      <li key={`${l.letra}${i}`} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <LetraGrande letra={l.letra} />
        <div style={{ color: T.text, fontSize: 15.5, fontWeight: 600, lineHeight: 1.45, paddingTop: 2 }}>
          <span style={{ fontWeight: 800 }}>{l.nombre}:</span> {l.texto}
        </div>
      </li>
    ))}
  </ul>
);

const TarjetaLectura = ({ c, i }) => (
  <>
    <PandaArt img={c.imagen} maxH={200} />
    {/* `numero` (Semilla no.13): el número grande de cada paso */}
    {c.numero && <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}><LetraGrande letra={c.numero} size={56} /></div>}
    {c.etiqueta && <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 20 }}>{c.etiqueta}</div>}
    <h1 style={{ ...titleStyle, fontSize: i === 0 ? 32 : 27, marginTop: c.etiqueta ? 4 : 20 }}>{c.titulo}</h1>
    {c.autor && <div style={{ textAlign: "center", color: T.text2, fontSize: 14, fontWeight: 800, marginTop: 6 }}>{c.autor}</div>}
    {c.nota && <NotaPrivada>{c.nota}</NotaPrivada>}
    {c.subtitulo && <h2 style={{ ...titleStyle, fontSize: 22, marginTop: 18 }}>{c.subtitulo}</h2>}
    {c.texto && <p style={{ textAlign: "center", color: T.text, fontSize: 17, fontWeight: 600, lineHeight: 1.5, margin: "14px 0 0", whiteSpace: "pre-line" }}>{c.texto}</p>}
    {c.letras && <ListaLetras letras={c.letras} />}
    {/* `guia`: qué hacer con esta tarjeta */}
    {c.guia && <p style={{ textAlign: "center", color: T.text2, fontSize: 15, fontWeight: 800, lineHeight: 1.45, margin: "16px 0 0" }}>{c.guia}</p>}
    {c.lista && (
      <ul style={{ listStyle: "none", margin: "18px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 16, textAlign: "left" }}>
        {c.lista.map(f => <li key={f.id}><FilaIlustrada f={f} /></li>)}
      </ul>
    )}
  </>
);

// El carrusel solo: `Tarjeta` ({ c, i, activa }) dibuja cada una. Lo usan también los mundos (src/lessons/mundos).
// `lleno`: ocupa todo el alto, cada tarjeta se desliza por su cuenta y los puntos de avance los pone quien lo usa.
export function Carrusel({ tarjetas, idx = 0, onIdx, Tarjeta, margen = T.side, lleno = false }) {
  const ref = useRef(null);
  const espera = useRef(null);
  useEffect(() => () => clearTimeout(espera.current), []);

  // Al terminar de deslizar, la tarjeta visible pasa a ser la actual
  const alDetenerse = () => {
    const el = ref.current;
    if (!el?.clientWidth) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== idx) onIdx(i);
  };
  const detener = useRef(alDetenerse);
  detener.current = alDetenerse;
  const onScroll = () => {
    clearTimeout(espera.current);
    espera.current = setTimeout(() => detener.current(), 150);
  };

  // Botón o flecha: muestra la tarjeta actual. Sin desplazamiento suave: si se interrumpe,
  // el navegador puede pasarse de largo y saltarse una tarjeta.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const x = idx * el.clientWidth;
    if (Math.abs(el.scrollLeft - x) > 2) el.scrollTo({ left: x, behavior: "auto" });
  }, [idx]);

  return (
    <div style={lleno ? { height: "100%" } : undefined}>
      <div ref={ref} onScroll={onScroll} className="ml-snap" aria-roledescription="carrusel"
        style={{ display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", ...(lleno ? { height: "100%", overflowY: "hidden" } : { margin: `0 -${margen}px` }) }}>
        {tarjetas.map((c, i) => (
          <section key={i} aria-label={`Tarjeta ${i + 1} de ${tarjetas.length}`} aria-hidden={i !== idx}
            style={{ flex: "0 0 100%", scrollSnapAlign: "center", scrollSnapStop: "always", boxSizing: "border-box", padding: `0 ${margen}px`, ...(lleno ? { height: "100%", overflowY: "auto" } : {}) }}>
            <Tarjeta c={c} i={i} activa={i === idx} />
          </section>
        ))}
      </div>
      {!lleno && <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 20 }} aria-hidden="true">
        {tarjetas.map((_, i) => (
          <span key={i} style={{ width: i === idx ? 18 : 7, height: 7, borderRadius: 99, background: i === idx ? T.purple : T.track, transition: `all ${T.anim}` }} />
        ))}
      </div>}
    </div>
  );
}

export default function Lectura({ p, idx = 0, onIdx }) {
  return <Carrusel tarjetas={p.tarjetas} idx={idx} onIdx={onIdx} Tarjeta={TarjetaLectura} />;
}
