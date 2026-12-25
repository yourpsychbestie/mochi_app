// Tarjeta "Hoy" del Jardín. Textos aprobados por Johana el 25 dic 2026.
// {pareja} = nombre de la pareja, o "tu pareja" si todavía no se une.

// Lo que se hace en cada semilla, en una línea. Clave: id de la semilla, o de la lección si aún es de las viejas.
export const HOY_SEMILLAS = {
  palabras_afirmacion: "Dile a {pareja} algo que te encanta",
  semilla2: "Aparten un rato sin celular",
  semilla3: "Planea un detalle para {pareja}",
  semilla4: "Descubre cómo ayudar a {pareja}",
  semilla5: "Descubre qué contacto te gusta",
  semilla6: "Descubre qué te da calma",
  semilla7: "Nota cuando {pareja} te busca",
  semilla8: "Suma cariño a su día",
  semilla9: "Elige un gesto para cada día",
  semilla10: "Revisa lo que piensas antes de reaccionar",
  semilla11: "Haz lugar a lo que sientes",
  semilla12: "Aprende a calmar el enojo",
  semilla13: "Pide lo que necesitas sin pelear",
  semilla14: "Aprende a abrirte con confianza",
  semilla15: "Aprende a acompañar un mal día",
  de_escalation: "Nota las señales antes de una pelea",
  four_horsemen: "Conoce lo que lastima al discutir",
  repair_attempts: "Aprende a volver después de pelear",
  emotional_flooding: "Haz una pausa cuando algo te rebasa",
};

const RATO = "Un ratito, en persona o por llamada";
const DETALLE = "Un detalle chiquito";
// Los hábitos de Nosotros, dichos como invitación. Los propios y los de semillas usan su mismo texto.
export const HOY_HABITOS = {
  n_admiro: ["Dile a {pareja} algo que admiras", RATO],
  n_gracias: ["Agradécele a {pareja} algo concreto", RATO],
  n_comoTeFue: ["Pregúntale a {pareja} cómo le fue", RATO],
  n_necesitas: ["Pregúntale a {pareja} si necesita algo", RATO],
  n_perdon: ["Pide perdón si algo te salió mal", RATO],
  n_mensaje: ["Déjale a {pareja} un mensaje bonito", DETALLE],
  n_detallito: ["Ayuda a {pareja} sin que lo pida", DETALLE],
  n_animar: ["Anima a {pareja} en algo que le importa", RATO],
  n_abrazo: ["Dale cariño a {pareja}: abrazo o llamada", DETALLE],
  n_rato: ["Dedícale a {pareja} un rato de atención", RATO],
  n_buenasNoches: ["Dale las buenas noches a {pareja}", DETALLE],
  n_jugar: ["Haz reír a {pareja}", RATO],
  n_cancion: ["Compártele a {pareja} una canción", DETALLE],
  n_tierno: ["Haz algo tierno para {pareja}", DETALLE],
  n_planear: ["Propón un plan a {pareja}", DETALLE],
};

// Para quien todavía no arma su rutina de Nosotros
export const HABITOS_SIN_RUTINA = ["n_comoTeFue", "n_gracias", "n_cancion", "n_admiro", "n_buenasNoches", "n_animar", "n_mensaje"];

// Aprobado por Johana el 25 dic 2026: "Hoy" cuando la otra persona salió del jardín. Nada para la pareja, solo para quien se queda.
// Hábitos suaves de "Yo"; fuera los de higiene y casa, que ahí suenan a regaño.
export const HOY_SOLO = {
  habitos: {
    y_pausa: ["Date un momento de calma", "Unos minutos para respirar"],
    y_gusto: ["Haz algo que te guste", "Aunque sea pequeño"],
    y_moverme: ["Mueve tu cuerpo un rato", "Caminar también cuenta"],
    y_dormir: ["Descansa lo que necesitas", "Hoy puedes ir más despacio"],
    y_leer: ["Aprende algo nuevo", "Lo que te dé curiosidad"],
  },
  diario: { titulo: "Escribe cómo te sientes", sub: "En tu diario privado", boton: "Escribir" },
  listo: { sub: "Hiciste algo por ti. Nos vemos mañana." },
};

export const HOY = {
  etiqueta: "Hoy",
  habito: { sub: RATO, boton: "Ya lo hice" },
  semilla: { sub: "Una lección corta", subPareja: "{pareja} ya la hizo. Te toca", boton: "Empezar" },
  conoce: { titulo: "Una pregunta para conocerse mejor", sub: "Un par de minutos", tituloPareja: "{pareja} ya contestó. Te toca", subPareja: "Una pregunta para conocerse mejor", boton: "Contestar" },
  acuerdo: { titulo: "Piensa en un acuerdo para los dos", sub: "Escribe tu parte", tituloPareja: "{pareja} ya escribió su parte", subPareja: "Falta la tuya", boton: "Empezar" },
  negociar: { titulo: "Revisa el acuerdo que tienen pendiente", sub: "Te toca a ti", boton: "Ver acuerdo" },
  listo: { titulo: "Listo por hoy", subHabito: "Regaste su jardín. Nos vemos mañana.", sub: "Diste un paso por los dos. Nos vemos mañana.", mas: "Quiero hacer algo más" },
  invitar: { falta: "Falta {pareja}", boton: "Invitar" },
  decorar: "Decorar",
  juegos: "Juegos",
  tests: "Tests",
};
