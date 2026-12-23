import React, { useEffect, useState } from "react";
import { CARTAS_LOTERIA } from "../content/loteria";
import { crearLoteria, voltear, seguir, paresDe, preguntaDe } from "../logic/loteria";

// ═══════════════════════════════════════════════
// LOTERÍA DE NOSOTROS — memoria con cartas de lotería y frijolitos
// Cada par abre una preguntita sobre la otra persona. No se califica a la pareja.
// ═══════════════════════════════════════════════

const FONT = "'Baloo 2',sans-serif";
const TINTA = "#3f2f5a";
const LINEA = "#3e3c3e";
const ROSA = "#e8608c";
const FONDO = "#f8ecc6";
const MS_FALLO = 1300;

const CARTA = Object.fromEntries(CARTAS_LOTERIA.map(c => [c.id, c]));

const CSS = `
@keyframes lotVoltea { from { transform: scaleX(0.08); } to { transform: scaleX(1); } }
.lot button { font-family: ${FONT}; -webkit-tap-highlight-color: transparent; }
.lot button:focus-visible { outline: 3px solid #8b6fc9; outline-offset: 2px; }
.lot-carta { animation: lotVoltea .22s ease-out; }
.lot-papel { flex: none; }
.lot-turnos { padding: 10px 16px; }
.lot-franja { height: 60px; }
.lot-franja img { height: 58px; }
.lot-panel { height: calc(172px + env(safe-area-inset-bottom, 0px)); padding: 10px 20px calc(env(safe-area-inset-bottom, 0px) + 18px); }
/* Celulares bajitos: el espacio es para las cartas */
@media (max-height: 700px) {
  .lot-papel { height: 34px; overflow: hidden; border-top: 2.5px solid ${LINEA}; }
  .lot-papel svg { margin-top: -9px; }
  .lot-turnos { padding: 6px 16px; }
  .lot-franja { height: 44px; }
  .lot-franja img { height: 42px; }
  .lot-panel { height: calc(146px + env(safe-area-inset-bottom, 0px)); padding: 5px 20px calc(env(safe-area-inset-bottom, 0px) + 12px); }
}
@media (max-height: 600px) { .lot-papel { display: none; } }
@media (prefers-reduced-motion: reduce) { .lot-carta { animation: none; } }
`;

function Frijol({ size = 15, style }) {
  return <span aria-hidden="true" style={{ display: "block", width: size, height: size * 0.68, boxSizing: "border-box", borderRadius: "50%",
    background: "#8a4b3a", border: `1.6px solid ${LINEA}`, transform: "rotate(-22deg)", ...style }}/>;
}

function PapelPicado() {
  return (
    <svg viewBox="0 0 390 44" aria-hidden="true" style={{ display: "block", width: "100%" }}>
      {["#f6a9bd", "#fbe08a", "#a9d3ee", "#c9b3ec", "#b5d6a4", "#f7b9a4"].map((c, i) => (
        <g key={c} transform={`translate(${6 + i * 64} 1)`}>
          <path d="M0 0H58V34L52 42L46 34L40 42L34 34L29 42L24 34L18 42L12 34L6 42L0 34Z" fill={c} stroke={LINEA} strokeWidth="1.6" strokeLinejoin="round"/>
          <path transform="translate(22 11)" d="M7 13C2 9 0 6.5 0 4C0 1.5 1.8 0 3.7 0C5.2 0 6.3 .8 7 2C7.7 .8 8.8 0 10.3 0C12.2 0 14 1.5 14 4C14 6.5 12 9 7 13Z" fill={FONDO}/>
          <circle cx="12" cy="17" r="3" fill={FONDO}/><circle cx="46" cy="17" r="3" fill={FONDO}/>
        </g>
      ))}
      <path d="M0 1.2H390" stroke={LINEA} strokeWidth="2.5"/>
    </svg>
  );
}

function Jugador({ nombre, pares, activo }) {
  return (
    <div aria-label={`${nombre}: ${pares} ${pares === 1 ? "par" : "pares"}${activo ? ", es su turno" : ""}`} role="group"
      style={{ flex: 1, minWidth: 0, height: 42, boxSizing: "border-box", padding: "0 14px 0 18px", borderRadius: 21, display: "flex", alignItems: "center", gap: 8,
        background: activo ? ROSA : "#fff", color: activo ? "#fff" : TINTA }}>
      <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 800, fontSize: 19 }}>{nombre}</span>
      <span style={{ flex: "none", display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 3, maxWidth: 70 }}>
        {Array.from({ length: pares }, (_, i) => <Frijol key={i} size={pares > 4 ? 13 : 15}/>)}
      </span>
    </div>
  );
}

function Carta({ carta, visible, ganada, resaltada, posicion, onClick }) {
  const base = { minWidth: 0, minHeight: 0, width: "100%", height: "100%", boxSizing: "border-box", padding: 0, borderRadius: 10, position: "relative", overflow: "hidden" };
  if (!visible) return (
    <button type="button" onClick={onClick} aria-label={`Carta ${posicion}, tapada`}
      style={{ ...base, background: "#b8a0e8", border: `2.2px solid ${LINEA}`, cursor: "pointer" }}>
      <span style={{ position: "absolute", inset: 5, borderRadius: 6, background: "#cdbcf0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src="/gratitud/flor-rosa.webp" alt="" style={{ height: "62%", maxWidth: "70%", objectFit: "contain" }}/>
      </span>
    </button>
  );
  return (
    <button type="button" disabled aria-label={`Carta ${posicion}, ${carta.nombre}${ganada ? ", con frijolito" : ""}`} className="lot-carta"
      style={{ ...base, background: "#fffaf0", border: `2.2px solid ${resaltada ? ROSA : LINEA}`, boxShadow: resaltada ? `0 0 0 2px ${ROSA}` : "none", color: TINTA, display: "flex", flexDirection: "column", padding: "5px 5px 2px" }}>
      <span style={{ flex: 1, minHeight: 0, width: "100%", borderRadius: 5, background: carta.tono, position: "relative" }}>
        <img src={carta.img} alt="" style={{ position: "absolute", left: "8%", top: "8%", width: "84%", height: "84%", objectFit: "contain" }}/>
      </span>
      <span style={{ flex: "none", fontWeight: 800, fontSize: "clamp(8.5px, 2.7vw, 12.5px)", lineHeight: 1.35, whiteSpace: "nowrap", alignSelf: "stretch", margin: "0 -5px", textAlign: "center" }}>{carta.nombre}</span>
      {ganada && !resaltada && <Frijol style={{ position: "absolute", left: 7, top: 8 }}/>}
    </button>
  );
}

export default function Loteria({ onBack, nombres, onTerminar }) {
  const [juego, setJuego] = useState(() => crearLoteria(CARTAS_LOTERIA));
  const { fase, turno, mesa, abiertas, ganadas } = juego;
  const pares = [paresDe(juego, 0), paresDe(juego, 1)];
  const completa = (pares[0] + pares[1]) * 2 === mesa.length;

  // Las dos cartas distintas se quedan un momento a la vista antes de taparse
  useEffect(() => {
    if (fase !== "fallo") return;
    const t = setTimeout(() => setJuego(seguir), MS_FALLO);
    return () => clearTimeout(t);
  }, [fase]);

  const continuar = () => {
    if (completa) onTerminar?.();
    setJuego(seguir(juego));
  };
  const salir = () => {
    if (completa && fase === "pregunta") onTerminar?.();
    onBack();
  };
  const otra = () => setJuego(crearLoteria(CARTAS_LOTERIA, { empieza: 1 - juego.empieza }));

  const panel = {
    jugando: { titulo: `Le toca a ${nombres[turno]}`, sub: "Voltea dos cartas y busca el par" },
    fallo: { titulo: "¡Casi!", sub: `Ahora le toca a ${nombres[1 - turno]}` },
    pregunta: { titulo: preguntaDe(juego, nombres), boton: "Ya platicamos", accion: continuar },
    fin: { titulo: "¿Qué respuesta les gustó más?", sub: `Pares: ${nombres[0]} ${pares[0]} · ${nombres[1]} ${pares[1]}`, boton: "Otra lotería", accion: otra },
  }[fase];
  const aviso = fase === "pregunta" ? `¡Par de ${nombres[turno]}!` : fase === "fin" ? "¡Buenas!" : "";
  const subEstilo = { fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 14, color: "#6b5a87", lineHeight: 1.3 };

  return (
    <div className="lot" style={{ position: "fixed", inset: 0, zIndex: 1002, background: FONDO, color: TINTA, fontFamily: FONT }}>
      <style>{CSS}</style>
      <div style={{ height: "100%", maxWidth: 480, margin: "0 auto", display: "flex", flexDirection: "column", boxSizing: "border-box", paddingTop: "calc(var(--margen-arriba, 0px) + 8px)" }}>
        <div style={{ flex: "none", display: "flex", alignItems: "center", padding: "0 16px 8px" }}>
          <button type="button" onClick={salir} aria-label="Volver" style={{ width: 44, height: 44, flex: "none", borderRadius: "50%", border: "none", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
            <svg width="12" height="20" viewBox="0 0 12 20" fill="none" aria-hidden="true"><path d="M10 2L2 10L10 18" stroke={TINTA} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <h1 style={{ flex: 1, margin: "0 44px 0 0", textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: "clamp(21px, 6.6vw, 28px)", lineHeight: 1.2 }}>Lotería de nosotros</h1>
        </div>
        <div className="lot-papel"><PapelPicado/></div>
        <div className="lot-turnos" style={{ flex: "none", display: "flex", gap: 12 }}>
          {nombres.map((n, i) => <Jugador key={i} nombre={n} pares={pares[i]} activo={fase !== "fin" && turno === i}/>)}
        </div>

        <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#e5b878", borderTop: `5px solid ${LINEA}` }}>
          <div style={{ flex: 1, minHeight: 0, padding: "10px 18px 0" }}>
            <div style={{ height: "100%", maxHeight: 470, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridTemplateRows: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
              {mesa.map((id, i) => (
                <Carta key={`${juego.empieza}-${i}`} carta={CARTA[id]} posicion={i + 1} ganada={id in ganadas} visible={id in ganadas || abiertas.includes(i)}
                  resaltada={fase === "pregunta" && abiertas.includes(i)} onClick={() => setJuego(j => voltear(j, i))}/>
              ))}
            </div>
          </div>
          <div className="lot-franja" style={{ flex: "none", padding: "0 20px 0 18px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8 }}>
            <div style={{ minWidth: 0, alignSelf: "center" }}>
              {aviso && <div style={{ background: "#fff", borderRadius: 19, padding: "6px 18px", fontWeight: 800, fontSize: 17, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{aviso}</div>}
            </div>
            <img src="/raices/pandas-asomados.webp" alt="" style={{ flex: "none", display: "block" }}/>
          </div>
        </div>

        <div className="lot-panel" style={{ flex: "none", boxSizing: "border-box", background: "#fffaf0", borderTop: `2.2px solid ${LINEA}`, display: "flex", flexDirection: "column", textAlign: "center" }}>
          <div aria-live="polite" style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
            <div style={{ fontWeight: 800, fontSize: "clamp(18px, 5.3vw, 22px)", lineHeight: 1.15, textWrap: "balance" }}>{panel.titulo}</div>
            {panel.sub && <div style={subEstilo}>{panel.sub}</div>}
            {fase === "pregunta" && <button type="button" onClick={continuar} style={{ ...subEstilo, fontFamily: "'Nunito',sans-serif", background: "none", border: "none", padding: "5px 12px", cursor: "pointer" }}>Si no se antoja, pueden saltarla</button>}
          </div>
          {panel.boton && <button type="button" onClick={panel.accion} style={{ flex: "none", height: 52, border: "none", borderRadius: 18, background: ROSA, boxShadow: "0 5px 0 #b8456c", color: "#fff", fontWeight: 800, fontSize: 20, cursor: "pointer" }}>{panel.boton}</button>}
        </div>
      </div>
    </div>
  );
}
