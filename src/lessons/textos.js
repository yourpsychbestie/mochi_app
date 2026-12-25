// Constantes compartidas por todas las semillas de "Los 5 Lenguajes del Amor".

// Texto que falta escribir. Una ReasonCard con TODO_TEXTO se salta.
export const TODO_TEXTO = "TODO_TEXTO";

// Ilustraciones de los pandas (assets de la autora). Si falta un archivo,
// PandaArt muestra un placeholder del mismo tamaño con el nombre del archivo.
export const IMG = {
  corazon: { src: "/lessons/lenguajes/pandas_corazon.png", w: 310, h: 195 },
  sentados: { src: "/lessons/lenguajes/pandas_sentados.png", w: 290, h: 205 },
  abrazo: { src: "/lessons/lenguajes/pandas_abrazo.png", w: 240, h: 190 },
  te: { src: "/lessons/lenguajes/pandas_te.png", w: 310, h: 200 },
};

// Chips "¿Cuándo?" compartidos por los planes y retos con fecha
export const CUANDO = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este fin" },
  { id: "esta_semana", label: "Esta semana" },
];

// Respuestas de "¿Cuándo fue la última vez…?"
export const ULTIMA_VEZ = [
  { id: "esta_semana", label: "Esta semana" },
  { id: "este_mes", label: "Este mes" },
  { id: "hace_meses", label: "Hace meses" },
  { id: "no_recuerdo", label: "No me acuerdo" },
];
export const esReciente = v => v === "esta_semana" || v === "este_mes";

// APROBADO: instrucciones que se repiten en las semillas no.11 a no.14
export const GUIA_REFLEXIONEN = "Por ahora solo léelas. Al terminar, vuelve a abrir esta semilla: aquí van a estar para platicarlas juntos.";
export const AYUDA_MISION = "Una misión es algo pequeño para hacer en la vida real. Se guarda en tu rutina, en la pestaña Raíces.";
