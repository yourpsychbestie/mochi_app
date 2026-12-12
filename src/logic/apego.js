// Test de la Semilla no.6 (funciones puras). Es autoconocimiento, no un diagnóstico:
// la app nunca muestra los números, solo el título y el texto del resultado.
//
// ansiedad = promedio de a1–a5 · evitacion = promedio de e1–e5
// "alta" si el promedio es MAYOR que el umbral (config: TEST_APEGO.umbral)
//   baja + baja → seguro · alta + baja → busca · baja + alta → se_aleja · alta + alta → busca_y_se_aleja
// Zona media: si LAS DOS están a `margenMedio` o menos del umbral (inclusive) → depende

const valido = v => Number.isInteger(v) && v >= 1 && v <= 5;

export const testCompleto = (test, respuestas = {}) => test.orden.every(id => valido(respuestas?.[id]));

// Primera frase sin contestar (para retomar); si ya están todas, la última
export function primeraPendiente(test, respuestas = {}) {
  const i = test.orden.findIndex(id => !valido(respuestas?.[id]));
  return i === -1 ? test.orden.length - 1 : i;
}

const promedio = (ids, respuestas) => ids.reduce((s, id) => s + respuestas[id], 0) / ids.length;

export function resultadoApego(ansiedadAlta, evitacionAlta) {
  if (ansiedadAlta && evitacionAlta) return "busca_y_se_aleja";
  if (ansiedadAlta) return "busca";
  if (evitacionAlta) return "se_aleja";
  return "seguro";
}

// null si el test no está completo
export function calcularApego6(test, respuestas) {
  if (!respuestas || !testCompleto(test, respuestas)) return null;
  const ansiedad = promedio(test.dimensiones.ansiedad, respuestas);
  const evitacion = promedio(test.dimensiones.evitacion, respuestas);
  const cerca = v => test.margenMedio != null && Math.abs(v - test.umbral) <= test.margenMedio + 1e-9;
  const resultado = cerca(ansiedad) && cerca(evitacion)
    ? "depende"
    : resultadoApego(ansiedad > test.umbral, evitacion > test.umbral);
  return { ansiedad, evitacion, resultado };
}

// ── Historial de resultados (privado) ──
export const agregarHistorial = (historial = [], { resultado, fecha }) =>
  resultado ? [...historial, { resultado, fecha }] : historial;

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

// "La vez pasada (marzo): Tiendes a buscar" con el último resultado del historial
export function lineaHistorial(historial = [], plantilla, titulos = {}) {
  const ultimo = historial[historial.length - 1];
  if (!ultimo || !plantilla) return null;
  const titulo = titulos[ultimo.resultado]?.titulo;
  if (!titulo) return null;
  const mes = MESES[new Date(ultimo.fecha).getMonth()];
  return plantilla.replace("{mes}", mes).replace("{titulo}", titulo);
}
