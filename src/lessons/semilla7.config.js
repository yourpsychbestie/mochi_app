// Semilla no.7: "Golondrinas en tu ventana" (los "bids" de John Gottman; en la app les decimos "llamaditos").
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla7-todas.png
// PROPUESTO = texto escrito por Claude que no estaba en el diseño, pendiente de su revisión.
// La versión anterior está en semilla7Anterior.config.js (misiones que ya estaban en curso).
//
// Base: voltear hacia los intentos chiquitos de conexión de la pareja (Gottman y Driver, 2005) y un hábito con un
// momento concreto del día (Gollwitzer y Sheeran, 2006). El juego no califica: la que no se atiende vuelve a pasar.
//
// Privacidad:
//   - COMPARTIBLE (se ve cuando los dos terminan): comoHagoOfertas y otraOferta. Conservan su nombre viejo para que
//     las parejas donde alguien terminó la versión anterior también las puedan ver.
//   - PRIVADO: lo que contestó en el juego, el aviso que armó y su hábito.
import { textoListo, primeraFalta } from "../logic/leccionFlow";
import { avisoArmado, estadoNido, habitoElegido, porDescubrir, retomarAnterior, siguienteGolondrina } from "../logic/golondrinas";

const DIAS = 14;

const DESCUBRIR = {
  tipo: "descubrir",
  pieza: "descubrir",
  titulo: "¿Qué trae la golondrina?",
  subtitulo: "Lo que dice tu pareja puede traer escondido algo que necesita. Toca cada golondrina para verlo.",
  dice: "Tu pareja dice:",
  necesita: "Quizá necesita:",
  toca: "Toca para ver",
  tarjetas: [
    { id: "meme", frase: "“¡Mira este meme!”", necesidad: "Reírse contigo" },
    { id: "pesado", frase: "“Hoy estuvo pesado”", necesidad: "Desahogarse contigo" },
    { id: "comiste", frase: "“¿Ya comiste?”", necesidad: "Saber que estás bien" }, // PROPUESTO: la necesidad
  ],
  nota: "No tienes que adivinar siempre. Basta con notar que algo viene en camino.",
  boton: r => { const n = porDescubrir(DESCUBRIR, r); return n ? `Te falta${n > 1 ? "n" : ""} ${n} por descubrir` : "Llenar el nido"; }, // PROPUESTO: "Llenar el nido"
  lista: r => !porDescubrir(DESCUBRIR, r),
  siguiente: "nido",
};

// `alNido`: voltear y avisar cuentan igual. La que no se atiende da otra vuelta, sin regaño.
// PROPUESTO: todo menos la golondrina del meme y su primera respuesta
const NIDO = {
  tipo: "nido",
  pieza: "nido",
  campo: "nido",
  titulo: "{pareja} te busca",
  subtitulo: "Cada golondrina trae un llamadito: algo chiquito que {pareja} dice para sentirse cerca de ti.",
  dice: "{pareja} dice:",
  hace: "{pareja} hace esto:",
  bandeja: "¿Qué haces?",
  ayuda: "Toca una respuesta. Si le haces caso, la golondrina vuela al nido: llénalo con las cinco",
  golondrinas: [
    { id: "meme", texto: "¡Mira este meme!", opciones: [
      { id: "ver", label: "“¿A ver? Enséñame”", alNido: true, retro: "¡Al nido! Voltear tantito ya le dice: “aquí estoy”" },
      { id: "cinco", label: "“Dame 5 minutos y lo veo”", alNido: true, retro: "¡Al nido! Decir cuándo vuelves también cuenta" },
      { id: "aja", label: "“Ajá”, y sigo en mi cel", retro: "Se fue volando. No pasa nada, al rato vuelve a pasar" },
    ] },
    { id: "pesado", texto: "Hoy estuvo pesado", opciones: [
      { id: "peor", label: "“Uy, lo mío estuvo peor”", retro: "Se fue volando. Quizá primero quería que le escucharas. Al rato vuelve" },
      { id: "cuentame", label: "“¿Qué pasó? Cuéntame”", alNido: true, retro: "¡Al nido! Preguntar le dice: “me importa cómo estás”" },
      { id: "cena", label: "“Termino esto y me cuentas todo”", alNido: true, retro: "¡Al nido! Sabe que sí le vas a escuchar" },
    ] },
    { id: "comiste", texto: "¿Ya comiste?", opciones: [
      { id: "y_tu", label: "“Sí, ¿y tú? ¿Qué comiste?”", alNido: true, retro: "¡Al nido! Le regresaste la pregunta y ya están platicando" },
      { id: "visto", label: "Lo leo y no contesto", retro: "Se fue volando. A veces se nos pasa. Al rato vuelve" },
      { id: "rato", label: "“Todavía no. Al rato te marco”", alNido: true, retro: "¡Al nido! Un mensajito corto también le acompaña" },
    ] },
    { id: "cielo", texto: "¡Mira qué bonito cielo!", opciones: [
      { id: "foto", label: "“Tómale foto y ahorita la veo”", alNido: true, retro: "¡Al nido! No pudiste ir, pero sí le hiciste caso" },
      { id: "mil", label: "“Es el mismo de siempre”", retro: "Se fue volando. Quería compartir un ratito contigo. Al rato vuelve" },
      { id: "asomo", label: "Me asomo y lo vemos", alNido: true, retro: "¡Al nido! Un minuto mirando lo mismo también les acerca" },
    ] },
    // No todos los llamaditos son palabras
    { id: "suspiro", hace: true, texto: "Suspira fuerte", opciones: [
      { id: "nada", label: "Hago como que no oí", retro: "Se fue volando. Hay llamaditos sin palabras. Al rato vuelve" },
      { id: "todo_bien", label: "“¿Todo bien? Aquí estoy”", alNido: true, retro: "¡Al nido! Notaste un llamadito sin palabras" },
      { id: "voy", label: "“Dame tantito y voy contigo”", alNido: true, retro: "¡Al nido! Ya sabe que le oíste" },
    ] },
  ],
  boton: r => (estadoNido(NIDO, r).lleno ? "¡Nido lleno! Seguir" : "Siguiente golondrina"),
  lista: r => !!estadoNido(NIDO, r).elegida,
  pendiente: () => "Toca una respuesta", // APROBADO 25 dic 2026
  avanzar: r => siguienteGolondrina(NIDO, r), // mientras falten golondrinas se queda en esta pantalla
  siguiente: "llamaditos",
};

const LLAMADITOS = {
  tipo: "llamaditos",
  pieza: "llamaditos",
  campo: "comoHagoOfertas",
  max: 3,
  titulo: "¿Cómo buscas tú?",
  subtitulo: "Tú también mandas llamaditos. Elige hasta 3 cosas que haces cuando quieres sentir cerca a tu pareja.",
  opciones: [
    { id: "memes", label: "Mando memes" },
    { id: "cuento_dia", label: "Cuento mi día" },
    { id: "bromas", label: "Hago bromas" },
    { id: "pregunto", label: "Pregunto cosas" },
    { id: "suspiro", label: "Suspiro fuerte" },
    { id: "pido_ayuda", label: "Pido ayuda" },
    { id: "me_siento_cerca", label: "Me siento cerca" },
  ],
  anteriores: { abrazo: "Abrazo o toco" }, // solo existía en la versión anterior: su pareja pudo haberla elegido
  otra: "Escribir otra",
  placeholder: "Le mando canciones", // PROPUESTO
  agregar: "Agregar", // PROPUESTO
  maxOtra: 28,
  bandejas: ["Tus llamaditos", "Tu llamadito", "Tus 2 llamaditos", "Tus 3 llamaditos"],
  bandejaSub: "Así te gusta buscar a {pareja}",
  vacio: "Elige uno y se para en el alambre", // PROPUESTO
  nota: "{pareja} los verá cuando también termine. Así le será más fácil notar que le estás buscando.",
  boton: "Listo, son estos",
  lista: r => (r.comoHagoOfertas || []).some(id => id !== "otra" || textoListo(r.otraOferta)),
  siguiente: "aviso",
};

const AVISO = {
  tipo: "aviso",
  pieza: "aviso",
  titulo: "Cuando no puedes",
  subtitulo: "No siempre vas a poder voltear, y está bien. Avisar con cariño también cuenta.",
  dice: "{pareja} dice:",
  pide: "¿Me ayudas?",
  contestas: "Tú contestas:",
  bandeja: "Arma tu aviso",
  ayuda: "Toca una opción de cada fila",
  queTitulo: "1. Di qué pasa",
  que: [
    { id: "junta", label: "Estoy en junta" },
    { id: "cocinando", label: "Estoy cocinando" },
    { id: "sin_pila", label: "Ando sin pila" },
  ],
  cuandoTitulo: "2. Di cuándo vuelves",
  cuando: [
    { id: "diez", label: "En 10 minutos", frase: "En 10 minutos te ayudo" },
    { id: "al_rato", label: "Al rato, en casa", frase: "Al rato, en casa, te ayudo" },
    { id: "noche", label: "En la noche", frase: "En la noche te ayudo" },
  ],
  nota: "Decir cuándo vuelves ayuda a que {pareja} no sienta que le ignoras. Y luego, cúmplelo.",
  boton: "Así lo diría yo",
  lista: r => avisoArmado(AVISO, r).listo,
  pendiente: r => { const x = avisoArmado(AVISO, r); return primeraFalta([x.que, "Falta decir qué pasa"], [x.cuando, "Falta decir cuándo vuelves"]); }, // APROBADO 25 dic 2026
  siguiente: "habito",
};

const HABITO = {
  tipo: "habito",
  pieza: "habito",
  titulo: "Elige tu hábito",
  subtitulo: "Uno chiquito, para practicarlo 14 días. Se guarda en tu rutina, en Raíces.",
  habitos: [
    { id: "voltear", label: "Voltear cuando me hable", detalle: "Mirar y contestar, aunque sea tantito", icon: "burbuja-corazon", color: "#fbdcc0" },
    { id: "boca_abajo", label: "Dejar el cel boca abajo", detalle: "Mientras me cuenta algo", icon: "celular-tachado", color: "#dccdf5" },
    { id: "como_le_fue", label: "Preguntar cómo le fue", detalle: "Y escuchar con calma lo que me diga", icon: "taza", color: "#cfe8da" },
  ],
  momentosTitulo: "¿En qué momento del día?",
  momentos: [
    { id: "comida", label: "En la comida" },
    { id: "llegar", label: "Al llegar a casa" },
    { id: "dormir", label: "Antes de dormir" },
  ],
  bandeja: "Así se verá en tu rutina",
  privado: "Solo tú lo ves, en la parte de Yo",
  vacio: "Tu hábito", // PROPUESTO: antes de elegir
  vacioMomento: "Elige un momento", // PROPUESTO
  dias: DIAS,
  dia: `Día 1 de ${DIAS}`,
  nota: "Si un día se te pasa, no pierdes nada. Mañana sigues.",
  boton: "Ponerlo en mi rutina",
  lista: r => { const x = habitoElegido(HABITO, r); return !!x.habito && !!x.momento; },
  pendiente: r => { const x = habitoElegido(HABITO, r); return primeraFalta([x.habito, "Falta elegir el hábito"], [x.momento, "Falta elegir cuándo"]); }, // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, comparte sus llamaditos, da bambú y pone el hábito en la rutina
  siguiente: "final",
};

export const SEMILLA_OFERTAS = {
  id: "semilla7",
  caminoId: "bids_connection", // conserva la parada vieja del Camino
  mundo: "golondrinas",
  caminoTitulo: "Notar que te busca", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  bambu: 20,
  premiarSiYaLeida: true, // también da el bambú si ya había leído la lección vieja
  atras: true,
  sinPortada: true, // la portada es la primera pantalla del mundo
  inicio: "portada",
  partes: ["descubrir", "llamaditos", "habito"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"
  retomar: g => retomarAnterior(LLAMADITOS, g),

  compartir: ["comoHagoOfertas", "otraOferta"],

  // Al abrirla ya terminada: los llamaditos de los dos. PROPUESTO: todos los textos
  mochi: {
    tituloEspera: "Tu nido está listo",
    esperando: "Los llamaditos de los dos se abren cuando {pareja} termine",
    tuyos: "Así buscas tú",
    titulo: "Sus llamaditos",
    abierto: "Así se buscan. Cuando notes uno, voltea tantito.",
    suyos: "Así te busca {pareja}",
    sinElegir: "No eligió ninguno. Pregúntale cómo le gusta buscarte.",
    momento: "Un momento en que sintió que le escuchaste", // solo de quien lo compartió en la versión anterior
    platicarTitulo: "Para platicar",
    platicar: "¿Cuál se me va volando más seguido?",
    boton: "Volver al camino",
  },

  portada: { etiqueta: "Semilla no.6", titulo: "Golondrinas en tu ventana", boton: "Empezar" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "Golondrinas en tu ventana",
      subtitulo: "A veces tu pareja te busca de formas chiquitas. Hoy vas a aprender a notarlas.",
      bandeja: "¿Qué es un llamadito?",
      explica: "Algo chiquito que tu pareja dice o hace para sentirse cerca de ti, como “¡mira este meme!”. A veces ni lo notamos y se nos va volando.",
      pasos: ["Descubre qué hay detrás de un llamadito", "Juega a responder cinco llamaditos", "Elige un hábito para tu rutina"],
      duracion: "Unos 5 minutos. Tu pareja verá cómo la buscas, cuando los dos terminen.", // PROPUESTO
      boton: "Empezar",
      siguiente: "descubrir",
    },
    descubrir: DESCUBRIR,
    nido: NIDO,
    llamaditos: LLAMADITOS,
    aviso: AVISO,
    habito: HABITO,
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla se ven los llamaditos de los dos
      titulo: "¡Nido lleno!",
      subtitulo: "Ya sabes notar un llamadito y qué hacer cuando llega.",
      bandeja: "Lo que te llevas",
      ideas: ["Voltear tantito ya cuenta", "Si no puedes, di cuándo vuelves"],
      yaEsta: "Ya está en tu rutina:",
      dias: `${DIAS} días`,
      nota: "Cuando lo hagas, márcalo en Raíces, en la parte “Yo”. Solo tú lo ves.", // APROBADO 25 dic 2026
      boton: "Ir a mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  // Lo que se guarda al terminar (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => {
    const otra = textoListo(r.otraOferta) ? r.otraOferta.trim() : null;
    const llamaditos = (r.comoHagoOfertas || []).filter(id => id !== "otra" || otra);
    const { que, cuando, listo } = avisoArmado(AVISO, r);
    const { habito, momento } = habitoElegido(HABITO, r);
    return {
      comoHagoOfertas: llamaditos,
      ...(llamaditos.includes("otra") ? { otraOferta: otra } : {}),
      aviso: listo ? { que: que.id, cuando: cuando.id } : null,
      habito: habito && momento ? { id: habito.id, texto: habito.label, detalle: momento.label } : null,
      completadaEn: new Date().toISOString(),
    };
  },

  // Al terminar, el hábito va a la rutina privada "Yo" por 14 días. No se le avisa a la pareja y no va a acuerdos.
  habitoYo: res => {
    const h = HABITO.habitos.find(x => x.id === res.habito?.id);
    return h ? { texto: res.habito.texto, detalle: res.habito.detalle, icon: h.icon, color: h.color, para: "yo", dias: DIAS, sinAcuerdo: true } : null;
  },
};
