// "¿Qué panda eres?" (y desde aquí, "¿Qué tanto me conoces?"): portada → 40 frases, una por pantalla → tu panda, tus rasgos y la comparación con tu pareja.
// Las respuestas se quedan en este teléfono; en la cuenta solo se guarda dónde quedó cada rasgo.
import React, { useEffect, useRef, useState } from "react";
import { C } from "./constants/colors";
import { TITULO, TARJETA, Btn, PandaVestido, Rasgo, Punto, Seccion, Marco, Frase } from "./components/PandasPiezas";
import PandasAdivina, { ResultadoAdivina } from "./PandasAdivina";
import { ESCALA_ME_DESCRIBE, MINI_IPIP } from "./content/tests";
import { PREGUNTAS_PANDAS, EJES, PANDAS, PANDAS16_CAT, ADIVINA_CAT } from "./content/pandas16";
import { calcularEjes, conPrevias, primeraVacia, guardar, leer, resultado, comparar } from "./logic/pandas16";

const TOTAL = PREGUNTAS_PANDAS.length;

const leerBorrador = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };

export default function Pandas16({ conoce, onSave, user, miNombre, nombrePareja, onCerrar }) {
  const rol = user?.isOwner !== false ? "owner" : "partner";
  const otro = rol === "owner" ? "partner" : "owner";
  const lado = rol === "owner" ? "a" : "b";
  const llave = `mochi_pandas16_${user?.uid || "invitado"}`;
  const destapar = () => {
    setSinAdivinar(true);
    try { localStorage.setItem(`${llave}_visto`, "1"); } catch { /* sin almacenamiento */ }
  };
  const fila = conoce?.[`${PANDAS16_CAT}-0`];

  const [recien, setRecien] = useState(null); // lo que acabo de terminar, mientras la cuenta se actualiza
  const mio = resultado(recien || leer(fila?.[rol]));
  // "¿Qué tanto me conoces?": antes de destapar el panda de mi pareja puedo adivinarlo
  const filaAdivina = conoce?.[`${ADIVINA_CAT}-0`];
  const [apuesta, setApuesta] = useState(null); // lo que acabo de adivinar, mientras la cuenta se actualiza
  const miApuesta = resultado(apuesta || leer(filaAdivina?.[rol]));
  const comoMeVe = resultado(leer(filaAdivina?.[otro]));
  const [sinAdivinar, setSinAdivinar] = useState(() => { try { return localStorage.getItem(`${llave}_visto`) === "1"; } catch { return false; } });
  const real = resultado(leer(fila?.[otro]));
  const suyo = miApuesta || sinAdivinar ? real : null; // solo se enseña ya destapado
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

  const marco = (fondo, contenido, atras) => <Marco fondo={fondo} atras={atras.texto} onAtras={atras.accion}>{contenido}</Marco>;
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

  if (vista === "preguntas") return marco(C.sandL,
    <Frase texto={PREGUNTAS_PANDAS[n].text} hechas={hechas} total={TOTAL} escala={ESCALA_ME_DESCRIBE} elegida={nuevas[n]} onElegir={contestar} />,
    { texto: historial.length ? "Anterior" : "Salir", accion: regresar });

  if (vista === "adivinar") return (
    <PandasAdivina nombre={nombrePareja} llave={`${llave}_adivina`} onCerrar={() => setVista("resultado")} onTerminar={(ejes) => {
      setApuesta(ejes);
      onSave(ADIVINA_CAT, 0, guardar(ejes), null, !filaAdivina?.[rol]);
      setVista("resultado");
    }} />
  );

  if (!mio) return null;
  const { panda, ejes, mitad, vecino } = mio;
  const ideas = suyo ? comparar(ejes, suyo.ejes, miNombre, nombrePareja) : [];
  return marco(panda.fondo, (
    <>
      <div style={{ marginTop: 6 }}><PandaVestido ropa={panda.ropa} lado={lado} alto={250} /></div>
      <h1 style={{ ...TITULO, fontSize: "2.2rem", margin: "8px 0 2px" }}>{panda.nombre}</h1>
      <p style={{ fontSize: "1.08rem", fontWeight: 700, margin: "0 0 16px" }}>{panda.lema}</p>
      {vecino && <p style={{ fontSize: "0.92rem", lineHeight: 1.45, margin: "-8px 0 16px" }}>También tienes mucho de <strong>{vecino.nombre}</strong>.</p>}

      <Seccion titulo="Lo que aportas">{panda.aporta}</Seccion>
      <Seccion titulo="Lo que te puede costar">{panda.cuida}</Seccion>
      <Seccion titulo="Prueba esto">{panda.prueba}</Seccion>

      {!miApuesta && !suyo && (
        <div style={{ ...TARJETA, textAlign: "center", border: `3px solid ${C.oliveL}` }}>
          <div style={{ ...TITULO, fontSize: "1.45rem", marginBottom: 6 }}>¿Qué tanto conoces a {nombrePareja}?</div>
          <div style={{ fontSize: "0.98rem", lineHeight: 1.5, marginBottom: 14 }}>
            {real ? `${nombrePareja} ya tiene su panda. Antes de verlo, adivina cuál le salió.` : `${nombrePareja} todavía no termina su test. Mientras, adivina qué panda le va a salir.`}
          </div>
          <Btn onClick={() => setVista("adivinar")}>Adivinar</Btn>
          {real && <button onClick={destapar} style={{ border: "none", background: "transparent", color: C.inkM, fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: "0.92rem", padding: "14px 12px 4px", cursor: "pointer", textDecoration: "underline" }}>Mejor ver su panda</button>}
        </div>
      )}
      {miApuesta && real && <ResultadoAdivina nombre={nombrePareja} apuesta={miApuesta} real={real} lado={otro === "owner" ? "a" : "b"} />}

      <div style={TARJETA}>
        <div style={{ ...TITULO, fontSize: "1.15rem", marginBottom: 12 }}>{suyo ? "Sus rasgos" : "Tus rasgos"}</div>
        {suyo && <div style={{ fontSize: "0.86rem", fontWeight: 800, marginBottom: 14 }}><Punto lleno>{miNombre}</Punto><Punto>{nombrePareja}</Punto></div>}
        {EJES.map((e) => <Rasgo key={e.id} eje={e} nota={mitad.includes(e.id) && "Quedaste casi a la mitad: tienes un poco de las dos."} puntos={[{ nombre: miNombre, valor: ejes[e.id] }, ...(suyo ? [{ nombre: nombrePareja, valor: suyo.ejes[e.id] }] : [])]} />)}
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
      ) : miApuesta && (
        <Seccion titulo="Tu apuesta está guardada">Crees que {nombrePareja} es <strong>{miApuesta.panda.nombre}</strong>. Cuando termine su test, aquí se destapa.</Seccion>
      )}

      {comoMeVe && (
        <div style={TARJETA}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <PandaVestido ropa={comoMeVe.panda.ropa} lado={lado} alto={120} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "0.88rem", fontWeight: 800, color: C.inkM }}>Así te ve {nombrePareja}</div>
              <div style={{ ...TITULO, fontSize: "1.35rem" }}>{comoMeVe.panda.nombre}</div>
              <div style={{ fontSize: "0.92rem", lineHeight: 1.45 }}>{comoMeVe.panda.lema}</div>
            </div>
          </div>
          <div style={{ fontSize: "0.95rem", lineHeight: 1.5 }}>
            {comoMeVe.clave === mio.clave ? "Es el mismo panda que te salió a ti." : "No es el mismo que te salió, y está bien. A veces mostramos en casa algo distinto de lo que sentimos por dentro."}
            <div style={{ marginTop: 8, fontWeight: 800 }}>Pregúntale: “¿qué hago yo que te hizo pensar en ese panda?”.</div>
          </div>
        </div>
      )}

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
