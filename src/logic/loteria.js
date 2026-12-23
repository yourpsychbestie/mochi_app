// Lotería de nosotros: reglas del juego, sin pantalla.
// Fases: "jugando" (voltean), "fallo" (dos distintas a la vista), "pregunta" (hubo par), "fin".
export const PARES_LOTERIA = 8;

export const revolver = (lista, azar = Math.random) => {
  const r = [...lista];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

export const crearLoteria = (catalogo, { empieza = 0, azar = Math.random } = {}) => {
  const elegidas = revolver(catalogo, azar).slice(0, PARES_LOTERIA);
  const preguntas = Object.fromEntries(elegidas.map(c => [c.id, c.preguntas[Math.floor(azar() * c.preguntas.length)]]));
  return {
    mesa: revolver(elegidas.flatMap(c => [c.id, c.id]), azar),
    preguntas, abiertas: [], ganadas: {}, turno: empieza, empieza, fase: "jugando",
  };
};

export const paresDe = (e, jugador) => Object.values(e.ganadas).filter(j => j === jugador).length;

export const voltear = (e, i) => {
  if (e.fase !== "jugando" || e.abiertas.includes(i) || e.mesa[i] === undefined || e.mesa[i] in e.ganadas) return e;
  const abiertas = [...e.abiertas, i];
  if (abiertas.length < 2) return { ...e, abiertas };
  const [a, b] = abiertas.map(k => e.mesa[k]);
  if (a !== b) return { ...e, abiertas, fase: "fallo" };
  return { ...e, abiertas, ganadas: { ...e.ganadas, [a]: e.turno }, fase: "pregunta" };
};

// Después de un fallo cambia el turno; después de un par sigue la misma persona
export const seguir = (e) => {
  if (e.fase === "fallo") return { ...e, abiertas: [], turno: 1 - e.turno, fase: "jugando" };
  if (e.fase === "pregunta") return { ...e, abiertas: [], fase: Object.keys(e.ganadas).length * 2 === e.mesa.length ? "fin" : "jugando" };
  return e;
};

export const preguntaDe = (e, nombres) =>
  e.fase === "pregunta" ? e.preguntas[e.mesa[e.abiertas[0]]].replaceAll("{pareja}", nombres[1 - e.turno]) : "";
