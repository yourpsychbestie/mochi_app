// Semilla no.3 "La cómoda de los detalles": pistas por cajón, detalle envuelto y el día para darlo. Sin interfaz.
import { textoListo, nuevoId } from "./leccionFlow";

export const MAX_POR_CAJON = 3; // los que caben a la vista en un cajón abierto

const limpio = t => String(t || "").trim().replace(/\s+/g, " ").replace(/[.…]+$/, "");
const mayuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
const minuscula = t => t.charAt(0).toLowerCase() + t.slice(1);
const igual = t => limpio(t).toLowerCase();

// ── Pistas ── respuestas.pistas = [{ id, cajon, texto? }] en el orden en que se guardaron (`texto`: la que escribió)
export const cajonAbierto = (p, r = {}) => p.cajones.find(c => c.id === (r.cajon || p.abierto)) || p.cajones[0];

export const pistasGuardadas = (p, r = {}, cajonId) => (r.pistas || [])
  .filter(x => !cajonId || x.cajon === cajonId)
  .map(x => {
    const c = p.cajones.find(y => y.id === x.cajon);
    const o = x.texto ? { id: x.id, label: x.texto, propia: true } : c?.opciones.find(y => y.id === x.id);
    return o && { ...o, cajon: c.id, recuerdo: !!c.recuerdos };
  })
  .filter(Boolean);

export const cajonLleno = (r = {}, cajonId) => (r.pistas || []).filter(x => x.cajon === cajonId).length >= MAX_POR_CAJON;

export function alternarPista(r = {}, cajonId, id) {
  const lista = r.pistas || [];
  if (lista.some(x => x.id === id)) return { pistas: lista.filter(x => x.id !== id) };
  return cajonLleno(r, cajonId) ? {} : { pistas: [...lista, { id, cajon: cajonId }] };
}

export function escribirPista(p, r = {}, cajonId, texto, id = nuevoId()) {
  const t = limpio(texto);
  if (!t || cajonLleno(r, cajonId) || pistasGuardadas(p, r, cajonId).some(x => igual(x.label) === igual(t))) return {};
  // Si escribió una que ya existe en ese cajón, se guarda esa
  const misma = p.cajones.find(c => c.id === cajonId)?.opciones.find(o => igual(o.label) === igual(t));
  return { pistas: [...(r.pistas || []), misma ? { id: misma.id, cajon: cajonId } : { id, cajon: cajonId, texto: mayuscula(t) }] };
}

// ── Envolver ──
// Se puede regalar lo que guardó y siempre algo que no cuesta. Los recuerdos no se regalan: sirven para la tarjetita.
// respuestas.regalo = id; si después quita esa pista, deja de estar elegido
export const regalosPosibles = (cajones, p, r = {}) => [...pistasGuardadas(cajones, r).filter(x => !x.recuerdo), ...p.siempre];
export const regaloElegido = (cajones, p, r = {}) => regalosPosibles(cajones, p, r).find(x => x.id === r.regalo) || null;
// `mision`: cómo se lee en la rutina; `para`: cómo se lee en el final (con {pareja})
export const textosRegalo = o => ({ mision: o.mision || `Darle un detalle: ${minuscula(o.label)}`, para: o.para || `${o.label} para {pareja}` });

// La tarjetita empieza con un recuerdo que guardó, si hay; lo que escriba manda
export const textoTarjeta = (cajones, r = {}) => r.tarjeta ?? minuscula(pistasGuardadas(cajones, r).find(x => x.recuerdo)?.label || "");
export function fraseTarjeta(cajones, r = {}) {
  const t = limpio(textoTarjeta(cajones, r)).replace(/^de(l)? /i, (_, l) => (l ? "el " : ""));
  if (!t) return "";
  return /^el /i.test(t) ? `Lo vi y me acordé del ${t.slice(3)}` : `Lo vi y me acordé de ${minuscula(t)}`;
}

// ── El día ── días como en el calendario: 0 = lunes … 6 = domingo; fechas como "2026-12-25"
const NOMBRES = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
const aFecha = k => new Date(`${k}T00:00:00`);
const clave = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const mas = (k, n) => { const d = aFecha(k); d.setDate(d.getDate() + n); return clave(d); };
const diaSemana = k => (aFecha(k).getDay() + 6) % 7;
export const hoyClave = (ahora = Date.now()) => clave(new Date(ahora));

// Un día que ya pasó esta semana es el de la próxima
export const fechaDeDia = (dia, hoy) => mas(hoy, (dia - diaSemana(hoy) + 7) % 7);
export const esProxima = (dia, hoy) => dia < diaSemana(hoy);

export function cuandoEs(fecha, hoy) {
  const n = Math.round((aFecha(fecha) - aFecha(hoy)) / 86400000);
  if (n === 0) return "Hoy";
  if (n === 1) return "Mañana";
  const dia = NOMBRES[diaSemana(fecha)];
  if (n < 0) return `El ${dia}`;
  return n + diaSemana(hoy) < 7 ? `Este ${dia}` : `El próximo ${dia}`;
}

// La pregunta "¿Ya le diste su detalle?" llega cuando termina ese día
const limite = fecha => aFecha(mas(fecha, 1)).toISOString();
export const crearDetalle = ({ tipo, texto, tarjeta, presupuesto, fecha, ahora = Date.now() }) => ({
  id: nuevoId(ahora), tipo, texto, ...(tarjeta ? { tarjeta } : {}), ...(presupuesto ? { presupuesto } : {}), dia: fecha, creadoEn: new Date(ahora).toISOString(), fechaLimite: limite(fecha), estado: "pendiente" });

// "Todavía no": el mismo detalle, otro día
export function moverDetalle(reto, cuando, ahora = Date.now()) {
  const hoy = hoyClave(ahora);
  const fin = diaSemana(hoy) === 6 ? hoy : fechaDeDia(5, hoy);
  const fecha = cuando === "manana" ? mas(hoy, 1) : cuando === "este_fin" ? fin : hoy;
  return { ...reto, dia: fecha, fechaLimite: limite(fecha), estado: "pendiente" };
}

// ── La cómoda de cada noche ── sin las pistas que ya están en su libreta; abre el cajón que toca ese día
export const pantallaDelDia = (p, libreta = [], idea = "") => {
  const ya = new Set(libreta.map(f => igual(f.texto)));
  return { ...p, abierto: p.cajones.find(c => c.idea === idea)?.id || p.abierto,
    cajones: p.cajones.map(c => ({ ...c, opciones: c.opciones.filter(o => !ya.has(igual(o.label))) })) };
};
