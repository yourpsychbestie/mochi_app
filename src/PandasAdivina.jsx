// "¿Qué tanto me conoces?": 16 frases sobre mi pareja y qué tan cerca quedé de cómo se describió.
// Sin puntaje ni calificación: acertar no dice qué tan bien está una relación.
import React, { useEffect, useRef, useState } from "react";
import { C } from "./constants/colors";
import { FRASES_ADIVINA, ESCALA_ADIVINA, EJES } from "./content/pandas16";
import { calcularAdivinanza, compararAdivinanza, primeraVacia } from "./logic/pandas16";
import { TITULO, TARJETA, Btn, PandaVestido, Rasgo, Punto, Marco, Frase } from "./components/PandasPiezas";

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
    <Marco fondo="#fbe3ea" atras="Mi panda" onAtras={onCerrar}>
      <div style={{ display: "flex", justifyContent: "center", margin: "26px 0 16px" }}>
        <PandaVestido ropa={["lentes"]} lado="a" alto={200} />
        <PandaVestido ropa={["bufanda"]} lado="b" alto={200} />
      </div>
      <h1 style={{ ...TITULO, fontSize: "2rem", margin: "0 0 8px" }}>¿Qué tanto conoces a {nombre}?</h1>
      <p style={{ fontSize: "1.02rem", lineHeight: 1.5, margin: "0 0 16px" }}>Lee cada frase y toca qué tanto se parece a {nombre}. Contesta como crees que es, no como te gustaría que fuera.</p>
      <div style={{ ...TARJETA, fontSize: "0.92rem", lineHeight: 1.5 }}>
        <strong>{hechas ? `Te faltan ${FRASES_ADIVINA.length - hechas} de ${FRASES_ADIVINA.length} frases.` : `Son ${FRASES_ADIVINA.length} frases, unos 2 minutos.`}</strong>
        <div style={{ marginTop: 8 }}>{nombre} verá el panda que imaginaste, no lo que contestaste en cada frase.</div>
      </div>
      <Btn onClick={() => seguir(respuestas)}>{hechas ? "Seguir" : "Empezar"}</Btn>
    </Marco>
  );

  return (
    <Marco fondo="#fdf1f4" atras={historial.length ? "Anterior" : "Salir"} onAtras={regresar}>
      <Frase encima={nombre} texto={FRASES_ADIVINA[n].text} hechas={hechas} total={FRASES_ADIVINA.length} escala={ESCALA_ADIVINA} elegida={respuestas[n]} onElegir={contestar} />
    </Marco>
  );
}

// Aprobado el 25 dic 2026
const NOTAS = {
  cerca: () => "Muy cerca de como se ve.",
  casi: () => "Por ahí andabas.",
  sorpresa: (eje) => <>Aquí hay algo que descubrir. Pregúntale: <strong>“{eje.pregunta}”</strong></>,
};

export function ResultadoAdivina({ nombre, apuesta, real, lado }) {
  const rasgos = compararAdivinanza(apuesta.ejes, real.ejes);
  const sorpresas = rasgos.filter((r) => r.nivel === "sorpresa").length;
  const panda = (etiqueta, p) => (
    <div style={{ flex: 1, textAlign: "center", background: p.fondo, borderRadius: 18, padding: "10px 6px" }}>
      <div style={{ fontSize: "0.84rem", fontWeight: 800, color: C.inkM, marginBottom: 4 }}>{etiqueta}</div>
      <PandaVestido ropa={p.ropa} lado={lado} alto={124} />
      <div style={{ ...TITULO, fontSize: "1.05rem", marginTop: 4 }}>{p.nombre}</div>
    </div>
  );
  return (
    <div style={{ ...TARJETA, border: `3px solid ${C.oliveL}` }}>
      <div style={{ ...TITULO, fontSize: "1.4rem", textAlign: "center", marginBottom: 12 }}>{apuesta.clave === real.clave ? "¡Le atinaste a su panda!" : `¿Qué tanto conoces a ${nombre}?`}</div>
      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>{panda("Imaginaste", apuesta.panda)}{panda("Le salió", real.panda)}</div>
      <div style={{ fontSize: "0.86rem", fontWeight: 800, marginBottom: 14 }}><Punto lleno>Cómo se ve {nombre}</Punto><Punto>Lo que imaginaste</Punto></div>
      {rasgos.map((r) => {
        const eje = EJES.find((e) => e.id === r.id);
        return <Rasgo key={r.id} eje={eje} nota={NOTAS[r.nivel](eje)} puntos={[{ nombre: `Cómo se ve ${nombre}`, valor: real.ejes[r.id] }, { nombre: "Lo que imaginaste", valor: apuesta.ejes[r.id] }]} />;
      })}
      <div style={{ fontSize: "0.88rem", color: C.inkM, lineHeight: 1.5 }}>
        {sorpresas ? "No acertar no es malo: siempre queda algo nuevo por conocer." : "Conocerse bien también es seguir preguntando: la gente cambia."} Esto no mide qué tan bien está su relación.
      </div>
    </div>
  );
}
