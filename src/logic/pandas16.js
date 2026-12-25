// Puntaje de Los 16 pandas (funciones puras).
import { PREGUNTAS_PANDAS, FRASES_ADIVINA, EJES, PANDAS } from "../content/pandas16";

// Punto medio de cada rasgo, de 0 a 100. Es el centro de la escala de respuestas, no un promedio de población:
// no hay promedios mexicanos publicados. Con datos propios, este es el único lugar que hay que ajustar.
export const CORTE = { E: 50, O: 50, A: 50, C: 50 };
export const MARGEN_MITAD = 6; // a esta distancia del centro se avisa "casi a la mitad"
const MARGEN_PAREJA = 20; // distintos = al menos esta distancia y en lados opuestos

const valido = (v) => [1, 2, 3, 4, 5].includes(Number(v));

// Lo que ya contestó en "Tu personalidad" llega puesto; lo que conteste aquí manda.
export const conPrevias = (previas, nuevas) => Object.fromEntries(PREGUNTAS_PANDAS
  .map((q, i) => [i, valido(nuevas?.[i]) ? nuevas[i] : q.mini != null ? previas?.[q.mini] : null])
  .filter(([, v]) => valido(v)).map(([i, v]) => [i, String(v)]));

export const primeraVacia = (respuestas, frases = PREGUNTAS_PANDAS) => frases.findIndex((_, i) => !valido(respuestas?.[i]));

// { E, O, A, C } de 0 a 100, o null si falta alguna respuesta
export function calcularEjes(respuestas, frases = PREGUNTAS_PANDAS) {
  if (primeraVacia(respuestas, frases) !== -1) return null;
  return Object.fromEntries(EJES.map(({ id }) => {
    const puntos = frases.map((q, i) => (q.domain !== id ? null : q.key === "reverse" ? 6 - Number(respuestas[i]) : Number(respuestas[i])))
      .filter((v) => v != null);
    return [id, Math.round(((puntos.reduce((a, b) => a + b, 0) / puntos.length - 1) / 4) * 100)];
  }));
}

export const guardar = (ejes) => EJES.map(({ id }) => ejes[id]).join(",");
export function leer(texto) {
  const n = String(texto ?? "").split(",").map((v) => (v.trim() === "" ? NaN : Number(v)));
  if (n.length !== EJES.length || n.some((v) => !(v >= 0 && v <= 100))) return null;
  return Object.fromEntries(EJES.map(({ id }, i) => [id, n[i]]));
}

export function resultado(ejes) {
  if (!ejes) return null;
  const clave = EJES.map(({ id }) => (ejes[id] >= CORTE[id] ? "1" : "0")).join("");
  const lejos = (id) => Math.abs(ejes[id] - CORTE[id]);
  const mitad = EJES.map((e) => e.id).filter((id) => lejos(id) <= MARGEN_MITAD);
  // El panda de al lado: cambia solo el rasgo que quedó más cerca de la mitad
  const cerca = [...mitad].sort((a, b) => lejos(a) - lejos(b))[0];
  const vecino = cerca && PANDAS[EJES.map(({ id }, i) => (id === cerca ? (clave[i] === "1" ? "0" : "1") : clave[i])).join("")];
  return { clave, panda: PANDAS[clave], ejes, mitad, vecino: vecino || null };
}

// Una idea por rasgo, primero donde más se distinguen
export function comparar(yo, pareja, nombreYo, nombrePareja) {
  return EJES.map((eje) => {
    const a = yo[eje.id], b = pareja[eje.id], dif = Math.abs(a - b);
    const distintos = dif >= MARGEN_PAREJA && (a >= CORTE[eje.id]) !== (b >= CORTE[eje.id]);
    const [alto, bajo] = a >= b ? [nombreYo, nombrePareja] : [nombrePareja, nombreYo];
    const texto = distintos ? eje.distintos.replace("{alto}", alto).replace("{bajo}", bajo)
      : eje.iguales[(a + b) / 2 >= CORTE[eje.id] ? 1 : 0];
    return { id: eje.id, dif, distintos, texto };
  }).sort((x, y) => y.distintos - x.distintos || y.dif - x.dif);
}

export const calcularAdivinanza = (respuestas) => calcularEjes(respuestas, FRASES_ADIVINA);

// Qué tan cerca quedó lo que imaginé de cómo se describió mi pareja. Sin calificación total: es para platicar.
const CERCA = 15, LEJOS = 30;
export function compararAdivinanza(adivinanza, real) {
  return EJES.map((eje) => {
    const dif = Math.abs(adivinanza[eje.id] - real[eje.id]);
    return { id: eje.id, dif, nivel: dif <= CERCA ? "cerca" : dif <= LEJOS ? "casi" : "sorpresa" };
  });
}
