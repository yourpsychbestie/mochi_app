// Lógica del tendedero de momentos: fechas, agrupación por mes, racha semanal,
// "un día como hoy" y corazones de la pareja.

export const STICKERS_MOMENTO = [
  { id: "comida", emoji: "🌮", label: "Comida", bg: "#ffd7a8" },
  { id: "risa", emoji: "😂", label: "Risa", bg: "#fde6a2" },
  { id: "primera", emoji: "✨", label: "Primera vez", bg: "#d9c8f0" },
  { id: "salida", emoji: "🧳", label: "Aventura", bg: "#c9e4b4" },
  { id: "logro", emoji: "🏆", label: "Logro", bg: "#cfe0fa" },
  { id: "casa", emoji: "🛋️", label: "Día normal", bg: "#f6c6d4" },
];

export const SENTIMIENTOS_MOMENTO = [
  { id: "risa", emoji: "😂", label: "Muertos de risa" },
  { id: "apapachados", emoji: "🥰", label: "Apapachados" },
  { id: "sorprendidos", emoji: "😮", label: "Sorprendidos" },
  { id: "paz", emoji: "😌", label: "En paz" },
  { id: "orgullosos", emoji: "🥹", label: "Orgullosos" },
  { id: "emocionados", emoji: "🤩", label: "Emocionados" },
];

export const IDEAS_MOMENTO = [
  { sticker: "risa", texto: "Algo que nos dio mucha risa" },
  { sticker: "comida", texto: "Una comida que no olvidamos" },
  { sticker: "primera", texto: "Una primera vez juntos" },
  { sticker: "casa", texto: "Un día normal pero bonito" },
  { sticker: "logro", texto: "Algo que logramos" },
  { sticker: "salida", texto: "Una salida o viajecito" },
];

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

export const fechaMomento = (m) => {
  if (m?.createdAt?.toDate) return m.createdAt.toDate();
  if (m?.createdAt?.seconds) return new Date(m.createdAt.seconds * 1000);
  if (m?.time) return new Date(m.time);
  if (typeof m?.id === "number") return new Date(m.id);
  return null;
};

export const stickerDe = (m, i = 0) => {
  const s = STICKERS_MOMENTO.find(x => x.id === m?.sticker);
  if (s) return s;
  // Momentos viejos (sin sticker): brillito con un color que va rotando
  return { id: "viejo", emoji: "✨", label: "", bg: STICKERS_MOMENTO[i % STICKERS_MOMENTO.length].bg };
};

export const ordenarMomentos = (momentos = []) =>
  [...momentos].sort((a, b) => (fechaMomento(b)?.getTime() || 0) - (fechaMomento(a)?.getTime() || 0));

// [{ clave: "2026-11", titulo: "Diciembre 2026", items: [...] }] del más nuevo al más viejo
export const agruparPorMes = (momentos = []) => {
  const grupos = [];
  for (const m of ordenarMomentos(momentos)) {
    const f = fechaMomento(m);
    const clave = f ? `${f.getFullYear()}-${f.getMonth()}` : "sin-fecha";
    let g = grupos.find(x => x.clave === clave);
    if (!g) {
      const titulo = f ? `${MESES[f.getMonth()][0].toUpperCase()}${MESES[f.getMonth()].slice(1)} ${f.getFullYear()}` : "Hace tiempo";
      g = { clave, titulo, items: [] };
      grupos.push(g);
    }
    g.items.push(m);
  }
  return grupos;
};

export const momentosDelMes = (momentos = [], hoy = new Date()) =>
  momentos.filter(m => {
    const f = fechaMomento(m);
    return f && f.getFullYear() === hoy.getFullYear() && f.getMonth() === hoy.getMonth();
  }).length;

// Lunes de la semana de la fecha, como número de día para comparar semanas
const inicioSemana = (d) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dia = (x.getDay() + 6) % 7; // lunes = 0
  x.setDate(x.getDate() - dia);
  return Math.round(x.getTime() / 86400000);
};

// Semanas seguidas (hasta esta o la pasada) con al menos un momento guardado
export const semanasSeguidas = (momentos = [], hoy = new Date()) => {
  const semanas = new Set(momentos.map(fechaMomento).filter(Boolean).map(inicioSemana));
  let actual = inicioSemana(hoy);
  if (!semanas.has(actual)) actual -= 7; // esta semana todavía no cuenta en contra
  let n = 0;
  while (semanas.has(actual)) { n++; actual -= 7; }
  return n;
};

// Un momento de este mismo día en años pasados; si no hay, uno de hace más de 30 días
export const momentoParaRevivir = (momentos = [], hoy = new Date()) => {
  const conFecha = ordenarMomentos(momentos).filter(m => fechaMomento(m));
  const aniversario = conFecha.find(m => {
    const f = fechaMomento(m);
    return f.getFullYear() < hoy.getFullYear() && f.getMonth() === hoy.getMonth() && f.getDate() === hoy.getDate();
  });
  if (aniversario) {
    const anios = hoy.getFullYear() - fechaMomento(aniversario).getFullYear();
    return { momento: aniversario, etiqueta: `UN DÍA COMO HOY, HACE ${anios} AÑO${anios === 1 ? "" : "S"}` };
  }
  const viejos = conFecha.filter(m => (hoy - fechaMomento(m)) > 30 * 86400000);
  if (!viejos.length) return null;
  // Cambia cada día, pero es el mismo durante todo el día
  const diaDelAnio = Math.floor((hoy - new Date(hoy.getFullYear(), 0, 0)) / 86400000);
  return { momento: viejos[diaDelAnio % viejos.length], etiqueta: "¿SE ACUERDAN DE ESTE?" };
};

export const contarCorazones = (m) => Object.values(m?.hearts || {}).filter(Boolean).length;
export const leDiCorazon = (m, uid) => Boolean(uid && m?.hearts?.[uid]);
