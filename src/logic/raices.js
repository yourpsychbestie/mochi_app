import { RAICES_HABITOS } from "../content/raices";

// Forma de los datos de un modo ("yo" o "nosotros"):
// { seleccion: [ids], custom: [{id, texto, icon, color, para?}], dias: {fecha: [ids]}, premiados: {fecha: [ids]}, notados: {fecha: [ids]} }

export const RAICES_VACIO = { seleccion: [], custom: [], dias: {}, premiados: {} };

// Cuántos hábitos al día riegan el jardín (para no inflar el agua)
export const RAICES_PREMIOS_DIA = 6;

export const catalogoRaices = (modo, data) => [
  ...(RAICES_HABITOS[modo] || []),
  ...((data?.custom || []).map(c => ({ ...c, area: "propio", propio: true }))),
];

export const rutinaRaices = (modo, data) => {
  const porId = Object.fromEntries(catalogoRaices(modo, data).map(h => [h.id, h]));
  return (data?.seleccion || []).map(id => porId[id]).filter(Boolean);
};

export const marcadosRaices = (data, fecha) => data?.dias?.[fecha] || [];

// Marca o desmarca un hábito. Solo la primera vez del día de cada hábito da premio,
// y con un tope diario compartido entre "yo" y "nosotros" (premiadosHoyTotal).
export const toggleRaiz = (data, id, fecha, premiadosHoyTotal = 0) => {
  const base = { ...RAICES_VACIO, ...(data || {}) };
  const hoy = base.dias[fecha] || [];
  const marcado = !hoy.includes(id);
  const dias = { ...base.dias, [fecha]: marcado ? [...hoy, id] : hoy.filter(x => x !== id) };
  const premiadosHoy = base.premiados[fecha] || [];
  const premio = marcado && !premiadosHoy.includes(id) && premiadosHoyTotal < RAICES_PREMIOS_DIA;
  const premiados = premio ? { ...base.premiados, [fecha]: [...premiadosHoy, id] } : base.premiados;
  return { data: { ...base, dias, premiados }, marcado, premio };
};

// Días de este mes con al menos un hábito marcado. No se reinicia si se falta un día.
export const diasCuidando = (data, fecha) => {
  const mes = fecha.slice(0, 7);
  return Object.entries(data?.dias || {}).filter(([d, ids]) => d.startsWith(mes) && ids.length > 0).length;
};

export const mensajeRaices = (hechos, total) => {
  if (total === 0 || hechos === 0) return "Hoy puedes empezar con una sola cosa.";
  if (hechos >= total) return "Tu jardín está feliz hoy 🌸";
  return "Vas muy bien 🌱";
};
