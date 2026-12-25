// RAÍCES — hábitos diarios que alimentan la relación.
// "yo": lo que cuido de mí y de la convivencia (privado, la pareja nunca lo ve).
// "nosotros": acciones que hago yo por la relación: para mi pareja ("ti") o para pasar tiempo juntos ("juntos"); se comparte.

export const RAICES_ICON = (name) => `/raices/iconos/${name}.webp`;

export const RAICES_AREAS = {
  yo: [
    { id: "cuerpo", label: "Mi cuerpo" },
    { id: "casa", label: "Mis cosas" },
    { id: "respeto", label: "Mi palabra" },
    { id: "calma", label: "Mi calma" },
  ],
  nosotros: [
    { id: "carino", label: "Cariño" },
    { id: "detalles", label: "Detalles" },
    { id: "juntos", label: "Tiempo juntos" },
  ],
};

// Criterio: todo hábito debe poder hacerse gratis, en cualquier casa, con cualquier horario
// y aunque la pareja no viva junta o esté a distancia. Nada que dependa de comprar,
// de tener mascota, plantas, cocina propia o de dormir en el mismo lugar.
export const RAICES_HABITOS = {
  yo: [
    { id: "y_ducha", area: "cuerpo", icon: "ducha", texto: "Cuidar mi higiene" },
    { id: "y_dientes", area: "cuerpo", icon: "cepillo", texto: "Lavarme los dientes" },
    { id: "y_dormir", area: "cuerpo", icon: "luna", texto: "Descansar lo que necesito" },
    { id: "y_moverme", area: "cuerpo", icon: "caminar", texto: "Moverme un rato" },
    { id: "y_ropa", area: "casa", icon: "canasta", texto: "Dejar mi ropa en su lugar" },
    { id: "y_recoger", area: "casa", icon: "casa", texto: "Recoger lo que usé" },
    { id: "y_platos", area: "casa", icon: "platos", texto: "Lavar lo que ensucié" },
    { id: "y_parte", area: "casa", icon: "olla", texto: "Hacer mi parte en casa" },
    { id: "y_avisar", area: "respeto", icon: "reloj-corazon", texto: "Avisar si cambian mis planes" },
    { id: "y_cumplir", area: "respeto", icon: "estrella", texto: "Cumplir lo que dije" },
    { id: "y_celular", area: "respeto", icon: "celular-tachado", texto: "Comer sin ver el celular" },
    { id: "y_pausa", area: "calma", icon: "taza", texto: "Darme un momento de calma" },
    { id: "y_desquite", area: "calma", icon: "curita-corazon", texto: "No desquitarme si tuve mal día" },
    { id: "y_gusto", area: "calma", icon: "musica", texto: "Hacer algo pequeño que me guste" },
    { id: "y_leer", area: "calma", icon: "libros", texto: "Aprender algo nuevo" },
  ],
  // `recibes`: cómo lo lee la persona a quien va dirigido ("Hoy Dani te dedicó")
  nosotros: [
    { id: "n_admiro", area: "carino", para: "ti", icon: "burbuja-corazon", texto: "Decirle algo que admiro", recibes: "Decirte algo que admira de ti" },
    { id: "n_gracias", area: "carino", para: "ti", icon: "maceta", texto: "Agradecerle algo concreto", recibes: "Agradecerte algo concreto" },
    { id: "n_comoTeFue", area: "carino", para: "ti", icon: "taza", texto: "Preguntarle cómo le fue", recibes: "Preguntarte cómo te fue" },
    { id: "n_necesitas", area: "carino", para: "ti", icon: "manos-juntas", texto: "Preguntarle si necesita algo", recibes: "Preguntarte si necesitas algo" },
    { id: "n_perdon", area: "carino", para: "ti", icon: "curita-corazon", texto: "Pedir perdón si me pasé", recibes: "Pedirte perdón si se pasó" },
    { id: "n_mensaje", area: "detalles", para: "ti", icon: "sobre-corazon", texto: "Dejarle un mensaje bonito", recibes: "Dejarte un mensaje bonito" },
    { id: "n_detallito", area: "detalles", para: "ti", icon: "regalo", texto: "Ayudarle sin que lo pida", recibes: "Ayudarte sin que lo pidas" },
    { id: "n_animar", area: "detalles", para: "ti", icon: "estrella", texto: "Animarle en algo que le importa", recibes: "Animarte en algo que te importa" },
    { id: "n_abrazo", area: "juntos", para: "juntos", icon: "abrazo", texto: "Darle cariño: abrazo o llamada", recibes: "Darte cariño: abrazo o llamada" },
    { id: "n_rato", area: "juntos", para: "juntos", icon: "reloj-corazon", texto: "Dedicarle un rato de atención", recibes: "Dedicarte un rato de atención" },
    { id: "n_buenasNoches", area: "juntos", para: "juntos", icon: "luna", texto: "Darle las buenas noches", recibes: "Darte las buenas noches" },
    { id: "n_jugar", area: "juntos", para: "juntos", icon: "control", texto: "Invitarle a jugar o hacerle reír", recibes: "Invitarte a jugar o hacerte reír" },
    { id: "n_cancion", area: "juntos", para: "juntos", icon: "musica", texto: "Compartirle una canción", recibes: "Compartirte una canción" },
    { id: "n_tierno", area: "juntos", para: "juntos", icon: "gato", texto: "Hacerle algo tierno o chistoso", recibes: "Hacerte algo tierno o chistoso" },
    { id: "n_planear", area: "juntos", para: "juntos", icon: "casa", texto: "Proponerle un plan", recibes: "Proponerte un plan" },
  ],
};

// Íconos y colores para crear un hábito propio
export const RAICES_CUSTOM_ICONS = ["maceta", "taza", "musica", "gato", "libros", "sarten", "caminar", "luna", "sobre-corazon", "control", "canasta", "estrella",
  "abrazo", "burbuja-corazon", "manos-juntas", "regalo", "curita-corazon", "reloj-corazon", "casa", "olla", "platos", "ducha", "cepillo", "celular-tachado"];
export const RAICES_CUSTOM_COLORS = ["#dccdf5", "#cfe8da", "#f8cfe0", "#fbdcc0"];

export const RAICES_MAX = 8;
export const RAICES_TEXTO_MAX = 40;
