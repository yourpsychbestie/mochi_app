// Qué propone la tarjeta "Hoy" del Jardín. Una sola cosa al día y ningún conteo de lo que faltó.
import { HOY, HOY_HABITOS, HOY_SOLO, HOY_SEMILLAS, HABITOS_SIN_RUTINA } from "../content/hoy";
import { rutinaRaices, catalogoRaices, marcadosRaices, habitoVencido } from "./raices";

const DIA = 86400000;
const numDia = fecha => Math.round(new Date(`${fecha}T12:00:00Z`).getTime() / DIA - 0.5);

// Lo que la persona ya hizo, guardado en su teléfono: { fecha, pasos, semillas: [fechas] }
export const HOY_VACIO = { fecha: "", pasos: 0, semillas: [] };
export function anotarHoy(estado, fecha, semilla = false) {
  const e = { ...HOY_VACIO, ...(estado || {}) };
  return {
    fecha,
    pasos: (e.fecha === fecha ? e.pasos : 0) + 1,
    semillas: semilla ? [...e.semillas, fecha].slice(-7) : e.semillas,
  };
}

// Dos días entre semillas y tres por semana como máximo, para que dé tiempo de practicarlas
export function tocaSemilla(semillas = [], fecha) {
  const hace = semillas.map(f => numDia(fecha) - numDia(f)).filter(d => d >= 0);
  return !hace.some(d => d < 2) && hace.filter(d => d < 7).length < 3;
}

// Un hábito de su rutina de Nosotros que siga pendiente; cambia cada día. Nunca sale nada de "Yo".
export function habitoDeHoy(data, fecha) {
  const hechos = marcadosRaices(data, fecha);
  const libres = lista => lista.filter(h => h && !hechos.includes(h.id));
  const rutina = rutinaRaices("nosotros", data).filter(h => !habitoVencido(h, fecha));
  const catalogo = catalogoRaices("nosotros", data);
  const lista = libres(rutina).length ? libres(rutina) : libres(HABITOS_SIN_RUTINA.map(id => catalogo.find(h => h.id === id)));
  return lista.length ? lista[numDia(fecha) % lista.length] : null;
}

// Jardín cerrado: algo tranquilo para quien se queda. El diario sale un día sí y uno no.
// → { tipo: "habito", habito } | { tipo: "diario" } | null
export function elegirHoySolo({ raicesYo, diarioHecho = false, fecha }) {
  const hechos = marcadosRaices(raicesYo, fecha);
  const catalogo = catalogoRaices("yo", raicesYo);
  const libres = Object.keys(HOY_SOLO.habitos).filter(id => !hechos.includes(id)).map(id => catalogo.find(h => h.id === id)).filter(Boolean);
  const dia = numDia(fecha);
  if (!diarioHecho && (dia % 2 === 0 || !libres.length)) return { tipo: "diario" };
  return libres.length ? { tipo: "habito", habito: libres[Math.floor(dia / 2) % libres.length] } : null;
}
export const hechosHoySolo = ({ raicesYo, diarioHecho, fecha }) =>
  marcadosRaices(raicesYo, fecha).filter(id => HOY_SOLO.habitos[id]).length + (diarioHecho ? 1 : 0);

// → { tipo: "paso", nodo } | { tipo: "habito", habito } | null
export function elegirHoy({ nodos = [], raices, semillas = [], fecha, mas = false }) {
  const paso = nodo => ({ tipo: "paso", nodo });
  const firma = nodos.find(n => n.status === "negotiate" && n.bounce);
  if (firma) return paso(firma);
  const sigue = nodos.find(n => n.status === "current") || null;
  if (sigue?.suParte) return paso(sigue); // la pareja ya hizo la suya y espera
  const h = habitoDeHoy(raices, fecha);
  const habito = h && { tipo: "habito", habito: h };
  if (!sigue) return habito;
  const listo = sigue.kind === "leccion" ? mas || tocaSemilla(semillas, fecha) : mas || numDia(fecha) % 2 === 1;
  return listo ? paso(sigue) : habito || paso(sigue);
}

// Textos de la tarjeta. `semilla` = configuración de la semilla, para leer cuánto dura.
export function textoHoy(eleccion, pareja, semilla) {
  const n = t => t.replaceAll("{pareja}", pareja).replace(/^./, l => l.toUpperCase());
  const de = (t, titulo, sub) => ({ titulo: n(titulo), sub: n(sub), boton: t.boton });
  if (eleccion.tipo === "diario") return HOY_SOLO.diario;
  if (eleccion.tipo === "habito") {
    const [titulo, sub] = HOY_HABITOS[eleccion.habito.id] || HOY_SOLO.habitos[eleccion.habito.id] || [eleccion.habito.texto, eleccion.habito.detalle || HOY.habito.sub];
    return de(HOY.habito, titulo, sub);
  }
  const { nodo } = eleccion;
  if (nodo.status === "negotiate") return de(HOY.negociar, HOY.negociar.titulo, HOY.negociar.sub);
  if (nodo.kind === "leccion") {
    const portada = semilla?.pantallas?.[semilla.inicio];
    const minutos = /Unos \d+ minutos/.exec(portada?.duracion || "")?.[0];
    return de(HOY.semilla, HOY_SEMILLAS[nodo.lesson.semillaId] || HOY_SEMILLAS[nodo.lesson.id] || nodo.caption || nodo.lesson.title,
      nodo.suParte ? HOY.semilla.subPareja : minutos || HOY.semilla.sub);
  }
  const t = HOY[nodo.kind];
  return de(t, nodo.suParte ? t.tituloPareja : t.titulo, nodo.suParte ? t.subPareja : t.sub);
}
