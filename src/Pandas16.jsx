// "¿Qué panda eres?" (y desde aquí, "¿Qué tanto me conoces?"): portada → 40 frases, una por pantalla → tu panda, tus rasgos y la comparación con tu pareja.
// Las respuestas se quedan en este teléfono; en la cuenta solo se guarda dónde quedó cada rasgo.
import React, { useEffect, useRef, useState } from "react";
import { C } from "./constants/colors";
import { TITULO, TARJETA, LINEA, VERDE, AMARILLO, DURAZNO, LILA, Btn, Enlace, PandaVestido, Rasgo, Punto, Seccion } from "./components/PandasPiezas";
import { PUESTOS, Puesto, Portada, PreguntaFeria, Confeti } from "./components/FeriaPiezas";
import PandasAdivina, { TelonAdivina } from "./PandasAdivina";
import { ESCALA_ME_DESCRIBE, MINI_IPIP } from "./content/tests";
import { PREGUNTAS_PANDAS, EJES, PANDAS, PANDAS16_CAT, ADIVINA_CAT } from "./content/pandas16";
import { calcularEjes, conPrevias, primeraVacia, guardar, leer, resultado, comparar } from "./logic/pandas16";

const TOTAL = PREGUNTAS_PANDAS.length;

const leerBorrador = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };

export default function Pandas16({ conoce, onSave, user, miNombre, nombrePareja, onCerrar, desde = "Camino", conoces = false }) {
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
  // `conoces`: se entró por el puesto "¿Qué tanto me conoces?" de la feria, así que al salir se vuelve ahí
  const inicial = conoces && mio && !sinAdivinar ? (!miApuesta ? "adivinar" : real ? "telon" : "espera") : null;
  const [vista, setVista] = useState(inicial || (mio ? "resultado" : "portada"));
  const salirDe = (v) => () => (inicial === v ? onCerrar() : setVista("resultado"));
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

  const volverA = `Volver ${desde === "Camino" ? "al Camino" : "a la feria"}`;

  if (vista === "portada") return (
    <Puesto tono={PUESTOS.pandas} rotulo="Feria" volverA={volverA} onVolver={onCerrar} escena={
      <>
        <Confeti />
        <div className="fer-pandas fer-escena" style={{ paddingTop: 44 }}>
          <PandaVestido ropa={PANDAS["0110"].ropa} lado="b" alto={178} style={{ margin: "0 -8px" }} />
          <div style={{ position: "relative", zIndex: 1, margin: "0 -6px" }}>
            <PandaVestido ropa={PANDAS["0101"].ropa} lado="b" alto={196} style={{ marginBottom: -7, position: "relative", zIndex: 1 }} />
            <div style={{ height: 28, background: "#f0b87c", border: `2.8px solid ${LINEA}`, borderBottom: 0, borderRadius: "8px 8px 0 0" }} />
          </div>
          <PandaVestido ropa={PANDAS["1110"].ropa} lado="a" alto={178} style={{ margin: "0 -8px" }} />
        </div>
      </>
    }>
      <Portada titulo="¿Qué panda eres?" intro="Hay 16. Lee cada frase y toca qué tanto se parece a ti. Piensa en cómo eres casi siempre, no en cómo te gustaría ser."
        dura={hechas ? `Te faltan ${TOTAL - hechas} de ${TOTAL} frases` : `${TOTAL} frases, unos 5 minutos`}
        aviso={`${hechas ? "Las demás ya las contestaste. " : ""}Puedes salir y seguir después. Tu pareja verá tu panda y tus rasgos, no lo que contestaste en cada frase.`}
        boton={hechas ? "Seguir" : "Empezar"} onEmpezar={empezar} />
    </Puesto>
  );

  if (vista === "preguntas") return (
    <PreguntaFeria tono={PUESTOS.pandas} volverA={historial.length ? "Frase anterior" : "Salir"} onVolver={regresar}
      texto={PREGUNTAS_PANDAS[n].text} hechas={hechas} total={TOTAL} escala={ESCALA_ME_DESCRIBE} elegida={nuevas[n]} onElegir={contestar}
      fila={["1110", "1101", "0101"].map((k, i) => <PandaVestido key={k} ropa={PANDAS[k].ropa} lado={i === 1 ? "b" : "a"} alto={106} style={{ margin: 0 }} />)} />
  );

  if (vista === "adivinar") return (
    <PandasAdivina nombre={nombrePareja} llave={`${llave}_adivina`} onCerrar={salirDe("adivinar")} onTerminar={(ejes) => {
      setApuesta(ejes);
      onSave(ADIVINA_CAT, 0, guardar(ejes), null, !filaAdivina?.[rol]);
      setVista(real ? "telon" : conoces ? "espera" : "resultado");
    }} />
  );

  if (!mio) return null;
  if (vista === "telon" && miApuesta && real) return (
    <TelonAdivina nombre={nombrePareja} apuesta={miApuesta} real={real} lado={otro === "owner" ? "a" : "b"} onCerrar={salirDe("telon")} volverA={inicial === "telon" ? volverA : "Volver a mi panda"} />
  );
  // Ya adiviné, pero mi pareja aún no hace su test
  if (vista === "espera" && miApuesta) return (
    <Puesto tono={PUESTOS.conoces} rotulo="Feria" volverA={volverA} onVolver={onCerrar} escena={
      <div className="fer-pandas fer-escena" style={{ paddingTop: 44 }}><PandaVestido ropa={miApuesta.panda.ropa} lado={otro === "owner" ? "a" : "b"} alto={218} /></div>
    }>
      <h1 style={{ ...TITULO, fontSize: "1.7rem", lineHeight: 1.1, textAlign: "center", margin: "0 0 14px" }}>Tu apuesta está guardada</h1>
      <div style={{ ...TARJETA, background: LILA, textAlign: "center", fontSize: "1rem", lineHeight: 1.5 }}>Crees que {nombrePareja} es <strong>{miApuesta.panda.nombre}</strong>. Cuando termine su test, aquí se destapa.</div>
      <Btn onClick={onCerrar}>Listo</Btn>
    </Puesto>
  );
  const { panda, ejes, mitad, vecino } = mio;
  const ideas = suyo ? comparar(ejes, suyo.ejes, miNombre, nombrePareja) : [];
  return (
    <Puesto tono={{ ...PUESTOS.pandas, pared: panda.fondo, claro: "#ffffff99" }} rotulo="Tu panda" volverA={volverA} onVolver={onCerrar}>
      <div style={{ position: "relative", isolation: "isolate", margin: "0 -20px", padding: "18px 20px 0" }}>
        <Confeti />
        <div className="fer-brinca"><PandaVestido ropa={panda.ropa} lado={lado} alto={236} /></div>
      </div>
      <div style={{ ...TARJETA, position: "relative", textAlign: "center", borderRadius: 20, margin: "-6px 14px 14px" }}>
        <h1 style={{ ...TITULO, fontSize: "1.95rem", margin: 0 }}>{panda.nombre}</h1>
        <p style={{ fontSize: "1rem", fontWeight: 700, lineHeight: 1.35, margin: "2px 0 0" }}>{panda.lema}</p>
        {vecino && <p style={{ fontSize: "0.9rem", fontWeight: 700, color: C.inkM, lineHeight: 1.4, margin: "6px 0 0" }}>También tienes mucho de {vecino.nombre}.</p>}
      </div>

      <Seccion titulo="Lo que aportas" color={VERDE}>{panda.aporta}</Seccion>
      <Seccion titulo="Lo que te puede costar" color={DURAZNO}>{panda.cuida}</Seccion>
      <Seccion titulo="Prueba esto" color={AMARILLO}>{panda.prueba}</Seccion>

      {!miApuesta && !suyo && (
        <div style={{ ...TARJETA, textAlign: "center", background: LILA }}>
          <div style={{ ...TITULO, fontSize: "1.45rem", marginBottom: 6 }}>¿Qué tanto conoces a {nombrePareja}?</div>
          <div style={{ fontSize: "0.98rem", lineHeight: 1.5, marginBottom: 14 }}>
            {real ? `${nombrePareja} ya tiene su panda. Antes de verlo, adivina cuál le salió.` : `${nombrePareja} todavía no termina su test. Mientras, adivina qué panda le va a salir.`}
          </div>
          <Btn onClick={() => setVista("adivinar")}>Adivinar</Btn>
          {real && <Enlace onClick={destapar} style={{ marginTop: 8 }}>Mejor ver su panda</Enlace>}
        </div>
      )}
      {miApuesta && real && (
        <div style={{ ...TARJETA, textAlign: "center", background: LILA }}>
          <div style={{ ...TITULO, fontSize: "1.45rem", marginBottom: 6 }}>¿Qué tanto conoces a {nombrePareja}?</div>
          <div style={{ fontSize: "0.98rem", lineHeight: 1.5, marginBottom: 14 }}>Imaginaste {miApuesta.panda.nombre} y le salió {real.panda.nombre}.</div>
          <Btn onClick={() => setVista("telon")}>Ver qué tan cerca quedaste</Btn>
        </div>
      )}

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
        <Seccion titulo="Tu apuesta está guardada" color={LILA}>Crees que {nombrePareja} es <strong>{miApuesta.panda.nombre}</strong>. Cuando termine su test, aquí se destapa.</Seccion>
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
            <div key={k} style={{ background: p.fondo, borderRadius: 20, padding: "12px 8px", border: k === mio.clave ? "4px solid #d94f7e" : `2.4px solid ${LINEA}` }}>
              <PandaVestido ropa={p.ropa} lado={k === suyo?.clave && k !== mio.clave ? (lado === "a" ? "b" : "a") : lado} alto={118} />
              <div style={{ ...TITULO, fontSize: "1rem", marginTop: 4 }}>{p.nombre}</div>
              <div style={{ fontSize: "0.8rem", lineHeight: 1.35 }}>{p.lema}</div>
            </div>
          ))}
        </div>
      )}
      <Enlace onClick={repetir}>Repetir el test</Enlace>
      <p style={{ fontSize: "0.8rem", color: C.inkM, lineHeight: 1.5, margin: "6px 0 0" }}>
        Las frases vienen del International Personality Item Pool (Goldberg, 1992), de dominio público. Los 16 pandas son de Mochi, para conocerse y platicar. Nadie cabe completo en un panda, y esto no es un diagnóstico.
      </p>
    </Puesto>
  );
}
