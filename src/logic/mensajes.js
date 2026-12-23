// Mensajes de amor: intenciones, inicios para completar y tamaño de letra del tendedero.

// PROPUESTO: los inicios piden un detalle concreto; lo específico alimenta el cariño
// y la admiración (Gottman) mejor que un elogio general.
export const INTENCIONES = [
  { id: "pense", label: "Pensé en ti", bg: "#ffd968", ink: "#5e4708", inicios: ["Vi esto y casi te marco:", "Hoy sonó nuestra canción y"] },
  { id: "encantas", label: "Me encantas", bg: "#ffb3c9", ink: "#7a2848", inicios: ["Me traes en las nubes desde que", "Nadie como tú para", "Me encanta cuando"] },
  { id: "extrano", label: "Te extraño", bg: "#c9b2f2", ink: "#4a2f86", inicios: ["Hoy me hiciste falta justo cuando", "Ya quiero verte para"] },
  { id: "risa", label: "Qué risa contigo", bg: "#ffab8c", ink: "#74290f", inicios: ["Todavía me estoy riendo de cuando", "Solo a ti se te ocurre"] },
  { id: "puedes", label: "Tú puedes", bg: "#b5e09a", ink: "#2f5a22", inicios: ["Hoy te toca algo difícil y sé que puedes porque", "Me acuerdo de cuando lograste"] },
];

const SIN_INTENCION = { id: null, label: "", bg: "#fffaf0", ink: "#6b5a87", inicios: ["Te quería decir que", "Hoy me acordé de cuando"] };

export const MENSAJE_MAX = 140;
export const POR_CUERDA = 4;

// Los mensajes de antes no traen intención: van en crema y sin etiqueta
export const intencionDe = (id) => INTENCIONES.find(i => i.id === id) || SIN_INTENCION;

const TODOS_INICIOS = new Set([...INTENCIONES, SIN_INTENCION].flatMap(i => i.inicios));

// Un inicio sin completar todavía no es un mensaje
export const esSoloInicio = (texto = "") => TODOS_INICIOS.has(texto.trim());

// Los inicios solo se ofrecen cuando tocarlos no borra nada escrito por la persona
export const ofreceInicios = (texto = "") => !texto.trim() || esSoloInicio(texto);

export const mensajeListo = (texto = "") => Boolean(texto.trim()) && !esSoloInicio(texto) && texto.trim().length <= MENSAJE_MAX;

// Mientras más corto, más grande. Los de antes podían ser más largos que ahora.
export const tamanoLetra = (texto = "") => {
  const n = texto.length;
  if (n <= 35) return 34;
  if (n <= 80) return 28;
  if (n <= MENSAJE_MAX) return 23;
  return 19;
};

export const cuerdas = (lista = []) => {
  const r = [];
  for (let i = 0; i < lista.length; i += POR_CUERDA) r.push(lista.slice(i, i + POR_CUERDA));
  return r;
};

export const fechaMensaje = (time, { hora = false, hoy = new Date() } = {}) => {
  const f = new Date(time || NaN);
  if (Number.isNaN(f.getTime())) return "";
  const dia = f.toDateString() === hoy.toDateString()
    ? "Hoy"
    : f.toLocaleDateString("es-MX", { day: "numeric", month: "short", ...(f.getFullYear() !== hoy.getFullYear() ? { year: "numeric" } : {}) });
  return hora ? `${dia}, ${f.toLocaleTimeString("es-MX", { hour: "numeric", minute: "2-digit", hour12: true })}` : dia;
};
