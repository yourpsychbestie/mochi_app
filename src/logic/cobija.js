// Semilla no.5 "Nuestra cobija": parches, momentos de cercanía o espacio y el gesto que va a la rutina "Yo". Sin interfaz.

// Lugares de los parches en la cobija de 3 × 2; el del centro abajo siempre es el corazón
export const LUGARES = [0, 1, 2, 3, 5];
export const CORAZON = 4;

// ── Los momentos ── respuestas.momentos = { idx, respuestas: { [id]: "una" | "dos" | "depende" | "saltar" } }
export const responderMomento = (p, r = {}, id, valor) => {
  const q = r[p.campo] || {};
  return { [p.campo]: { ...q, respuestas: { ...(q.respuestas || {}), [id]: valor } } };
};
export const momentosCon = (p, r, valor) => p.escenas.filter(e => r?.[p.campo]?.respuestas?.[e.id] === valor).map(e => e.id);

// ── El gesto ── { gesto, momento } con el texto del momento que le queda a ese gesto
export function gestoElegido(p, r = {}) {
  const gesto = p.gestos.find(g => g.id === r.gesto) || null;
  const m = p.momentos.find(x => x.id === r.momentoGesto) || null;
  return { gesto, momento: m && { ...m, ...(gesto?.momentos?.[m.id] || {}) } };
}
export const detalleGesto = m => m?.detalle || m?.label || "";

// ── Las dos cobijas abiertas ── lo que coincide y lo de cada quien
export function compararCobijas(mia, suya) {
  const a = mia || {}, b = suya || {};
  const lista = (x, k) => (Array.isArray(x[k]) ? x[k] : []);
  const juntos = k => lista(a, k).filter(id => lista(b, k).includes(id));
  return {
    // "Prefiero poco contacto" no es un parche en común: se ve en la cobija de cada quien
    parches: juntos("contactoFavorito").filter(id => id !== "poco_contacto"),
    una: juntos("momentosDisfruta"),
    dos: juntos("momentosEspacio"),
  };
}

// Quien iba a la mitad de la versión anterior conserva lo que ya había elegido
export function retomarAnterior(guardado) {
  const r = guardado?.respuestas || {};
  if (r.momentos || !(r.momentosDisfruta || r.momentosEspacio)) return r;
  const respuestas = {};
  for (const id of r.momentosDisfruta || []) respuestas[id] = "una";
  // Si marcó el mismo momento en las dos preguntas, depende del día
  for (const id of r.momentosEspacio || []) respuestas[id] = respuestas[id] ? "depende" : "dos";
  return { contactoFavorito: r.contactoFavorito || [], momentos: { respuestas } };
}

// Quien iba a la mitad cuando eran 8 momentos sigue en el primero que le falta, sin brincarse ninguno
export function primerMomento(p, r = {}) {
  const q = r[p.campo], falta = p.escenas.findIndex(e => !q?.respuestas?.[e.id]);
  return !q?.idx || falta < 0 || falta >= q.idx ? r : { ...r, [p.campo]: { ...q, idx: falta } };
}

// "Saltar este" pasa solo al siguiente momento; en el último se queda marcado y el botón ya deja seguir
export function saltarMomento(p, r, id) {
  const idx = p.escenas.findIndex(e => e.id === id);
  const cambio = responderMomento(p, r, id, "saltar");
  return { [p.campo]: { ...cambio[p.campo], idx: Math.min(idx + 1, p.escenas.length - 1) } };
}
