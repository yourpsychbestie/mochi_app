// Lógica del diario privado ("Mi cajita de mochis"): qué entradas son mías, cajas por mes,
// mochi de cada emoción, ejercicio sugerido y armado de la entrada.
import { DIARIO_TYPES, EMOCIONES, EMOCION_OTRA, EMOCION_VIEJA } from "../content/diario";
import { agruparPorMes } from "./momentos";

const limpio = v => String(v ?? "").trim();
const fechaValida = ts => Boolean(ts) && !Number.isNaN(new Date(ts).getTime());

export const misEntradas = (entries, user) => Object.values(entries || {}).filter(e => {
  if (!e) return false;
  if (!e.authorUid && !e.authorEmail) return true; // entradas de antes, sin autor
  return Boolean((e.authorUid && e.authorUid === user?.uid) || (e.authorEmail && e.authorEmail === user?.email));
});

// Una caja por mes, del más nuevo al más viejo; la de este mes siempre está.
// Dentro de la caja, de la entrada más vieja a la más nueva: así se va llenando.
export function cajasPorMes(entradas = [], hoy = new Date()) {
  const cajas = agruparPorMes(entradas.map(e => ({ ...e, time: fechaValida(e.ts) ? e.ts : null })));
  const claveHoy = `${hoy.getFullYear()}-${hoy.getMonth()}`;
  if (!cajas.some(c => c.clave === claveHoy)) {
    const [vacia] = agruparPorMes([{ time: hoy.toISOString() }]);
    cajas.unshift({ ...vacia, items: [] });
  }
  return cajas.map(c => ({ ...c, titulo: c.titulo.replace(` ${hoy.getFullYear()}`, ""), items: [...c.items].reverse() }));
}

export const espacios = n => Math.max(12, Math.ceil(n / 4) * 4);

// Mochi de una entrada. Las de antes no guardaban emoción: no se adivina.
export function emocionDe(entrada) {
  if (entrada?.emocion === "otra") return { ...EMOCION_OTRA, nombre: limpio(entrada.emocionTexto) };
  return EMOCIONES.find(e => e.id === entrada?.emocion) || EMOCION_VIEJA;
}

export const nombreEjercicio = tipo => String(tipo?.label || "").replace(/^[^\p{L}]+/u, "");

// "Mi día", luego el que ayuda con esa emoción y después los demás
export function ejerciciosPara(emocionId, semillasHechas = []) {
  const sugerido = (EMOCIONES.find(e => e.id === emocionId) || EMOCION_OTRA).sugerido;
  const lugar = t => (t.id === "hoy" ? 0 : t.id === sugerido ? 1 : 2);
  return DIARIO_TYPES
    .filter(t => !t.soloConSemilla || semillasHechas.includes(t.soloConSemilla))
    .sort((a, b) => lugar(a) - lugar(b));
}

export function resumen(entrada) {
  const tipo = DIARIO_TYPES.find(t => t.id === entrada?.type);
  const enOrden = [...(tipo?.prompts || []).map(p => entrada?.prompts?.[p.key]), ...Object.values(entrada?.prompts || {})];
  return enOrden.map(limpio).find(Boolean) || "";
}

// Lo que quedaría con "Guardar solo mi conclusión"
export function conclusionDe(tipoId, prompts = {}) {
  if (tipoId === "abcd") return limpio(prompts.d);
  if (tipoId === "discusion") return limpio(prompts.q4) || limpio(prompts.q3);
  return "";
}

export function armarEntrada({ emocion, emocionTexto, tipo, prompts = {}, soloConclusion = false }, ahora = new Date()) {
  const palabra = limpio(emocionTexto);
  if (!emocion || (emocion === "otra" && !palabra)) return null;
  const respuestas = Object.fromEntries(Object.entries(prompts).map(([k, v]) => [k, limpio(v)]).filter(([, v]) => v));
  const conTexto = Boolean(tipo) && Object.keys(respuestas).length > 0;
  const ts = ahora.toISOString();
  return {
    id: ts, ts,
    type: conTexto ? tipo : "mochi",
    prompts: conTexto ? respuestas : {},
    emocion,
    ...(emocion === "otra" ? { emocionTexto: palabra } : {}),
    keepOnlyConclusion: Boolean(soloConclusion && conTexto && conclusionDe(tipo, respuestas)),
  };
}
