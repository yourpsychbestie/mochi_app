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

// ─── HÁBITOS QUE VIENEN DE UNA SEMILLA ────────────────
// La conclusión de una semilla entra a "Nosotros" como hábito propio con fecha de caducidad.
// Forma: { id, texto, icon, color, para, semilla: { id, etiqueta }, hasta: "AAAA-MM-DD" }
// Al llegar `hasta`, la rutina pregunta qué hacer: seguir / soltar / volverlo acuerdo.
export const DIAS_HABITO_SEMILLA = 14;

const sumarDias = (fecha, n) => {
  const d = new Date(`${fecha}T12:00:00`);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const crearHabitoSemilla = ({ semillaId, etiqueta, habito }, fecha) => ({
  id: `s_${semillaId}`,
  texto: habito.texto,
  icon: habito.icon,
  color: habito.color,
  para: habito.para || "juntos",
  ...(habito.detalle ? { detalle: habito.detalle } : {}), // segundo renglón en la rutina (Semilla no.2)
  ...(habito.sinAcuerdo ? { sinAcuerdo: true } : {}), // al vencer no se ofrece volverlo acuerdo
  semilla: { id: semillaId, etiqueta },
  hasta: sumarDias(fecha, habito.dias || DIAS_HABITO_SEMILLA),
});

// Lo agrega (o lo renueva si ya estaba) y lo deja seleccionado, aunque la rutina esté llena:
// es temporal y viene de algo que decidieron en la semilla.
export const agregarHabitoSemilla = (data, h) => {
  const base = { ...RAICES_VACIO, ...(data || {}) };
  const custom = [...(base.custom || []).filter(c => c.id !== h.id), h];
  const seleccion = (base.seleccion || []).includes(h.id) ? base.seleccion : [...(base.seleccion || []), h.id];
  return { ...base, custom, seleccion };
};

export const diasRestantes = (h, fecha) => {
  if (!h?.hasta) return null;
  const ms = new Date(`${h.hasta}T12:00:00`) - new Date(`${fecha}T12:00:00`);
  return Math.max(0, Math.round(ms / 86400000));
};

export const habitoVencido = (h, fecha) => !!h?.hasta && h.hasta <= fecha;

// decision: "seguir" → hábito normal (sin caducidad ni etiqueta); "soltar" o "acuerdo" → sale de la rutina
export const decidirHabitoSemilla = (data, id, decision) => {
  const base = { ...RAICES_VACIO, ...(data || {}) };
  if (decision === "seguir") {
    const custom = (base.custom || []).map(c => {
      if (c.id !== id) return c;
      const { semilla, hasta, ...resto } = c;
      return resto;
    });
    return { ...base, custom };
  }
  return {
    ...base,
    custom: (base.custom || []).filter(c => c.id !== id),
    seleccion: (base.seleccion || []).filter(x => x !== id),
  };
};
