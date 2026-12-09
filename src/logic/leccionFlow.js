// Lógica pura del motor de lecciones (sin React): qué pantalla sigue,
// cuándo se puede continuar, frasquito y retos.
import { TODO_TEXTO } from "../lessons/textos";

const DIA_MS = 24 * 60 * 60 * 1000;

export const valor = (v, respuestas) => (typeof v === "function" ? v(respuestas || {}) : v);

export const textoListo = t => typeof t === "string" && t.trim() !== "" && t !== TODO_TEXTO;

// ReasonCards que sí se muestran: las que ya tienen texto escrito
export function razonesVisibles(config, respuestas) {
  const p = Object.values(config.pantallas).find(x => x.tipo === "razones");
  if (!p) return [];
  return (valor(p.ids, respuestas) || []).filter(id => textoListo(config.razones?.[id]));
}

export function pantallaVisible(config, id, respuestas) {
  const p = config.pantallas[id];
  if (!p) return false;
  if (p.tipo === "razones") return razonesVisibles(config, respuestas).length > 0;
  return true;
}

export function siguientePantalla(config, actual, respuestas) {
  let id = valor(config.pantallas[actual]?.siguiente, respuestas) || null;
  const vistos = new Set();
  while (id && !pantallaVisible(config, id, respuestas) && !vistos.has(id)) {
    vistos.add(id);
    id = valor(config.pantallas[id]?.siguiente, respuestas) || null;
  }
  return id;
}

// ¿Está habilitado el botón principal de esta pantalla?
export function puedeContinuar(pantalla, { respuestas = {}, frases = [], eleccion = {} } = {}) {
  switch (pantalla?.tipo) {
    case "lista_frases":
      return frases.some(f => textoListo(f.texto));
    case "opciones": {
      const v = respuestas[pantalla.campo];
      if (pantalla.modo !== "checkbox") return !!v;
      if (!Array.isArray(v)) return false;
      // Con otroRequiereTexto, "Otro" solo cuenta si escribió algo
      const otro = pantalla.opciones?.find(o => o.abreCampo)?.id;
      return v.some(id => !(pantalla.otroRequiereTexto && id === otro && !textoListo(respuestas[pantalla.campoOtro])));
    }
    case "opcion_grande":
      return !!respuestas[pantalla.campo];
    case "elegir_frase":
      return !!eleccion.fraseId && frases.some(f => f.id === eleccion.fraseId) && !!eleccion.canal;
    case "elegir_plan":
      return [pantalla.campo, ...(pantalla.grupos || []).filter(g => !g.opcional).map(g => g.campo)].every(c => !!eleccion[c]);
    default:
      return true;
  }
}

// Marca o desmarca una opción (radio reemplaza, checkbox alterna y respeta el máximo).
// Una opción con `excluyente: true` (p. ej. "Prefiero poco contacto") desmarca las demás
// al marcarse, y se desmarca sola cuando se marca otra.
export function alternarOpcion(pantalla, actual, id) {
  if (pantalla.modo === "checkbox") {
    const lista = Array.isArray(actual) ? actual : [];
    if (lista.includes(id)) return lista.filter(x => x !== id);
    if (pantalla.max && lista.length >= pantalla.max) return lista;
    const excluyentes = (pantalla.opciones || []).filter(o => o.excluyente).map(o => o.id);
    if (excluyentes.includes(id)) return [id];
    return [...lista.filter(x => !excluyentes.includes(x)), id];
  }
  return id;
}

// Al llegar al máximo, las opciones no marcadas se desactivan
export function opcionDesactivada(pantalla, actual, id) {
  if (pantalla.modo !== "checkbox" || !pantalla.max) return false;
  const lista = Array.isArray(actual) ? actual : [];
  return lista.length >= pantalla.max && !lista.includes(id);
}

// Opciones elegidas en una pantalla de casillas, con el texto libre en lugar de "Otro".
// Un "Otro" sin texto no aparece.
export function opcionesElegidas(pantalla, respuestas = {}) {
  const v = respuestas[pantalla.campo] || [];
  return pantalla.opciones
    .filter(o => v.includes(o.id))
    .map(o => (o.abreCampo ? { id: o.id, label: (respuestas[pantalla.campoOtro] || "").trim() } : { id: o.id, label: o.label }))
    .filter(o => textoListo(o.label));
}

let contador = 0;
export const nuevoId = (ahora = Date.now()) => `${ahora.toString(36)}${(contador++ % 1296).toString(36).padStart(2, "0")}`;

// Agrega o actualiza frases del frasquito por id, sin duplicar
export function fusionarFrasquito(frasquito = [], frases = [], origen) {
  const mapa = new Map(frasquito.map(f => [f.id, f]));
  frases.filter(f => textoListo(f.texto)).forEach(f => {
    const prev = mapa.get(f.id);
    mapa.set(f.id, { ...(prev || {}), id: f.id, texto: f.texto.trim(), creadoEn: prev?.creadoEn || f.creadoEn, ...(origen ? { origen } : {}) });
  });
  return [...mapa.values()];
}

export function crearReto({ tipo, frase, canal, dias = 3, ahora = Date.now() }) {
  return {
    id: nuevoId(ahora),
    tipo,
    frase,
    canal,
    creadoEn: new Date(ahora).toISOString(),
    checkinEn: new Date(ahora + dias * DIA_MS).toISOString(),
    estado: "pendiente",
  };
}

// Retos pendientes cuyo check-in ya llegó
export const retosParaCheckin = (retos = [], ahora = Date.now()) =>
  retos.filter(r => r.estado === "pendiente" && new Date(r.checkinEn).getTime() <= ahora);

export const posponerReto = (reto, dias = 7, ahora = Date.now()) => ({
  ...reto,
  checkinEn: new Date(ahora + dias * DIA_MS).toISOString(),
});

// Id numérico estable (32 bits) para la notificación local de un reto
export function notifIdDeReto(retoId) {
  let h = 0;
  for (const ch of String(retoId)) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h) || 1;
}

// ── Planes y retos con fecha ("¿Cuándo?": hoy / este fin / esta semana) ──
// Fin del periodo, cuando toca el check-in:
//   hoy → hoy a las 21:00 · este_fin → domingo a las 20:00 · esta_semana → en 7 días a las 20:00
// Si la hora ya pasó (p. ej. "hoy" a las 23:00), el check-in queda una hora después.
export function finPeriodo(cuando, ahora = Date.now()) {
  const base = new Date(ahora);
  const d = new Date(ahora);
  if (cuando === "hoy") d.setHours(21, 0, 0, 0);
  else if (cuando === "este_fin") {
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
    d.setHours(20, 0, 0, 0);
  } else {
    d.setDate(d.getDate() + 7);
    d.setHours(20, 0, 0, 0);
  }
  const min = base.getTime() + 60 * 60 * 1000;
  return new Date(Math.max(d.getTime(), cuando === "esta_semana" ? 0 : min)).toISOString();
}

export function crearPlan({ tipo, actividad, cuando, sinCelulares = true, creadoPor, ahora = Date.now() }) {
  return {
    id: nuevoId(ahora),
    tipo,
    actividad,
    cuando,
    sinCelulares: !!sinCelulares,
    creadoPor,
    creadoEn: new Date(ahora).toISOString(),
    estado: "esperando_pareja",
    checkinEn: finPeriodo(cuando, ahora),
  };
}

// Planes cuyo check-in ya llegó. La pareja invitada solo recibe check-in si aceptó.
export const planesParaCheckin = (planes = [], miRol, ahora = Date.now()) =>
  planes.filter(p => p && p.estado !== "hecho" && p.checkinEn && new Date(p.checkinEn).getTime() <= ahora
    && (p.creadoPor === miRol || p.estado === "aceptado"));

// Invitaciones que esperan respuesta de quien tiene `miRol`:
// la pareja responde "esperando_pareja"; quien invitó responde una reprogramación.
export const planPorResponder = (planes = [], miRol) =>
  planes.find(p => p && ((p.estado === "esperando_pareja" && p.creadoPor !== miRol) || (p.estado === "reprogramado" && p.creadoPor === miRol))) || null;

// ── Retos personales en la rutina (Semillas no.3 y no.4) ──
// Viven en los datos privados de quien hizo la semilla; la pareja nunca los ve.
export function crearRetoRutina({ tipo, campoTexto = "texto", texto, cuando, presupuesto, ahora = Date.now() }) {
  return {
    id: nuevoId(ahora),
    tipo,
    [campoTexto]: texto,
    cuando,
    ...(presupuesto ? { presupuesto } : {}),
    creadoEn: new Date(ahora).toISOString(),
    fechaLimite: finPeriodo(cuando, ahora),
    estado: "pendiente",
  };
}

export const textoReto = r => r?.idea ?? r?.accion ?? r?.texto ?? "";

// Qué retos se ven en la rutina de hoy:
//  - pendiente antes de la fecha → fila para marcar como hecho
//  - pendiente después de la fecha → check-in (hecho / no pude)
//  - hecho hoy (fecha local) → fila marcada, para que no desaparezca de golpe
export function retosEnRutina(retos = [], fecha, ahora = Date.now()) {
  return retos
    .filter(r => r.estado === "pendiente" || (r.estado === "hecho" && r.hechoFecha === fecha))
    .map(r => ({ ...r, vencido: r.estado === "pendiente" && new Date(r.fechaLimite).getTime() <= ahora }));
}

// ── Respuestas compartidas con la pareja (mecánica del mochi) ──
// Solo los campos que la semilla marca en `compartir`; lo demás (p. ej. comoSeSiente) nunca sale del teléfono.
export function respuestasCompartibles(config, resultado = {}) {
  return Object.fromEntries((config.compartir || [])
    .filter(c => resultado[c] !== undefined)
    .map(c => [c, resultado[c]]));
}

// Estado del mochi de una semilla a partir de su documento compartido (lessons/{pareja}_{semilla}):
// cada mitad está puesta cuando esa persona terminó la semilla y guardó sus respuestas.
export function mochiSemilla(doc = {}, miRol, rolPareja) {
  const mitad = rol => (doc?.[rol] === true && doc?.respuestas?.[rol] ? doc.respuestas[rol] : null);
  const mia = mitad(miRol);
  const suya = mitad(rolPareja);
  return { mia, suya, abierto: !!(mia && suya) };
}
