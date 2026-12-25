// ¿Qué tanto pica?: reglas del juego, sin pantalla. Nada se guarda.
// Fases: "portada", "pasar" (cambia de manos), "secreto" (escribe la pista), "adivinar", "resultado", "fin".
// Las posiciones del plato van de 0 (verde, izquierda) a 100 (roja, derecha).
import { revolver } from "./loteria";

export const RONDAS_PICA = 6;
export const MAX_PISTA = 32;
const CENTRO = 50;

const nuevoSecreto = (azar) => 6 + Math.round(azar() * 88);
const limitar = (n) => Math.max(0, Math.min(100, n));

export const crearPica = (temas, { empieza = 0, azar = Math.random } = {}) => {
  const mazo = revolver(temas, azar);
  return { fase: "portada", empieza, turno: empieza, tema: mazo[0], mazo: mazo.slice(1), secreto: nuevoSecreto(azar), chile: CENTRO, pista: "", notas: [] };
};

export const empezar = (e) => e.fase === "portada" ? { ...e, fase: "pasar" } : e;
export const verSecreto = (e) => e.fase === "pasar" ? { ...e, fase: "secreto" } : e;

// El tema que no se antojó se va al fondo: puede volver, pero al último
export const cambiarTema = (e) =>
  e.fase === "secreto" && e.mazo.length ? { ...e, tema: e.mazo[0], mazo: [...e.mazo.slice(1), e.tema] } : e;

export const darPista = (e, texto) => {
  const pista = texto.trim().replace(/\s+/g, " ").slice(0, MAX_PISTA);
  return e.fase === "secreto" && pista ? { ...e, pista, fase: "adivinar" } : e;
};

export const moverChile = (e, posicion) => e.fase === "adivinar" ? { ...e, chile: limitar(posicion) } : e;

export const destapar = (e) => e.fase !== "adivinar" ? e
  : { ...e, fase: "resultado", notas: [...e.notas, { tema: e.tema, pista: e.pista, de: e.turno, secreto: e.secreto }] };

export const seguir = (e, azar = Math.random) => {
  if (e.fase !== "resultado") return e;
  if (e.notas.length >= RONDAS_PICA) return { ...e, fase: "fin" };
  return { ...e, fase: "pasar", turno: 1 - e.turno, tema: e.mazo[0], mazo: e.mazo.slice(1), secreto: nuevoSecreto(azar), chile: CENTRO, pista: "" };
};

export const banda = (posicion) => Math.min(4, Math.floor(posicion / 20));

export const cercania = ({ secreto, chile }) => {
  const d = Math.abs(secreto - chile);
  return d <= 7 ? "¡Le atinaste!" : d <= 22 ? "¡Casi, casi!" : "¡Qué sorpresa!";
};
