// Lógica del campo de las gracias: frase, color de cada flor y campo por mes.
import { agruparPorMes, fechaMomento, ordenarMomentos } from "./momentos";

// Cualidades que se reconocen en la pareja. Cada una tiene su flor.
export const CUALIDADES = [
  { id: "paciencia", label: "Paciencia", color: "amarilla", bg: "#ffe9a8", ink: "#6d4b00" },
  { id: "esfuerzo", label: "Esfuerzo", color: "azul", bg: "#d6e5ff", ink: "#2f4d8a" },
  { id: "consideracion", label: "Consideración", color: "coral", bg: "#ffd9cb", ink: "#8a3216" },
];

// Ya no se pueden elegir, pero las gracias guardadas con ellas conservan su flor y su nombre
const CUALIDADES_DE_ANTES = [
  { id: "humor", label: "Humor", color: "coral", bg: "#ffd9cb", ink: "#8a3216" },
  { id: "ternura", label: "Ternura", color: "rosa", bg: "#ffdbe6", ink: "#963058" },
  { id: "apoyo", label: "Apoyo", color: "lila", bg: "#e5d9fa", ink: "#54359a" },
];

export const IDEAS_GRACIAS = ["escucharme", "hacerme reír", "echarme la mano"];

export const TEXTO_MAX = 280;

export const cualidadDe = (id) => [...CUALIDADES, ...CUALIDADES_DE_ANTES].find(c => c.id === id) || null;

// Las gracias de antes no traen cualidad: son rosas
export const florDe = (g) => {
  const c = cualidadDe(g?.cualidad);
  return { color: c?.color || "rosa", cualidad: c?.id || null };
};

// La persona completa "Gracias por…"; si lo vuelve a escribir, no se repite
export const textoGracias = (texto = "") => {
  const resto = texto.trim().replace(/^gracias\s+por(?=$|[\s….:])[\s….:]*/i, "").trim();
  return resto ? `Gracias por ${resto}` : "";
};

export const esMia = (g, user, miNombre) => {
  if (user?.uid && g?.authorUid) return g.authorUid === user.uid;
  return Boolean(g?.authorName && g.authorName === miNombre);
};

// Un campo por mes, del más nuevo al más viejo. El de este mes siempre está.
export const campoPorMes = (gracias = [], hoy = new Date()) => {
  const anio = String(hoy.getFullYear());
  const claveHoy = `${hoy.getFullYear()}-${hoy.getMonth()}`;
  const grupos = agruparPorMes(gracias);
  if (!grupos.some(g => g.clave === claveHoy)) {
    const [vacio] = agruparPorMes([{ time: hoy.toISOString() }]);
    grupos.unshift({ ...vacio, items: [] });
  }
  return grupos.map(g => ({ ...g, titulo: g.titulo.replace(` ${anio}`, "") }));
};

export const POR_PAGINA = 9;

export const paginas = (lista) => {
  const r = [];
  for (let i = 0; i < lista.length; i += POR_PAGINA) r.push(lista.slice(i, i + POR_PAGINA));
  return r.length ? r : [[]];
};

// ── Flores del Jardín: una por cada gracias, de quien sea de los dos ──
// Cada flor conserva su lugar. Al llenarse, la nueva ocupa el de la más vieja (que sigue en Gratitud).
export const floresJardin = (gracias, lugares) => {
  const viejasPrimero = ordenarMomentos(gracias || []).reverse()
    .map((g, i) => ({ id: g.id, lugar: i % lugares, color: florDe(g).color, t: fechaMomento(g)?.getTime() || 0 }));
  return viejasPrimero.slice(-lugares);
};

// Las que faltan por ver brotar. `visto` es la última que ya se vio: al confirmarla el servidor
// le cambia la hora, por eso también se compara el id.
export const porBrotar = (flores, visto) => flores.filter(f => f.t > visto.t && f.id !== visto.id);
