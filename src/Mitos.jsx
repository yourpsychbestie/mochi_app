// "¿Mito o realidad?": portada → 12 frases, cada una con lo que encontró un estudio → dónde pensaron distinto y qué platicar.
// Textos aprobados el 25 dic 2026
import React, { useEffect, useState } from "react";
import { C } from "./constants/colors";
import { MITOS, MITOS_CAT } from "./content/mitos";
import { aciertos, correcta, distintas, guardar, leer, siguiente } from "./logic/mitos";
import { TITULO, TARJETA, LINEA, VERDE, AMARILLO, ROSA, LILA, Btn, PandaVestido, Seccion } from "./components/PandasPiezas";
import { PUESTOS, Puesto, Portada, Foquitos, Letrero, Confeti, LetreroMano } from "./components/FeriaPiezas";

const leerBorrador = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const NOMBRE = { M: "Mito", R: "Realidad" };

export default function Mitos({ conoce, onSave, user, nombrePareja, onCerrar, desde = "Camino" }) {
  const rol = user?.isOwner !== false ? "owner" : "partner";
  const otro = rol === "owner" ? "partner" : "owner";
  const lado = rol === "owner" ? "a" : "b";
  const llave = `mochi_mitos_${user?.uid || "invitado"}`;
  const fila = conoce?.[`${MITOS_CAT}-0`];
  const [recien, setRecien] = useState(null); // lo que acabo de terminar, mientras la cuenta se actualiza
  const mio = leer(recien || fila?.[rol]);
  const suyo = leer(fila?.[otro]);
  const [respuestas, setRespuestas] = useState(() => leerBorrador(llave));
  const [vista, setVista] = useState(mio ? "resultado" : "portada");
  const [n, setN] = useState(0);
  const [verTodas, setVerTodas] = useState(false);
  const hechas = MITOS.filter((_, i) => respuestas[i]).length;

  useEffect(() => { window.scrollTo(0, 0); }, [vista, n, !!respuestas[n]]);
  // El resultado puede llegar de la cuenta después de abrir la pantalla
  useEffect(() => { if (mio && vista === "portada") setVista("resultado"); }, [!!mio]);

  const avanzar = () => {
    const i = siguiente(respuestas);
    if (i !== -1) { setN(i); setVista("frase"); return; }
    const texto = guardar(respuestas);
    setRecien(texto);
    onSave(MITOS_CAT, 0, texto, null, !fila?.[rol]);
    try { localStorage.removeItem(llave); } catch { /* sin almacenamiento */ }
    setVista("resultado");
  };
  const contestar = (valor) => {
    if (respuestas[n]) return; // ya se vio la respuesta: no se cambia
    const r = { ...respuestas, [n]: valor };
    setRespuestas(r);
    try { localStorage.setItem(llave, JSON.stringify(r)); } catch { /* sin almacenamiento */ }
  };

  const volverA = `Volver ${desde === "Camino" ? "al Camino" : "a la feria"}`;

  if (vista === "portada") return (
    <Puesto tono={PUESTOS.mito} rotulo="Feria" volverA={volverA} onVolver={onCerrar} escena={
      <div className="fer-pandas fer-escena" style={{ paddingTop: 66 }}>
        <div style={{ marginRight: -22, marginBottom: 44, minWidth: 0 }}><LetreroMano texto="Mito" giro={-9} /></div>
        <PandaVestido ropa={["lentes", "boina"]} lado="b" alto={206} style={{ margin: "0 -4px -4px", position: "relative", zIndex: 1 }} />
        <div style={{ marginLeft: -22, marginBottom: 44, minWidth: 0 }}><LetreroMano texto="Realidad" si giro={9} /></div>
      </div>
    }>
      <Portada titulo="¿Mito o realidad?" intro="Cosas que todo mundo dice del amor. Tú decides si son ciertas y luego ves qué encontraron los estudios."
        dura={hechas ? `Te faltan ${MITOS.length - hechas} de ${MITOS.length} frases` : `${MITOS.length} frases, unos 4 minutos`}
        aviso="Cuando terminen, los dos verán en cuáles pensaron distinto." boton={hechas ? "Seguir" : "Empezar"} onEmpezar={avanzar} />
    </Puesto>
  );

  if (vista === "frase") {
    const p = MITOS[n];
    const elegida = respuestas[n];
    const buena = correcta(p);
    const comun = { rotulo: `${n + 1} de ${MITOS.length}`, volverA: "Salir", onVolver: () => setVista("portada") };
    if (!elegida) return (
      <Puesto key="frase" className="fer-pregunta" tono={PUESTOS.mito} {...comun} escena={
        <>
          <Foquitos total={MITOS.length} prendidos={hechas} />
          <Letrero color={PUESTOS.mito.toldo}><h2 style={{ ...TITULO, fontSize: "clamp(1.2rem, 5.8vw, 1.5rem)", margin: 0, textWrap: "balance" }}>{p.frase}</h2></Letrero>
          <div className="fer-chico"><PandaVestido ropa={["lentes", "boina"]} lado="b" alto={150} style={{ marginBottom: -4 }} /></div>
        </>
      }>
        <div style={{ ...TITULO, fontSize: "1.3rem", marginBottom: 12 }}>¿Tú qué dices?</div>
        <div style={{ display: "flex", gap: 14 }}>
          {["M", "R"].map((v) => (
            <button key={v} type="button" className="fer-opcion" onClick={() => contestar(v)} style={{ background: v === "M" ? ROSA : VERDE, boxShadow: `0 7px 0 ${v === "M" ? "#c95a82" : "#6aa856"}, 0 7px 0 2.8px ${LINEA}` }}>
              <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true" style={{ display: "block", margin: "0 auto 6px" }}>
                <circle cx="23" cy="23" r="21" fill="#fffaf0" stroke={LINEA} strokeWidth="2.6" />
                <path d={v === "M" ? "M15 15L31 31M31 15L15 31" : "M13 24L20.5 31.5L34 16"} fill="none" stroke={v === "M" ? "#c95a82" : "#4f8f3f"} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>{NOMBRE[v]}
            </button>
          ))}
        </div>
      </Puesto>
    );
    return (
      <Puesto key="respuesta" tono={p.mito ? PUESTOS.acierto : { ...PUESTOS.acierto, pared: VERDE, claro: "#c9edb9" }} {...comun} escena={
        <>
          {elegida === buena && <Confeti />}
          <Foquitos total={MITOS.length} prendidos={hechas} />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <PandaVestido ropa={["lentes", "boina"]} lado="b" alto={176} style={{ margin: "0 0 -4px" }} />
            <div role="status" className="fer-brinca" style={{ position: "relative", flex: 1, minWidth: 0, background: "#fff", border: `3px solid ${LINEA}`, borderRadius: 24, padding: "16px 8px 18px" }}>
              <svg width="20" height="28" viewBox="0 0 20 28" aria-hidden="true" style={{ position: "absolute", left: -18, bottom: 26 }}><path d="M20 3L2 18L20 24" fill="#fff" stroke={LINEA} strokeWidth="3" strokeLinejoin="round" /></svg>
              <div style={{ fontSize: "0.98rem", fontWeight: 800, color: C.inkM }}>{elegida === buena ? "Le atinaste" : `Pensaste que era ${NOMBRE[elegida].toLowerCase()}`}</div>
              <div style={{ ...TITULO, fontSize: p.mito ? "clamp(1.6rem, 8.6vw, 2.3rem)" : "clamp(1.3rem, 6.8vw, 1.9rem)", color: p.mito ? "#c23a6c" : "#33704a" }}>¡Es {NOMBRE[buena].toLowerCase()}!</div>
            </div>
          </div>
        </>
      }>
        <h2 style={{ ...TITULO, fontSize: "1.12rem", margin: "0 0 14px", textWrap: "balance" }}>{p.frase}</h2>
        <Seccion titulo="Qué encontraron">
          {p.dice}
          <div style={{ fontSize: "0.8rem", fontWeight: 700, color: C.inkM, marginTop: 8 }}>{p.fuente}</div>
        </Seccion>
        <Seccion titulo="Prueben esto" color={AMARILLO}>{p.prueba}</Seccion>
        <Btn onClick={avanzar} style={{ marginTop: 18 }}>{siguiente(respuestas) === -1 ? "Ver cómo me fue" : "Siguiente"}</Btn>
      </Puesto>
    );
  }

  if (!mio) return null;
  const dif = suyo ? distintas(mio, suyo) : [];
  const platicar = dif.length ? dif.slice(0, 3) : MITOS.filter((p) => p.id === "adivinar");
  return (
    <Puesto tono={PUESTOS.mito} rotulo="Cómo te fue" volverA={volverA} onVolver={onCerrar} escena={
      <>
        <Confeti />
        <Foquitos total={MITOS.length} prendidos={aciertos(mio)} />
        <div className="fer-pandas" style={{ paddingTop: 10 }}>
          <PandaVestido ropa={["lentes"]} lado={lado} alto={172} style={{ margin: "0 -2px -4px" }} />
          <PandaVestido ropa={["bufanda"]} lado={lado === "a" ? "b" : "a"} alto={172} style={{ margin: "0 -2px -4px" }} />
        </div>
      </>
    }>
      <h1 style={{ ...TITULO, fontSize: "1.8rem", margin: "0 0 6px" }}>Le atinaste a {aciertos(mio)} de {MITOS.length}</h1>
      <p style={{ fontSize: "0.96rem", fontWeight: 700, color: C.inkM, lineHeight: 1.45, margin: "0 0 18px" }}>Muchas de estas ideas las aprendimos en canciones, novelas y pláticas de familia. Saberlo no te hace mejor pareja, pero sí da de qué platicar.</p>

      {!suyo ? (
        <Seccion titulo={`Falta ${nombrePareja}`} color={LILA}>Cuando termine, aquí verán en qué pensaron distinto y qué preguntarse.</Seccion>
      ) : (
        <>
          <h2 style={{ ...TITULO, fontSize: "1.4rem", margin: "0 0 4px" }}>{dif.length ? "Para platicar" : "Pensaron igual en todas"}</h2>
          <p style={{ fontSize: "0.95rem", fontWeight: 700, color: C.inkM, lineHeight: 1.45, margin: "0 0 12px" }}>{dif.length ? `Pensaron distinto en ${dif.length} de ${MITOS.length}. Aquí no gana nadie: pregunten de dónde viene cada idea.` : "Les dejamos una pregunta para seguir la plática."}</p>
          {platicar.map((p, i) => (
            <div key={p.id} style={{ ...TARJETA, textAlign: "center", background: [VERDE, LILA, AMARILLO][i % 3] }}>
              <div style={{ ...TITULO, fontSize: "1.1rem" }}>{p.frase}</div>
              {p.yo && <div style={{ display: "flex", gap: 10, margin: "9px 0" }}>{[["Tú", p.yo], [nombrePareja, p.pareja]].map(([q, v], k) => (
                <span key={k} style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere", background: "#fff", border: `2px solid ${LINEA}`, borderRadius: 16, padding: "3px 6px", fontSize: "0.88rem", fontWeight: 800 }}>{q}: {NOMBRE[v].toLowerCase()}</span>
              ))}</div>}
              <div style={{ fontSize: "0.98rem", fontWeight: 700, lineHeight: 1.4, marginTop: 6 }}>{p.platica}</div>
            </div>
          ))}
        </>
      )}

      <Btn claro onClick={() => setVerTodas(!verTodas)} aria-expanded={verTodas} style={{ margin: "4px 0 16px" }}>{verTodas ? "Cerrar las respuestas" : "Ver las 12 respuestas"}</Btn>
      {verTodas && MITOS.map((p) => (
        <div key={p.id} style={TARJETA}>
          <div style={{ fontSize: "0.84rem", fontWeight: 800, color: p.mito ? "#a83d66" : "#33704a" }}>{NOMBRE[correcta(p)]}</div>
          <div style={{ ...TITULO, fontSize: "1.1rem", margin: "2px 0 6px" }}>{p.frase}</div>
          <div style={{ fontSize: "0.93rem", lineHeight: 1.5 }}>{p.dice}</div>
          <div style={{ fontSize: "0.8rem", color: C.inkM, marginTop: 6 }}>{p.fuente}</div>
        </div>
      ))}
      <p style={{ fontSize: "0.8rem", color: C.inkM, lineHeight: 1.5 }}>Los estudios hablan de lo que pasa en promedio, y la mayoría se hizo fuera de México. Su relación puede ser distinta.</p>
    </Puesto>
  );
}
