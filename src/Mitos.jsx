// "¿Mito o realidad?": portada → 12 frases, cada una con lo que encontró un estudio → dónde pensaron distinto y qué platicar.
// Textos aprobados el 25 dic 2026
import React, { useEffect, useState } from "react";
import { C } from "./constants/colors";
import { MITOS, MITOS_CAT } from "./content/mitos";
import { aciertos, correcta, distintas, guardar, leer, siguiente } from "./logic/mitos";
import { TITULO, TARJETA, Btn, PandaVestido, Seccion, Marco } from "./components/PandasPiezas";

const leerBorrador = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const NOMBRE = { M: "Mito", R: "Realidad" };
const FONDO = "#e3ecfb";

export default function Mitos({ conoce, onSave, user, nombrePareja, onCerrar }) {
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

  useEffect(() => { window.scrollTo(0, 0); }, [vista, n]);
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

  if (vista === "portada") return (
    <Marco fondo={FONDO} atras="Camino" onAtras={onCerrar}>
      <div style={{ display: "flex", justifyContent: "center", margin: "26px 0 16px" }}>
        <PandaVestido ropa={["lentes"]} lado="a" alto={200} />
        <PandaVestido ropa={["boina"]} lado="b" alto={200} />
      </div>
      <h1 style={{ ...TITULO, fontSize: "2.1rem", margin: "0 0 8px" }}>¿Mito o realidad?</h1>
      <p style={{ fontSize: "1.02rem", lineHeight: 1.5, margin: "0 0 16px" }}>Cosas que todo mundo dice del amor. Tú decides si son ciertas y luego ves qué encontraron los estudios.</p>
      <div style={{ ...TARJETA, fontSize: "0.92rem", lineHeight: 1.5 }}>
        <strong>{hechas ? `Te faltan ${MITOS.length - hechas} de ${MITOS.length} frases.` : `Son ${MITOS.length} frases, unos 4 minutos.`}</strong>
        <div style={{ marginTop: 8 }}>Cuando terminen, los dos verán en cuáles pensaron distinto.</div>
      </div>
      <Btn onClick={avanzar}>{hechas ? "Seguir" : "Empezar"}</Btn>
    </Marco>
  );

  if (vista === "frase") {
    const p = MITOS[n];
    const elegida = respuestas[n];
    const buena = correcta(p);
    return (
      <Marco fondo={FONDO} atras="Salir" onAtras={() => setVista("portada")}>
        <div style={{ margin: "18px 0 8px", fontSize: "0.9rem", fontWeight: 800, color: C.inkM }}>{n + 1} de {MITOS.length}</div>
        <div style={{ height: 10, borderRadius: 6, background: "#fff", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${(hechas / MITOS.length) * 100}%`, borderRadius: 6, background: C.olive, transition: "width .3s" }} />
        </div>
        <h2 style={{ ...TITULO, fontSize: elegida ? "1.3rem" : "1.65rem", margin: "20px 0", minHeight: elegida ? 0 : 150, display: "flex", alignItems: "center", justifyContent: "center" }}>{p.frase}</h2>
        {!elegida ? (
          <div style={{ display: "flex", gap: 12 }}>
            {["M", "R"].map((v) => (
              <button key={v} onClick={() => contestar(v)} style={{ flex: 1, minHeight: 92, borderRadius: 24, border: "none", background: v === "M" ? "#f7cfdd" : "#cdebd6", color: C.dark, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: "1.3rem", cursor: "pointer", boxShadow: "0 3px 0 rgba(0,0,0,.14)" }}>{NOMBRE[v]}</button>
            ))}
          </div>
        ) : (
          <div role="status">
            <div style={{ ...TARJETA, background: p.mito ? "#f7cfdd" : "#cdebd6", textAlign: "center" }}>
              <div style={{ fontSize: "0.9rem", fontWeight: 800 }}>{elegida === buena ? "Le atinaste" : `Pensaste que era ${NOMBRE[elegida].toLowerCase()}`}</div>
              <div style={{ ...TITULO, fontSize: "1.7rem" }}>Es {NOMBRE[buena].toLowerCase()}</div>
            </div>
            <Seccion titulo="Qué encontraron">
              {p.dice}
              <div style={{ fontSize: "0.8rem", color: C.inkM, marginTop: 8 }}>{p.fuente}</div>
            </Seccion>
            <Seccion titulo="Prueben esto">{p.prueba}</Seccion>
            <Btn onClick={avanzar}>{siguiente(respuestas) === -1 ? "Ver cómo me fue" : "Siguiente"}</Btn>
          </div>
        )}
      </Marco>
    );
  }

  if (!mio) return null;
  const dif = suyo ? distintas(mio, suyo) : [];
  const platicar = dif.length ? dif.slice(0, 3) : MITOS.filter((p) => p.id === "adivinar");
  return (
    <Marco fondo={FONDO} atras="Camino" onAtras={onCerrar}>
      <div style={{ margin: "20px 0 10px" }}><PandaVestido ropa={["lentes"]} lado={lado} alto={170} /></div>
      <h1 style={{ ...TITULO, fontSize: "1.9rem", margin: "0 0 6px" }}>Le atinaste a {aciertos(mio)} de {MITOS.length}</h1>
      <p style={{ fontSize: "0.98rem", lineHeight: 1.5, margin: "0 0 16px" }}>Muchas de estas ideas las aprendimos en canciones, novelas y pláticas de familia. Saberlo no te hace mejor pareja, pero sí da de qué platicar.</p>

      {!suyo ? (
        <Seccion titulo={`Falta ${nombrePareja}`}>Cuando termine, aquí verán en qué pensaron distinto y qué preguntarse.</Seccion>
      ) : (
        <div style={{ ...TARJETA, border: `3px solid ${C.oliveL}` }}>
          <div style={{ ...TITULO, fontSize: "1.35rem", marginBottom: 6 }}>{dif.length ? "Para platicar" : "Pensaron igual en todas"}</div>
          <div style={{ fontSize: "0.95rem", lineHeight: 1.5, marginBottom: 12 }}>{dif.length ? `Pensaron distinto en ${dif.length} de ${MITOS.length}. Aquí no gana nadie: pregunten de dónde viene cada idea.` : "Les dejamos una pregunta para seguir la plática."}</div>
          {platicar.map((p) => (
            <div key={p.id} style={{ borderLeft: `5px solid ${C.oliveL}`, paddingLeft: 12, marginBottom: 16 }}>
              <div style={{ fontWeight: 800, lineHeight: 1.4 }}>{p.frase}</div>
              {p.yo && <div style={{ fontSize: "0.88rem", color: C.inkM, margin: "4px 0" }}>Tú: {NOMBRE[p.yo].toLowerCase()} · {nombrePareja}: {NOMBRE[p.pareja].toLowerCase()}</div>}
              <div style={{ fontSize: "0.95rem", lineHeight: 1.45 }}>{p.platica}</div>
            </div>
          ))}
        </div>
      )}

      <Btn claro onClick={() => setVerTodas(!verTodas)} aria-expanded={verTodas} style={{ marginBottom: 12 }}>{verTodas ? "Cerrar las respuestas" : "Ver las 12 respuestas"}</Btn>
      {verTodas && MITOS.map((p) => (
        <div key={p.id} style={TARJETA}>
          <div style={{ fontSize: "0.84rem", fontWeight: 800, color: p.mito ? "#a83d66" : "#33704a" }}>{NOMBRE[correcta(p)]}</div>
          <div style={{ ...TITULO, fontSize: "1.1rem", margin: "2px 0 6px" }}>{p.frase}</div>
          <div style={{ fontSize: "0.93rem", lineHeight: 1.5 }}>{p.dice}</div>
          <div style={{ fontSize: "0.8rem", color: C.inkM, marginTop: 6 }}>{p.fuente}</div>
        </div>
      ))}
      <p style={{ fontSize: "0.8rem", color: C.inkM, lineHeight: 1.5 }}>Los estudios hablan de lo que pasa en promedio, y la mayoría se hizo fuera de México. Su relación puede ser distinta.</p>
    </Marco>
  );
}
