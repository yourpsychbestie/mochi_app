// Lógica del tendedero de momentos: fechas, agrupación por mes, racha semanal,
// "un día como hoy" y corazones de la pareja.

// Lo que se ve en la polaroid cuando no hay foto
export const ADORNOS_MOMENTO = [
  { id: "brillito", emoji: "✨", bg: "#d9c8f0" },
  { id: "corazon", emoji: "💗", bg: "#ffe0ea" },
];

export const IDEAS_MOMENTO = [
  "Algo que nos dio mucha risa",
  "Una comida que no olvidamos",
  "Una primera vez juntos",
  "Un día normal pero bonito",
  "Algo que logramos",
  "Una salida o viajecito",
];

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

export const fechaMomento = (m) => {
  if (m?.createdAt?.toDate) return m.createdAt.toDate();
  if (m?.createdAt?.seconds) return new Date(m.createdAt.seconds * 1000);
  if (m?.time) return new Date(m.time);
  if (typeof m?.id === "number") return new Date(m.id);
  return null;
};

export const adornoAlAzar = () => ADORNOS_MOMENTO[Math.floor(Math.random() * ADORNOS_MOMENTO.length)].id;

// Los momentos de antes no traen adorno: les toca uno fijo según su id
export const adornoDe = (m) => {
  const guardado = ADORNOS_MOMENTO.find(a => a.id === m?.adorno);
  if (guardado) return guardado;
  const suma = [...String(m?.id ?? "")].reduce((n, c) => n + c.charCodeAt(0), 0);
  return ADORNOS_MOMENTO[suma % ADORNOS_MOMENTO.length];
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
