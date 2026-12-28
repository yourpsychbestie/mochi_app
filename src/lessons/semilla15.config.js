// Semilla no.15 "Un mal día, en equipo": el paraguas para dos (afrontamiento en pareja, Bodenmann).
// Diseño y textos de las 8 pantallas aprobados por Johana el 24 dic 2026 ("Sí, prográmalas"): prototipos/semillas/semilla15-todas.png
// Lo que no estaba en el diseño lleva la marca PROPUESTO: falta que Johana lo vea.
//
// Privacidad:
//   - PRIVADO: el hábito (solo su cuenta). Las nubes, el juego y la frase ni siquiera se guardan al terminar.
//   - COMPARTIDO cuando terminan los dos: solo lo que le ayuda en un mal día (meAyuda).
//
// Recorrido: portada → ¿qué nubes traes? → el aguacero (3 rondas) → ¿escuchar o ayudar? → ¿qué te sirve a ti?
//            → cuando tú tampoco puedes → elige tu hábito (rutina "Yo", 14 días) → salió el sol
import { fraseTampoco, habitoElegido, nubesDe, textoHabito } from "../logic/paraguas";
import { primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;

const NUBES = {
  tipo: "nubes",
  pieza: "nubes",
  titulo: "¿Qué nubes traes?",
  subtitulo: "Una nube es algo que hoy te cansa o te preocupa. Toca las tuyas y aparecerán en el cielo.",
  bandeja: "Últimamente me pesa…",
  instruccion: "Toca todas las que quieras.",
  campo: "nubes",
  modo: "checkbox",
  opciones: [
    { id: "chamba", label: "La chamba" },
    { id: "escuela", label: "La escuela" },
    { id: "dinero", label: "El dinero" },
    { id: "familia", label: "Mi familia" },
    { id: "trafico", label: "El tráfico" },
    { id: "dormir", label: "Dormir poco" },
    { id: "ninguna", label: "Hoy, ninguna", excluyente: true },
  ],
  otra: { label: "+ Otra cosa", placeholder: "Escríbela aquí", agregar: "Listo", max: 16 }, // PROPUESTO: placeholder y botón
  privado: "Solo tú ves tus nubes",
  boton: "Continuar",
  lista: r => (r.nubes || []).includes("ninguna") || nubesDe(NUBES, r).length > 0,
  siguiente: "aguacero",
};

// Ninguna respuesta se marca como mala: solo se ve a quién tapa el paraguas (`losDos`).
// La ronda 1 y su retro de preguntar están aprobadas. PROPUESTO: las otras retros y las rondas 2 y 3.
const AGUACERO = {
  tipo: "escenas",
  pieza: "aguacero",
  campo: "aguacero",
  titulo: "Se soltó el aguacero",
  cuenta: "Ronda {n} de {total}",
  bandeja: "¿Qué le dices primero?",
  instruccion: "Toca una respuesta y mira a quién tapa el paraguas.",
  escenas: [
    {
      id: "chamba",
      llega: "{pareja} llega y te dice: “Hoy me fue fatal en la chamba”. Un mal día se siente menos pesado entre dos.",
      opciones: [
        { id: "facil", label: "“Eso se arregla bien fácil”", porque: "El paraguas se quedó de tu lado: {pareja} todavía quería contarte qué pasó." },
        { id: "pregunta", label: "“¿Te escucho o te ayudo?”", losDos: true, porque: "Preguntar los tapa a los dos: {pareja} elige qué necesita." },
        { id: "peor", label: "“Uy, a mí me fue peor”", porque: "El paraguas se quedó de tu lado: ahora hablan de tu día y no del suyo." },
      ],
    },
    {
      id: "callar",
      llega: "Otro día, {pareja} te dice: “Ahorita no tengo ganas de hablar”. A veces no hablar es puro cansancio.",
      opciones: [
        { id: "aqui", label: "“Va, aquí estoy cuando quieras”", losDos: true, porque: "Los tapa a los dos: acompañar en silencio también cuenta." },
        { id: "nunca", label: "“Es que nunca me cuentas nada”", porque: "El paraguas se quedó de tu lado: {pareja} carga su cansancio y además tu reclamo." },
        { id: "rato", label: "“¿Quieres un rato a solas?”", losDos: true, porque: "Los tapa a los dos: dar espacio también es cuidar." },
      ],
    },
    {
      id: "ayuda",
      llega: "Hoy {pareja} te dice: “Reprobé una materia. ¿Me ayudas?”. Esta vez ya te dijo qué necesita.",
      opciones: [
        { id: "te_dije", label: "“Te dije que estudiaras”", porque: "El paraguas se quedó de tu lado: {pareja} pidió ayuda y recibió un regaño." },
        { id: "preocupa", label: "“¿Qué te preocupa más?”", losDos: true, porque: "Los tapa a los dos: primero entiendes y luego ayudas." },
        { id: "entre_dos", label: "“¿Lo vemos entre los dos?”", losDos: true, porque: "Los tapa a los dos: ayudas sin quitarle el problema de las manos." },
      ],
    },
  ],
  boton: r => ((r.aguacero?.idx || 0) < 2 ? "Siguiente ronda" : "Continuar"),
  siguiente: "diferencia",
};

// Compartido cuando terminan los dos
const AYUDA = {
  tipo: "ayuda",
  pieza: "ayuda",
  titulo: "¿Qué te sirve a ti?",
  subtitulo: "Cuando tienes un mal día, hay cosas que te ayudan. Cada una que elijas se guarda en tu paraguas.",
  bandeja: "En un mal día me ayuda…",
  instruccion: "Toca hasta 3.",
  lleno: "¡Ya son 3! Toca una para cambiarla.", // aprobado en la Semilla no.6
  campo: "meAyuda",
  modo: "checkbox",
  max: 3,
  opciones: [
    { id: "abrazo", label: "Un abrazo" },
    { id: "escuche", label: "Que me escuche" },
    { id: "reir", label: "Que me haga reír" },
    { id: "solas", label: "Un rato a solas" },
    { id: "comer", label: "Algo rico de comer" },
    { id: "ideas", label: "Ideas para resolver" },
  ],
  nota: "{pareja} verá tu paraguas cuando terminen los dos",
  boton: "Continuar",
  lista: r => (r.meAyuda || []).length > 0,
  siguiente: "tampoco",
};

const TAMPOCO = {
  tipo: "tampoco",
  pieza: "tampoco",
  titulo: "Cuando tú tampoco puedes",
  subtitulo: "Hay días en que los dos llegan con nubes. Decirlo a tiempo también es cuidar a {pareja}.",
  frase: "“Hoy también vengo mal. Primero necesito {necesito} y hablamos {cuando}, ¿va?”",
  bandeja: "Arma tu frase",
  instruccion: "Elige qué necesitas y cuándo hablan.",
  necesito: { campo: "necesito", label: "Primero necesito…", opciones: [{ id: "cenar", label: "Cenar", frase: "cenar" }, { id: "banarme", label: "Bañarme", frase: "bañarme" }, { id: "descansar", label: "Descansar", frase: "descansar" }] },
  cuando: { campo: "hablamos", label: "Y hablamos…", opciones: [{ id: "rato", label: "Al rato", frase: "al rato" }, { id: "acostarnos", label: "Al acostarnos", frase: "al acostarnos" }, { id: "manana", label: "Mañana", frase: "mañana" }] },
  nota: "Decir cuándo le da calma: sabe que sí van a hablar.",
  boton: "Continuar",
  lista: r => !fraseTampoco(TAMPOCO, r).includes("…"),
  pendiente: r => primeraFalta([r[TAMPOCO.necesito.campo], "Falta elegir qué necesitas"], [r[TAMPOCO.cuando.campo], "Falta elegir cuándo"]), // APROBADO 25 dic 2026
  siguiente: "gesto",
};

const HABITO = {
  tipo: "gesto",
  pieza: "gesto",
  titulo: "Elige tu hábito",
  subtitulo: `Un hábito es algo pequeño que repites. Lo vas a practicar durante ${DIAS} días.`,
  gestosTitulo: "1. ¿Qué vas a hacer?",
  // `rutina`: cómo sigue después del momento ("Al llegar a casa, …"). PROPUESTO: la 2 y la 3.
  gestos: [
    { id: "preguntar", label: "Preguntar antes de ayudar", ejemplo: "“¿Te escucho o te ayudo?”", rutina: "pregunto qué necesita", icon: "burbuja-corazon", color: "#fbe6a6" },
    { id: "escuchar", label: "Escuchar sin dar consejos", ejemplo: "10 minutos, sin el celular en la mano", rutina: "escucho 10 minutos sin dar consejos", icon: "celular-tachado", color: "#cfe3f5" },
    { id: "decir", label: "Decir cómo llego", ejemplo: "“Hoy vengo con nubes, ¿me das un ratito?”", rutina: "le digo cómo estoy", icon: "manos-juntas", color: "#f8cfe0" },
  ],
  coloresGestos: ["amarillo", "azul", "rosa"],
  momentosTitulo: "2. ¿En qué momento?",
  momentos: [
    { id: "llegar", label: "Al llegar a casa" },
    { id: "marcarle", label: "Al marcarle" },
    { id: "noche", label: "Al acostarme" },
  ],
  vistaTitulo: "Así se verá en tu rutina",
  vacio: "Elige qué y cuándo",
  privado: `Solo tú lo ves · ${DIAS} días`,
  boton: "Agregar a mi rutina",
  lista: r => { const x = habitoElegido(HABITO, r); return !!x.gesto && !!x.momento; },
  pendiente: r => { const x = habitoElegido(HABITO, r); return primeraFalta([x.gesto, "Falta elegir el hábito"], [x.momento, "Falta elegir cuándo"]); }, // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, comparte lo que le ayuda, da bambú y pone el hábito en la rutina
  siguiente: "final",
};

export const SEMILLA_15 = {
  id: "semilla15",
  caminoId: "stress_together", // parada nueva, al final del Camino
  caminoTitulo: "Un mal día, en equipo", // PROPUESTO: en el Camino se lee de qué trata, no el nombre del mundo
  mundo: "paraguas",
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["nubes", "diferencia", "gesto"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"

  // Se comparte con la pareja. Las nubes, la frase y el hábito NUNCA van aquí.
  compartir: ["meAyuda"],

  // Al abrirla ya terminada: los dos paraguas. PROPUESTO
  mochi: {
    tituloEspera: "Tu paraguas está listo",
    esperando: "Se abre para los dos cuando {pareja} termine",
    falta: "Falta el paraguas de {pareja}",
    titulo: "Sus dos paraguas",
    abierto: "Esto le ayuda a cada quien en un mal día.",
    suya: "{pareja} dice: “Me ayuda…”",
    tuya: "Tú dices: “Me ayuda…”",
    nota: "Aunque ya lo sepan, pregunten: “¿Te escucho o te ayudo?”",
    boton: "Volver al camino",
  },

  portada: { etiqueta: "Semilla no.15", titulo: "Un mal día, en equipo", boton: "Empezar" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "Un mal día, en equipo",
      subtitulo: "Un día pesado también se siente en la pareja. Hoy vas a practicar cómo acompañar a {pareja}.",
      bandeja: "¿De qué se trata?",
      explica: "La chamba, la escuela o el dinero cansan. Ese cansancio pesa menos cuando se comparte.",
      pasos: ["Reconoce qué te pesa", "Aprende a preguntar qué necesita", "Elige un hábito para tu rutina"],
      duracion: "Unos 6 minutos. Tu pareja solo verá qué te ayuda en un mal día, cuando los dos terminen.",
      boton: "Empezar",
      siguiente: "nubes",
    },
    nubes: NUBES,
    aguacero: AGUACERO,
    diferencia: {
      tipo: "diferencia",
      pieza: "diferencia",
      titulo: "¿Escuchar o ayudar?",
      subtitulo: "Las dos cosas acompañan de forma distinta. Mira cómo suena cada una.",
      tarjetas: [
        { id: "escucho", titulo: "Te escucho", texto: "{pareja} quiere contarlo. No busca que lo resuelvas.", frases: ["“Cuéntame, ¿qué pasó?”", "“Con razón te sientes así.”"] },
        { id: "ayudo", titulo: "Te ayudo", texto: "{pareja} te dijo que sí quiere que le eches la mano.", frases: ["“¿Qué te quito de encima hoy?”", "“¿Lo vemos entre los dos?”"] },
      ],
      duda: "¿No sabes cuál necesita? Pregúntale:",
      pregunta: "“¿Te escucho o te ayudo?”",
      boton: "Continuar",
      siguiente: "ayuda",
    },
    ayuda: AYUDA,
    tampoco: TAMPOCO,
    gesto: HABITO,
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla se ven los dos paraguas
      titulo: "¡Salió el sol!",
      subtitulo: "A veces va a volver a llover, y está bien. Ya tienes un paraguas para los dos.",
      bandeja: "Tu hábito ya está en tu rutina",
      nota: "Cuando lo hagas, márcalo en Raíces, en la parte “Yo”. Si un día se te pasa, no pierdes nada.",
      comparte: "Cuando terminen los dos, {pareja} verá qué te ayuda. Tus nubes y tu hábito se quedan contigo.",
      yaTermino: "{pareja} ya terminó. Abran sus paraguas desde el camino. Tus nubes y tu hábito se quedan contigo.", // PROPUESTO
      boton: "Ver mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  resultado: r => {
    const { gesto, momento } = habitoElegido(HABITO, r);
    return { meAyuda: r.meAyuda || [], gesto: gesto?.id || null, cuando: momento?.id || null, completadaEn: new Date().toISOString() };
  },

  // Al terminar, el hábito va a la rutina privada "Yo" por 14 días. No se le avisa a la pareja y no va a acuerdos.
  habitoYo: res => {
    const { gesto, momento } = habitoElegido(HABITO, { gesto: res.gesto, momentoGesto: res.cuando });
    return gesto && momento ? { texto: textoHabito(gesto, momento), icon: gesto.icon, color: gesto.color, para: "yo", dias: DIAS, sinAcuerdo: true } : null;
  },
};
