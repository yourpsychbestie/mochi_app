// "¿Qué panda eres?": portada → 40 frases, una por pantalla → tu panda, tus rasgos y la comparación con tu pareja.
// Las respuestas se quedan en este teléfono; en la cuenta solo se guarda dónde quedó cada rasgo.
import React, { useEffect, useRef, useState } from "react";
import { C } from "./constants/colors";
import { capasRopa } from "./logic/jardin";
import { ESCALA_ME_DESCRIBE, MINI_IPIP } from "./content/tests";
import { PREGUNTAS_PANDAS, EJES, PANDAS, PANDAS16_CAT } from "./content/pandas16";
import { calcularEjes, conPrevias, primeraVacia, guardar, leer, resultado, comparar } from "./logic/pandas16";

const TITULO = { fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, color: C.dark, lineHeight: 1.15 };
const TARJETA = { background: "#fff", borderRadius: 22, padding: "16px 18px", marginBottom: 12, textAlign: "left" };
const TOTAL = PREGUNTAS_PANDAS.length;

const Btn = ({ claro, style, ...p }) => (
  <button {...p} style={{ width: "100%", fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: "1.1rem", borderRadius: 26, padding: "15px 24px", cursor: "pointer",
    border: "none", background: claro ? "#fff" : C.dark, color: claro ? C.dark : C.cream2, boxShadow: "0 3px 0 rgba(0,0,0,.18)", ...style }} />
);

function PandaVestido({ ropa, lado = "a", alto = 200 }) {
  const accesorios = Object.fromEntries(ropa.map((r) => [r, true]));
  const capa = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <div aria-hidden="true" style={{ position: "relative", width: alto * 0.647, height: alto, margin: "0 auto", flexShrink: 0 }}>
      <img src={`/jardin/panda-${lado}.webp`} alt="" draggable={false} style={capa} />
      {capasRopa(accesorios, lado).map((n) => <img key={n} src={`/jardin/ropa/${n}.webp`} alt="" draggable={false} style={capa} />)}
    </div>
  );
}

// Un rasgo con sus dos polos; un punto por persona
function Rasgo({ eje, puntos, mitad }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem", fontWeight: 800, color: C.ink, marginBottom: 8 }}>
        <span>{eje.bajo}</span><span>{eje.alto}</span>
      </div>
      <div style={{ position: "relative", height: 10, borderRadius: 6, background: `${eje.color}38`, margin: "0 11px" }}>
        <div style={{ position: "absolute", left: "50%", top: -3, width: 2, height: 16, marginLeft: -1, background: `${eje.color}88` }} />
        {puntos.map((p, i) => (
          <div key={p.nombre + i} role="img" aria-label={`${p.nombre}: ${p.valor} de 100 hacia ${eje.alto}`}
            style={{ position: "absolute", left: `${p.valor}%`, top: -6, width: 22, height: 22, marginLeft: -11, boxSizing: "border-box", borderRadius: "50%",
              background: i ? "#fff" : eje.color, border: `4px solid ${i ? eje.color : "#fff"}`, boxShadow: "0 1px 4px rgba(58,42,82,.35)", zIndex: i ? 1 : 2 }} />
        ))}
      </div>
      {mitad && <div style={{ fontSize: "0.8rem", color: C.inkM, marginTop: 10 }}>Quedaste casi a la mitad: tienes un poco de las dos.</div>}
    </div>
  );
}

const Punto = ({ lleno, children }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginRight: 14 }}>
    <span style={{ width: 13, height: 13, boxSizing: "border-box", borderRadius: "50%", background: lleno ? C.olive : "#fff", border: `3px solid ${C.olive}` }} />{children}
  </span>
);

const leerBorrador = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };

export default function Pandas16({ conoce, onSave, user, miNombre, nombrePareja, onCerrar }) {
  const rol = user?.isOwner !== false ? "owner" : "partner";
  const otro = rol === "owner" ? "partner" : "owner";
  const lado = rol === "owner" ? "a" : "b";
  const llave = `mochi_pandas16_${user?.uid || "invitado"}`;
  const fila = conoce?.[`${PANDAS16_CAT}-0`];

  const [recien, setRecien] = useState(null); // lo que acabo de terminar, mientras la cuenta se actualiza
  const mio = resultado(recien || leer(fila?.[rol]));
  const suyo = resultado(leer(fila?.[otro]));
  const previas = Object.fromEntries(MINI_IPIP.map((_, i) => [i, conoce?.[`quizMiniIPIP-${i}`]?.[rol]]));

  const [nuevas, setNuevas] = useState(() => leerBorrador(llave));
  const [deCero, setDeCero] = useState(false); // al repetir se contestan las 40
  const respuestas = conPrevias(deCero ? {} : previas, nuevas);
  const hechas = Object.keys(respuestas).length;
  const [vista, setVista] = useState(mio ? "resultado" : "portada");
  const [n, setN] = useState(0);
  const [historial, setHistorial] = useState([]);
  const [verTodos, setVerTodos] = useState(false);
  const tocado = useRef(false);

  useEffect(() => { window.scrollTo(0, 0); }, [vista]);
  // El resultado puede llegar de la cuenta después de abrir la pantalla
  useEffect(() => { if (mio && vista === "portada" && !deCero) setVista("resultado"); }, [!!mio]);
  useEffect(() => { tocado.current = false; }, [n, vista]);

  const terminar = (r) => {
    const ejes = calcularEjes(r);
    if (!ejes) return;
    setRecien(ejes);
    onSave(PANDAS16_CAT, 0, guardar(ejes), null, !fila?.[rol]);
    try { localStorage.removeItem(llave); } catch { /* sin almacenamiento */ }
    setVista("resultado");
  };
  const empezar = () => {
    const i = primeraVacia(respuestas);
    if (i === -1) return terminar(respuestas);
    setHistorial([]); setN(i); setVista("preguntas");
  };
  const contestar = (valor) => {
    if (tocado.current) return; // un doble toque no se salta una frase
    tocado.current = true;
    const mias = { ...nuevas, [n]: valor };
    setNuevas(mias);
    try { localStorage.setItem(llave, JSON.stringify(mias)); } catch { /* sin almacenamiento */ }
    const todas = conPrevias(deCero ? {} : previas, mias);
    const sigue = primeraVacia(todas);
    setTimeout(() => {
      if (sigue === -1) terminar(todas);
      else { setHistorial((h) => [...h, n]); setN(sigue); }
      tocado.current = false;
    }, 180);
  };
  const regresar = () => {
    if (!historial.length) return setVista("portada");
    const ultima = historial[historial.length - 1];
    setHistorial(historial.slice(0, -1));
    setN(ultima);
  };
  const repetir = () => {
    try { localStorage.removeItem(llave); } catch { /* sin almacenamiento */ }
    setNuevas({}); setDeCero(true); setHistorial([]); setN(0); setVista("preguntas");
  };

  const marco = (fondo, contenido, atras) => (
    <div style={{ minHeight: "100vh", boxSizing: "border-box", background: fondo, padding: "calc(var(--margen-arriba, 0px) + 14px) 16px 110px", transition: "background .3s", fontFamily: "'Nunito',sans-serif", color: C.ink }}>
      <button onClick={atras.accion} style={{ border: "none", background: "rgba(255,255,255,.85)", borderRadius: 14, padding: "11px 15px", fontSize: "0.85rem", fontWeight: 800, color: C.inkM, cursor: "pointer", fontFamily: "'Nunito',sans-serif" }}>← {atras.texto}</button>
      <div style={{ maxWidth: 440, margin: "0 auto", textAlign: "center" }}>{contenido}</div>
    </div>
  );
  const alCamino = { texto: "Camino", accion: onCerrar };

  if (vista === "portada") return marco("#e6dcf7", (
    <>
      <div style={{ display: "flex", justifyContent: "center", margin: "18px 0 14px" }}>
        {["0110", "1110", "0101"].map((k, i) => <div key={k} style={{ margin: "0 -10px", zIndex: i === 1 ? 2 : 1, alignSelf: "flex-end" }}><PandaVestido ropa={PANDAS[k].ropa} lado={i === 1 ? "a" : "b"} alto={i === 1 ? 210 : 172} /></div>)}
      </div>
      <h1 style={{ ...TITULO, fontSize: "2.1rem", margin: "0 0 8px" }}>¿Qué panda eres?</h1>
      <p style={{ fontSize: "1.02rem", lineHeight: 1.5, margin: "0 0 16px" }}>Hay 16. Lee cada frase y toca qué tanto se parece a ti. Piensa en cómo eres casi siempre, no en cómo te gustaría ser.</p>
      <div style={{ ...TARJETA, fontSize: "0.92rem", lineHeight: 1.5 }}>
        <strong>{hechas ? `Te faltan ${TOTAL - hechas} de ${TOTAL} frases.` : `Son ${TOTAL} frases, unos 5 minutos.`}</strong>{" "}
        {hechas > 0 && "Las demás ya las contestaste. "}Puedes salir y seguir después.
        <div style={{ marginTop: 8 }}>Tu pareja verá tu panda y tus rasgos, no lo que contestaste en cada frase.</div>
      </div>
      <Btn onClick={empezar}>{hechas ? "Seguir" : "Empezar"}</Btn>
    </>
  ), alCamino);

  if (vista === "preguntas") return marco(C.sandL, (
    <>
      <div style={{ margin: "18px 0 8px", fontSize: "0.9rem", fontWeight: 800, color: C.inkM }}>{Math.min(hechas + 1, TOTAL)} de {TOTAL}</div>
      <div style={{ height: 10, borderRadius: 6, background: C.sand, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${(hechas / TOTAL) * 100}%`, borderRadius: 6, background: C.olive, transition: "width .3s" }} />
      </div>
      <h2 aria-live="polite" style={{ ...TITULO, fontSize: "1.65rem", margin: "20px 0", minHeight: 116, display: "flex", alignItems: "center", justifyContent: "center" }}>{PREGUNTAS_PANDAS[n].text}</h2>
      {[...ESCALA_ME_DESCRIBE].reverse().map((op) => {
        const puesta = nuevas[n] === op.id;
        return (
          <button key={op.id} onClick={() => contestar(op.id)} aria-pressed={puesta}
            style={{ display: "block", width: "100%", minHeight: 54, marginBottom: 10, borderRadius: 20, border: `2.5px solid ${puesta ? C.olive : "transparent"}`, background: puesta ? "#e4d8fa" : "#fff", color: C.ink, fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: "1.08rem", cursor: "pointer" }}>{op.label}</button>
        );
      })}
    </>
  ), { texto: historial.length ? "Anterior" : "Salir", accion: regresar });

  if (!mio) return null;
  const { panda, ejes, mitad, vecino } = mio;
  const seccion = (titulo, texto) => <div style={TARJETA}><div style={{ ...TITULO, fontSize: "1.15rem", marginBottom: 4 }}>{titulo}</div><div style={{ fontSize: "0.98rem", lineHeight: 1.5 }}>{texto}</div></div>;
  const ideas = suyo ? comparar(ejes, suyo.ejes, miNombre, nombrePareja) : [];
  return marco(panda.fondo, (
    <>
      <div style={{ marginTop: 6 }}><PandaVestido ropa={panda.ropa} lado={lado} alto={250} /></div>
      <h1 style={{ ...TITULO, fontSize: "2.2rem", margin: "8px 0 2px" }}>{panda.nombre}</h1>
      <p style={{ fontSize: "1.08rem", fontWeight: 700, margin: "0 0 16px" }}>{panda.lema}</p>
      {vecino && <p style={{ fontSize: "0.92rem", lineHeight: 1.45, margin: "-8px 0 16px" }}>También tienes mucho de <strong>{vecino.nombre}</strong>.</p>}

      {seccion("Lo que aportas", panda.aporta)}
      {seccion("Lo que te puede costar", panda.cuida)}
      {seccion("Prueba esto", panda.prueba)}

      <div style={TARJETA}>
        <div style={{ ...TITULO, fontSize: "1.15rem", marginBottom: 12 }}>{suyo ? "Sus rasgos" : "Tus rasgos"}</div>
        {suyo && <div style={{ fontSize: "0.86rem", fontWeight: 800, marginBottom: 14 }}><Punto lleno>{miNombre}</Punto><Punto>{nombrePareja}</Punto></div>}
        {EJES.map((e) => <Rasgo key={e.id} eje={e} mitad={mitad.includes(e.id)} puntos={[{ nombre: miNombre, valor: ejes[e.id] }, ...(suyo ? [{ nombre: nombrePareja, valor: suyo.ejes[e.id] }] : [])]} />)}
      </div>

      {suyo ? (
        <div style={TARJETA}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <PandaVestido ropa={suyo.panda.ropa} lado={otro === "owner" ? "a" : "b"} alto={120} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "0.88rem", fontWeight: 800, color: C.inkM }}>{nombrePareja}</div>
              <div style={{ ...TITULO, fontSize: "1.35rem" }}>{suyo.panda.nombre}</div>
              <div style={{ fontSize: "0.92rem", lineHeight: 1.45 }}>{suyo.panda.lema}</div>
            </div>
          </div>
          <div style={{ ...TITULO, fontSize: "1.15rem", marginBottom: 6 }}>Para platicar</div>
          {ideas.map((x) => {
            const e = EJES.find((y) => y.id === x.id);
            return (
              <div key={x.id} style={{ borderLeft: `5px solid ${e.color}`, paddingLeft: 12, margin: "12px 0", fontSize: "0.95rem", lineHeight: 1.5 }}>
                <strong>{x.distintos ? "Aquí son distintos" : "Aquí se parecen"}.</strong> {x.texto}
              </div>
            );
          })}
          <div style={{ fontSize: "0.88rem", color: C.inkM, lineHeight: 1.5 }}>Ninguna combinación es mejor que otra. Esto no mide si son compatibles.</div>
        </div>
      ) : seccion(`Falta ${nombrePareja}`, "Cuando termine su test, aquí verán en qué se parecen, en qué no y qué hacer con eso.")}

      <Btn claro onClick={() => setVerTodos(!verTodos)} style={{ marginBottom: 14 }}>{verTodos ? "Ocultar los 16 pandas" : "Ver los 16 pandas"}</Btn>
      {verTodos && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
          {Object.entries(PANDAS).map(([k, p]) => (
            <div key={k} style={{ background: p.fondo, borderRadius: 20, padding: "12px 8px", border: `3px solid ${k === mio.clave ? C.olive : "#fff"}` }}>
              <PandaVestido ropa={p.ropa} lado={k === suyo?.clave && k !== mio.clave ? (lado === "a" ? "b" : "a") : lado} alto={118} />
              <div style={{ ...TITULO, fontSize: "1rem", marginTop: 4 }}>{p.nombre}</div>
              <div style={{ fontSize: "0.8rem", lineHeight: 1.35 }}>{p.lema}</div>
            </div>
          ))}
        </div>
      )}
      <button onClick={repetir} style={{ border: "none", background: "transparent", color: C.inkM, fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: "0.92rem", padding: 12, cursor: "pointer", textDecoration: "underline" }}>Repetir el test</button>
      <p style={{ fontSize: "0.8rem", color: C.inkM, lineHeight: 1.5, margin: "6px 0 0" }}>
        Las frases vienen del International Personality Item Pool (Goldberg, 1992), de dominio público. Los 16 pandas son de Mochi, para conocerse y platicar. Nadie cabe completo en un panda, y esto no es un diagnóstico.
      </p>
    </>
  ), alCamino);
}
