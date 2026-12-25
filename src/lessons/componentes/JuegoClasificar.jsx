// Tarjetas que se arrastran o se tocan (tarjeta y luego caja) hacia 2 o 3 cajas.
// Cada tarjeta muestra su retroalimentación al soltarla. En la caja equivocada tiembla y se intenta otra vez.
// `vista` (mundos, src/lessons/mundos): estilos y dibujo propios { titulo, tarjetas(p), tarjeta(activa), cajas, caja, Fondo, Interior }; la mecánica es la misma.
// Sin puntos ni marcador. Reutilizable: p = { titulo, imagen, globo y etiquetaGlobo (opcionales), final (opcional: { titulo, texto }), cajas: [{id,label,imagen}], tarjetas: [{id,texto,caja,retro,equivocada}] }
import React, { useRef, useState } from "react";
import { T, PandaArt } from "../ui";
import { Titulo, Ayuda } from "./base";
import TarjetaRetro from "./TarjetaRetro";
import { soltarTarjeta } from "../../logic/leccionFlow";

const MIN_ARRASTRE = 8; // px: menos que esto cuenta como toque

export default function JuegoClasificar({ p, tablero = {}, onTablero, vista = {} }) {
  const [elegida, setElegida] = useState(null);
  const [arrastre, setArrastre] = useState(null); // { id, dx, dy, caja }
  const [intento, setIntento] = useState(0); // vuelve a mostrar y anunciar la retroalimentación en cada intento
  const inicio = useRef(null);
  const ignorarClick = useRef(false);
  const cajas = useRef({});
  const colocadas = tablero.colocadas || {};
  const ultima = tablero.ultima;
  const pendientes = p.tarjetas.filter(t => !colocadas[t.id]);

  const soltar = (tarjeta, caja) => {
    setElegida(null);
    setIntento(n => n + 1);
    onTablero(soltarTarjeta(p, tablero, tarjeta, caja));
  };

  const cajaEn = (x, y) => Object.entries(cajas.current).find(([, el]) => {
    const r = el?.getBoundingClientRect();
    return r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  })?.[0] || null;

  const abajo = (e, id) => {
    if (e.button > 0) return;
    ignorarClick.current = false;
    inicio.current = { id, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const mover = e => {
    const i = inicio.current;
    if (!i) return;
    const dx = e.clientX - i.x, dy = e.clientY - i.y;
    if (!arrastre && Math.hypot(dx, dy) < MIN_ARRASTRE) return;
    setArrastre({ id: i.id, dx, dy, caja: cajaEn(e.clientX, e.clientY) });
  };
  const arriba = e => {
    const i = inicio.current;
    inicio.current = null;
    if (!i || !arrastre) return; // fue un toque: lo atiende onClick
    ignorarClick.current = true;
    const caja = cajaEn(e.clientX, e.clientY);
    setArrastre(null);
    if (caja) soltar(i.id, caja);
  };
  const cancelar = () => { inicio.current = null; setArrastre(null); };

  const tarjetaUltima = ultima && p.tarjetas.find(t => t.id === ultima.tarjeta);

  return (
    <>
      <PandaArt img={p.imagen} maxH={110} />
      <Titulo style={{ marginTop: 10, ...vista.titulo }}>{p.titulo}</Titulo>
      <Ayuda style={vista.ayuda}>{p.ayuda}</Ayuda>
      {p.globo && (
        <div style={{ position: "relative", margin: "14px auto 0", width: "fit-content", maxWidth: "100%", boxSizing: "border-box", padding: "12px 20px", background: T.white, border: `1.5px solid ${T.border}`,
          borderRadius: 20, color: T.text, fontSize: 16.5, fontWeight: 800, textAlign: "center" }}>
          {p.etiquetaGlobo && <div style={{ color: T.text2, fontSize: 12.5, fontWeight: 800, marginBottom: 2 }}>{p.etiquetaGlobo}</div>}
          {p.globo}
          <span aria-hidden="true" style={{ position: "absolute", bottom: -8, left: 28, width: 13, height: 13, background: T.white, borderRight: `1.5px solid ${T.border}`, borderBottom: `1.5px solid ${T.border}`, transform: "rotate(45deg)" }} />
        </div>
      )}

      {pendientes.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22, ...vista.tarjetas?.(p) }}>
          {pendientes.map(t => {
            const a = arrastre?.id === t.id ? arrastre : null;
            const on = elegida === t.id;
            // Al elegirla o arrastrarla deja de temblar; así el temblor vuelve a empezar en cada intento.
            // La key debe ser fija: si cambiara a medio arrastre, el botón se volvería a crear y perdería el dedo.
            const mal = !a && !on && ultima && !ultima.ok && ultima.tarjeta === t.id;
            return (
              <button key={t.id} type="button" aria-pressed={on} aria-label={t.texto}
                onPointerDown={e => abajo(e, t.id)} onPointerMove={mover} onPointerUp={arriba} onPointerCancel={cancelar} onLostPointerCapture={cancelar}
                onClick={() => { if (ignorarClick.current) { ignorarClick.current = false; return; } setElegida(on ? null : t.id); }}
                style={{ position: "relative", zIndex: a ? 5 : 1, width: "100%", minHeight: 50, padding: "10px 16px", borderRadius: T.radius,
                  border: `1.5px solid ${on || a ? T.purple : T.border}`, background: on || a ? T.selBg : T.white, color: T.text, fontSize: 15, fontWeight: 800, lineHeight: 1.3,
                  cursor: a ? "grabbing" : "grab", touchAction: "none", userSelect: "none", WebkitUserSelect: "none",
                  transform: a ? `translate(${a.dx}px, ${a.dy}px)` : undefined, boxShadow: a ? "0 6px 16px rgba(68,54,95,0.18)" : undefined,
                  transition: a ? "none" : `background ${T.anim}, border-color ${T.anim}`, animation: mal ? "mlTiembla 150ms ease-out" : undefined, ...vista.tarjeta?.(on || !!a) }}>
                {t.texto}
              </button>
            );
          })}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: 18, ...vista.cajas }}>
        {vista.Fondo && <vista.Fondo />}
        {p.cajas.map(c => {
          const dentro = p.tarjetas.filter(t => colocadas[t.id] === c.id);
          const activa = arrastre?.caja === c.id;
          return (
            <button key={c.id} type="button" ref={el => { cajas.current[c.id] = el; }} onClick={() => elegida && soltar(elegida, c.id)}
              aria-disabled={!elegida} aria-label={[c.label, ...dentro.map(t => t.texto)].join(". ")}
              style={{ flex: "1 1 0", minWidth: 0, minHeight: 112, padding: "12px 6px", borderRadius: T.radius, cursor: elegida ? "pointer" : "default",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: dentro.length ? "flex-start" : "center", gap: 8,
                border: `1.5px ${dentro.length ? "solid" : "dashed"} ${activa || elegida ? T.purple : dentro.length ? T.border : T.placeholder}`,
                background: activa ? T.selBg : dentro.length ? T.white : "transparent", color: T.text, fontSize: 14.5, fontWeight: 800, lineHeight: 1.2,
                transition: `background ${T.anim}, border-color ${T.anim}`, ...vista.caja }}>
              {vista.Interior ? <vista.Interior c={c} dentro={dentro} activa={activa} elegida={!!elegida} /> : <>
              {c.imagen && <PandaArt img={c.imagen} maxH={64} />}
              {c.label}
              {dentro.map(t => <span key={t.id} style={{ color: T.text2, fontSize: 12.5, fontWeight: 700, lineHeight: 1.3, animation: `mlIn ${T.anim}` }}>{t.texto}</span>)}
              </>}
            </button>
          );
        })}
      </div>

      <TarjetaRetro id={intento} texto={tarjetaUltima ? (ultima.ok ? tarjetaUltima.retro : tarjetaUltima.equivocada) : null} />
      {/* `p.final` (Semilla no.12): una tarjeta de la lección cuando ya están todas en su caja */}
      {p.final && <TarjetaRetro titulo={pendientes.length ? null : p.final.titulo} texto={pendientes.length ? null : p.final.texto} />}
    </>
  );
}
