// "¿Qué tanto me conoces?": 16 frases sobre mi pareja y qué tan cerca quedé de cómo se describió.
// Sin puntaje ni calificación: acertar no dice qué tan bien está una relación.
import React, { useEffect, useRef, useState } from "react";
import { C } from "./constants/colors";
import { FRASES_ADIVINA, ESCALA_ADIVINA, EJES } from "./content/pandas16";
import { calcularAdivinanza, compararAdivinanza, primeraVacia } from "./logic/pandas16";
import { TITULO, LINEA, CREMA, AMARILLO, Btn, PandaVestido, Rasgo, Punto, Seccion } from "./components/PandasPiezas";
import { PUESTOS, Puesto, Portada, PreguntaFeria, Confeti, Telon } from "./components/FeriaPiezas";

const leerBorrador = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };

export default function PandasAdivina({ nombre, llave, onTerminar, onCerrar }) {
  const [respuestas, setRespuestas] = useState(() => leerBorrador(llave));
  const [n, setN] = useState(-1); // -1 = portada
  const [historial, setHistorial] = useState([]);
  const ocupado = useRef(false);
  const hechas = FRASES_ADIVINA.filter((_, i) => respuestas[i]).length;

  useEffect(() => { window.scrollTo(0, 0); }, [n === -1]);

  const seguir = (r, desde) => {
    const i = primeraVacia(r, FRASES_ADIVINA);
    if (i === -1) {
      try { localStorage.removeItem(llave); } catch { /* sin almacenamiento */ }
      return onTerminar(calcularAdivinanza(r));
    }
    if (desde != null) setHistorial((h) => [...h, desde]);
    setN(i);
  };
  const contestar = (valor) => {
    if (ocupado.current) return; // un doble toque no se salta una frase
    ocupado.current = true;
    const r = { ...respuestas, [n]: valor };
    setRespuestas(r);
    try { localStorage.setItem(llave, JSON.stringify(r)); } catch { /* sin almacenamiento */ }
    setTimeout(() => { ocupado.current = false; seguir(r, n); }, 180);
  };
  const regresar = () => {
    if (!historial.length) return setN(-1);
    setN(historial[historial.length - 1]);
    setHistorial(historial.slice(0, -1));
  };

  if (n === -1) return (
    <Puesto tono={PUESTOS.conoces} rotulo="Feria" volverA="Volver" onVolver={onCerrar} rayos={false} escena={
      <div className="fer-escena" style={{ position: "relative", height: 282 }}>
        <div style={{ position: "absolute", right: 0, top: -30, bottom: 0, width: "54%" }}>
          <div className="fer-telon" style={{ left: 0, width: "51%" }} /><div className="fer-telon" style={{ right: 0, width: "50%" }} />
          <Interrogacion tam={88} estilo={{ top: "44%", left: "50%", transform: "translate(-50%,-50%)" }} />
        </div>
        <div style={{ position: "absolute", left: "2%", bottom: -4, zIndex: 3 }}><PandaVestido ropa={["lentes"]} lado="a" alto={218} style={{ margin: 0 }} /></div>
        <div style={{ position: "absolute", left: "16%", top: 8, zIndex: 4, padding: "8px 14px", background: CREMA, border: `2.8px solid ${LINEA}`, borderRadius: 20, ...TITULO, fontSize: "1.1rem" }}>
          ¿Será…?
          <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true" style={{ position: "absolute", left: 20, bottom: -16 }}><path d="M3 0L4 15L22 0" fill={CREMA} stroke={LINEA} strokeWidth="2.8" strokeLinejoin="round" /><path d="M3 0H22" stroke={CREMA} strokeWidth="4" /></svg>
        </div>
      </div>
    }>
      <Portada titulo={`¿Qué tanto conoces a ${nombre}?`} intro={`Lee cada frase y toca qué tanto se parece a ${nombre}. Contesta como crees que es, no como te gustaría que fuera.`}
        dura={hechas ? `Te faltan ${FRASES_ADIVINA.length - hechas} de ${FRASES_ADIVINA.length} frases` : `${FRASES_ADIVINA.length} frases, unos 2 minutos`}
        aviso={`${nombre} verá el panda que imaginaste, no lo que contestaste en cada frase.`}
        boton={hechas ? "Seguir" : "Empezar"} onEmpezar={() => seguir(respuestas)} />
    </Puesto>
  );

  return (
    <PreguntaFeria tono={PUESTOS.conoces} volverA={historial.length ? "Frase anterior" : "Salir"} onVolver={regresar}
      encima={`¿Qué tanto se parece a ${nombre}?`} texto={FRASES_ADIVINA[n].text} hechas={hechas} total={FRASES_ADIVINA.length} escala={ESCALA_ADIVINA} elegida={respuestas[n]} onElegir={contestar}
      fila={<>
        <PandaVestido ropa={["lentes"]} lado="a" alto={106} style={{ margin: 0 }} />
        <span style={{ alignSelf: "center", fontWeight: 800, fontSize: "0.95rem" }}>¿Quién saldrá?</span>
        <div style={{ position: "relative", width: 116, height: 104 }}>
          <div className="fer-telon" style={{ left: 0, width: "51%" }} /><div className="fer-telon" style={{ right: 0 }} />
          <Interrogacion tam={42} estilo={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
        </div>
      </>} />
  );
}

const Interrogacion = ({ tam, estilo }) => (
  <div aria-hidden="true" style={{ position: "absolute", zIndex: 3, width: tam, height: tam, boxSizing: "border-box", borderRadius: "50%", background: CREMA, border: `3px solid ${LINEA}`, display: "grid", placeItems: "center", ...TITULO, color: "#8a68e0", fontSize: tam * 0.68, lineHeight: 1, ...estilo }}><span style={{ transform: "translateY(6%)" }}>?</span></div>
);

// Aprobado el 25 dic 2026
const NOTAS = {
  cerca: () => "Muy cerca de como se ve.",
  casi: () => "Por ahí andabas.",
  sorpresa: () => "Aquí hay algo que descubrir.",
};

// Se abre el telón: el panda que imaginé junto al que le salió
export function TelonAdivina({ nombre, apuesta, real, lado, onCerrar, volverA }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const rasgos = compararAdivinanza(apuesta.ejes, real.ejes);
  const eje = (r) => EJES.find((e) => e.id === r.id);
  const sorpresas = rasgos.filter((r) => r.nivel === "sorpresa");
  const panda = (etiqueta, p) => (
    <div style={{ flex: 1, minWidth: 0 }}>
      <PandaVestido ropa={p.ropa} lado={lado} alto={172} />
      <div style={{ position: "relative", background: "#fff", border: `2.8px solid ${LINEA}`, borderRadius: 14, padding: "4px 4px 6px", marginTop: -5 }}>
        <div style={{ fontSize: "0.86rem", fontWeight: 800, color: C.inkM }}>{etiqueta}</div>
        <div style={{ ...TITULO, fontSize: "1.12rem", lineHeight: 1.1 }}>{p.nombre}</div>
      </div>
    </div>
  );
  return (
    <Puesto tono={PUESTOS.conoces} rotulo="Se abrió el telón" volverA={volverA} onVolver={onCerrar} mesa={false} escena={
      <>
        <Confeti />
        <div style={{ position: "absolute", inset: "0 0 10px" }}><Telon /></div>
        <div style={{ display: "flex", gap: 12, padding: "18px 26px 16px" }}>{panda("Imaginaste", apuesta.panda)}{panda("Le salió", real.panda)}</div>
      </>
    }>
      <h1 style={{ ...TITULO, fontSize: "1.5rem", margin: "0 0 8px" }}>{apuesta.clave === real.clave ? "¡Le atinaste a su panda!" : `¿Qué tanto conoces a ${nombre}?`}</h1>
      <div style={{ fontSize: "0.86rem", fontWeight: 800, marginBottom: 16, lineHeight: 1.8 }}><Punto lleno>Cómo se ve {nombre}</Punto><Punto>Lo que imaginaste</Punto></div>
      {rasgos.map((r) => (
        <Rasgo key={r.id} eje={eje(r)} nota={NOTAS[r.nivel]()} puntos={[{ nombre: `Cómo se ve ${nombre}`, valor: real.ejes[r.id] }, { nombre: "Lo que imaginaste", valor: apuesta.ejes[r.id] }]} />
      ))}
      {sorpresas.length > 0 && <Seccion titulo="Pregúntale" color={AMARILLO}>{sorpresas.map((r) => <div key={r.id} style={{ marginTop: 4 }}>“{eje(r).pregunta}”</div>)}</Seccion>}
      <p style={{ fontSize: "0.9rem", fontWeight: 700, color: C.inkM, lineHeight: 1.5, margin: "0 0 16px" }}>
        {sorpresas.length ? "No acertar no es malo: siempre queda algo nuevo por conocer." : "Conocerse bien también es seguir preguntando: la gente cambia."} Esto no mide qué tan bien está su relación.
      </p>
      <Btn onClick={onCerrar}>{sorpresas.length ? "Ya platicamos" : "Listo"}</Btn>
    </Puesto>
  );
}
