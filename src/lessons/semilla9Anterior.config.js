// Versión anterior de la Semilla no.9 (hasta el 24 dic 2026). Ya no se abre: se queda para que las misiones que alguien
// ya tenía en su rutina y su check-in sigan funcionando. La nueva: semilla9.config.js.
//
// Semilla no.9: La Regla de Oro, pequeños actos todos los días (John Gottman).
// Objetivo: descubrir cuáles de las 6 horas mágicas ya hacen y elegir una para empezar.
//
// Textos: copiados del encargo (Semilla9_para_Claude_Code.md) o de la Semilla no.8 ("Continuar", candado, check-in),
// con los cambios que la autora aprobó el 14 dic 2026: por ahora sin besos ni caricias, y sin el paso del beso de 6 segundos.
//
// Privacidad:
//   - PRIVADO (solo su cuenta): quiz, horaElegida y el reto.
//   - COMPARTIBLE (mochi, cuando los dos terminan): horas, historialHoras y gesto.
import { venceReto } from "../logic/fechas";

// Ilustraciones de la autora: van en public/lessons/semilla9/ con estos nombres.
// Mientras falte el archivo, la pantalla deja el espacio con su nombre.
const img = (nombre, w = 300, h = 200) => ({ src: `/lessons/semilla9/${nombre}.png`, w, h });

const PRIVADO = "Esto solo lo verás tú";
const COMPARTIDO = "Tu pareja lo verá cuando los dos contesten.";
const TITULO = "La Regla de Oro: pequeños actos todos los días";
const CHARLA = "Una charla semanal de pareja";

const CUANDO_9 = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

// Las 6 horas mágicas. `detalle`: texto de la lección · `mision` y `ejemplo`: pantalla 06
export const HORAS = [
  { id: "despedidas", label: "Despedidas", detalle: "Antes de salir, saber una cosa que el otro va a hacer ese día. Dos minutos bastan.",
    mision: "Antes de salir, preguntarle qué tiene hoy", ejemplo: '"¿Qué tienes hoy?"' },
  { id: "reencuentros", label: "Reencuentros", detalle: "Al volver a verse, unos 20 minutos para platicar cómo les fue, escuchando y apoyando al otro.",
    mision: "20 minutos de plática al vernos", ejemplo: '"¿Cómo te fue hoy?"' },
  { id: "admiracion", label: "Admiración y aprecio", detalle: "Todos los días, decirle a tu pareja algo que valoras de ella o agradecerle algo concreto.",
    mision: "Decirle algo que valoro de mi pareja", ejemplo: '"Gracias por…"' },
  { id: "carino", label: "Cariño", detalle: "Abrazos a lo largo del día, también antes de dormir.",
    mision: "Un abrazo antes de dormir", ejemplo: '"Aunque sea un ratito."' },
  { id: "cita", label: "Una cita a la semana", detalle: "Un par de horas solo para ustedes, para platicar y divertirse.",
    mision: "Planear un par de horas solo para nosotros", ejemplo: '"Platicar y divertirse."' },
  { id: "charla", label: CHARLA, detalle: "Una hora para hablar de cómo va la relación, qué salió bien y qué necesita cada quien.",
    mision: "Proponer una hora para hablar de cómo va la relación", ejemplo: '"Qué salió bien y qué necesita cada quien."' },
].map(h => ({ ...h, imagen: img(`hora_${h.id}`, 100, 100) }));

const HORAS_OPCIONES = HORAS.map(({ id, label, detalle, imagen }) => ({ id, label, imagen, retro: { titulo: label, texto: detalle } }));

// Paso 4: las que todavía no hacen siempre. Si ya hacen las 6 (o saltó el paso 1), todas.
const pendientes = r => HORAS.filter(h => ["a_veces", "todavia_no"].includes(r?.horas?.[h.id])).map(h => h.id);
const yaHaceTodas = r => HORAS.every(h => r?.horas?.[h.id] === "ya");
export const horasPorEmpezar = r => {
  const ids = pendientes(r);
  return ids.length ? HORAS_OPCIONES.filter(o => ids.includes(o.id)) : HORAS_OPCIONES;
};

// Paso 3: cada gesto y la misión en que se convierte para la pareja
const GESTOS = [
  { id: "mi_dia", label: "Que me preguntes cómo estuvo mi día y escuches de verdad", mision: "Preguntarle cómo estuvo su día y escuchar de verdad" },
  { id: "te_pienso", label: 'Un mensaje de "te pienso"', mision: 'Mandarle un mensaje de "te pienso"' },
  { id: "reirnos", label: "Reírnos juntos", mision: "Hacer algo para reírnos juntos" },
  { id: "gracias", label: "Que me digas gracias mirándome a los ojos", mision: "Darle las gracias mirándole a los ojos" },
];
const GESTO_GENERAL = "te_pienso"; // si la pareja todavía no hace la semilla (o saltó ese paso)

// Tres misiones: la hora elegida, el gesto de la pareja y la alarma
export function misionesRegla(respuestas, suyas) {
  const hora = HORAS.find(h => h.id === respuestas?.horaElegida);
  const suyo = GESTOS.find(g => g.id === suyas?.gesto);
  const gesto = suyo || GESTOS.find(g => g.id === GESTO_GENERAL);
  return [
    ...(hora ? [{ id: `hora_${hora.id}`, origen: "hora", label: hora.mision, detalle: hora.ejemplo, leLlena: false }] : []),
    { id: `gesto_${gesto.id}`, origen: "gesto", label: gesto.mision, leLlena: !!suyo, ...(suyo ? { etiqueta: "Le llena a {pareja}" } : {}) },
    { id: "alarma", origen: "alarma", label: "Poner una alarma diaria llamada 5:1", detalle: "Cuando suene, busca un pequeño momento para acercarte.",
      nota: "Ponla en la app de alarmas de tu celular.", leLlena: false },
  ];
}

export const REGLA_ANTERIOR = {
  id: "semilla9",
  caminoId: "lesson8", // conserva la parada vieja del Camino ("La regla de los 5 gestos al día")
  totalPasos: 4,
  puntos: true,
  bambu: 20,
  premiarSiYaLeida: true,
  atras: true,
  sinPortada: true,
  inicio: "lectura",

  compartir: ["horas", "historialHoras", "gesto"],

  portada: { etiqueta: "Semilla no.9", titulo: TITULO },

  pantallas: {
    // 01 · Lectura
    lectura: {
      tipo: "lectura",
      botonSiguiente: "Siguiente",
      boton: "Empezar",
      tarjetas: [
        {
          etiqueta: "Semilla no.9",
          titulo: TITULO,
          autor: "John Gottman",
          subtitulo: "Gottman · Actos de bondad",
          imagen: img("01_lectura_regla"),
          texto: 'Gottman encontró que lo que mantiene unidas a las parejas felices son los pequeños gestos de cariño repetidos día tras día. Él lo resume en una frase muy sencilla: "las cosas pequeñas, seguido". Un "que te vaya bonito" al salir de casa o un "¿cómo te fue?" dicho con interés pueden parecer poca cosa, pero sumados le dan a la relación una base firme para los momentos difíciles.',
        },
        {
          titulo: "La proporción 5 a 1",
          imagen: img("01_lectura_5a1"),
          texto: "Las parejas estables tenían unas 5 interacciones positivas por cada negativa, incluso discutiendo. En la vida diaria, esa proporción debería ser todavía más alta. Pelear es normal; lo que hace la diferencia es el cariño de los demás momentos, que funciona como un colchón para las caídas.",
        },
        {
          titulo: "Las 6 horas mágicas",
          texto: "Gottman preguntó a las parejas que mejoraron después de sus talleres qué hacían diferente. Descubrió que dedicaban unas 6 horas extra a la semana a su relación, repartidas en pequeños hábitos:",
          lista: HORAS,
        },
        {
          titulo: "¿Qué cuenta como interacción positiva?",
          imagen: img("01_lectura_positiva"),
          texto: 'No hacen falta grandes gestos: preguntar cómo estuvo el día y escuchar de verdad, un mensaje de "te pienso", reírse juntos, decir gracias mirando a los ojos. Lo más valioso es que se sienta genuino.',
        },
        {
          titulo: "Cómo practicarlo hoy",
          imagen: img("01_lectura_practicar"),
          texto: 'Pongan una alarma diaria llamada "5:1". Cada vez que suene, busquen un pequeño momento para acercarse al otro. Al final de la semana, platiquen qué gesto del otro los hizo sentir más queridos.',
        },
      ],
      siguiente: "horas",
    },

    // 02 · Paso 1 · COMPARTIBLE (mochi)
    horas: {
      tipo: "autoevaluar",
      paso: 1,
      titulo: "¿Cuáles ya hacen?",
      campo: "horas",
      filas: HORAS,
      opciones: [{ id: "ya", label: "Ya lo hacemos" }, { id: "a_veces", label: "A veces" }, { id: "todavia_no", label: "Todavía no" }],
      logrado: "ya", // la opción que cuenta para "Ya tienen N de 6"
      mochi: {
        conteo: n => (n ? `¡Ya tienen ${n} de ${HORAS.length}!` : "Hoy empiezan a sumar."),
        distinto: "Uno lo siente y el otro no. Platíquenlo.",
      },
      nota: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "quiz",
    },

    // 03 · Paso 2 · PRIVADO
    quiz: {
      tipo: "escenas",
      paso: 2,
      titulo: "¿Qué hora mágica es?",
      campo: "quiz",
      privado: PRIVADO,
      opciones: HORAS_OPCIONES,
      escenas: [
        { id: "salir", texto: 'Antes de salir: "¿Qué tienes hoy?"', correcta: "despedidas" },
        { id: "volver", texto: 'Al volver a verse: "¿Cómo te fue hoy?"', correcta: "reencuentros" },
        { id: "trastes", texto: '"Gracias por lavar los trastes aunque venías cansado"', correcta: "admiracion" },
        { id: "domingo", texto: "Domingo en la noche, una hora para hablar de qué salió bien", correcta: "charla" },
        { id: "dormir", texto: "Un abrazo antes de dormir", correcta: "carino" },
      ],
      acierto: "¡Esa es!",
      boton: "Continuar",
      siguiente: "gesto",
    },

    // 04 · Paso 3 · COMPARTIBLE (mochi)
    gesto: {
      tipo: "elegir_una",
      paso: 3,
      titulo: "¿Qué pequeño gesto te llena más el corazón?",
      imagen: img("05_gesto"),
      campo: "gesto",
      opciones: GESTOS.map(({ id, label }) => ({ id, label })),
      mochi: { titulo: "Lo que le llena a {pareja}" },
      nota: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "hora",
    },

    // 05 · Paso 4 · PRIVADO
    hora: {
      tipo: "elegir_una",
      paso: 4,
      titulo: r => (yaHaceTodas(r) ? "¿Cuál quieres cuidar más esta semana?" : "¿Qué hora mágica quieres empezar esta semana?"),
      campo: "horaElegida",
      opciones: horasPorEmpezar,
      privado: PRIVADO,
      boton: "Continuar",
      siguiente: "mision",
    },

    // 06 · Misión
    mision: {
      tipo: "elegir_plan",
      titulo: "Elige tu misión",
      imagen: img("07_mision"),
      campo: "accion",
      opciones: misionesRegla,
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO_9 }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 07
    sembrada: {
      tipo: "sembrada",
      mochiBrote: true, // el mochi amarillo con brote del Camino, en lugar de 08_sembrada.png
      sinAtras: true,
      titulo: "¡Semilla sembrada!",
      premio: "+20 bambú",
      texto: "Tu misión ya está en tu rutina de Raíces 🌱",
      planTitulo: "Misión de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  mochi: { esperando: "Esperando a {pareja}", boton: "Volver a mis semillas" },

  // Al volver a abrirla
  completada: {
    horas: { pantalla: "horas", botonHoy: "¿Cómo vamos con las 6 horas?", historial: "historialHoras", anterior: n => `La vez pasada: ${n} de ${HORAS.length}` },
    bloques: [{ pantalla: "gesto", titulo: "Lo que le llena a {pareja}" }],
    platicar: {
      titulo: "Para platicar",
      practicar: {
        titulo: "Cómo practicarlo hoy",
        texto: 'Pongan una alarma diaria llamada "5:1". Cada vez que suene, busquen un pequeño momento para acercarse al otro. Al final de la semana, platiquen qué gesto del otro los hizo sentir más queridos.',
      },
      preguntas: [
        "¿Cuál de las 6 horas mágicas ya hacen sin darse cuenta?",
        "¿Cuál les gustaría empezar esta semana?",
        "¿Qué pequeño gesto les llena más el corazón?",
      ],
    },
    propias: ["gesto", "hora"],
    notaPrivada: PRIVADO,
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: { rutina: true, tipo: "regla_oro", campoTexto: "accion", vence: venceReto, extra: op => ({ origen: op.origen, leLlena: !!op.leLlena }) },

  // Check-in en la rutina cuando vence: mismos textos de las Semillas no.7 y no.8
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO_9 },
  },

  // Lo que se guarda al terminar (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => {
    const ahora = new Date().toISOString();
    return {
      horas: r.horas ?? null,
      historialHoras: r.horas ? [{ horas: r.horas, fecha: ahora }] : [],
      quiz: { terminado: r.quiz?.terminado === true },
      gesto: r.gesto ?? null,
      horaElegida: r.horaElegida ?? null,
      completadaEn: ahora,
    };
  },
};
