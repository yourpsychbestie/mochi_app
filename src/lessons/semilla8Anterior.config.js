// Versión anterior de la Semilla no.8 (hasta el 24 dic 2026). Ya no se abre: se queda para que las misiones que alguien
// ya tenía en su rutina y su check-in sigan funcionando. La nueva: semilla8.config.js.
//
// Semilla no.8: El banco emocional de la pareja (John Gottman).
// Objetivo: ver cómo está su saldo y aprender qué depósito le llega más al otro.
//
// Textos: copiados EXACTOS del encargo (Semilla8_para_Claude_Code.md) o de la Semilla no.7 ("Continuar", candado, check-in).
// TODO_TEXTO = texto que falta escribir.
//
// Privacidad:
//   - PRIVADO (solo su cuenta): clasificar, interpretacion, el reto, lo que adivinó en los mapas y si le atinó.
//   - COMPARTIBLE (mochi, cuando los dos terminan): saldo, historialSaldo, su respuesta en cada mapa y depositos.
import { TODO_TEXTO } from "./textos";
import { venceReto } from "../logic/fechas";
import { textoListo } from "../logic/leccionFlow";

// Ilustraciones de la autora: van en public/lessons/semilla8/ con estos nombres.
// Mientras falte el archivo, la pantalla deja el espacio con su nombre.
const img = (nombre, w = 300, h = 200) => ({ src: `/lessons/semilla8/${nombre}.png`, w, h });

const PRIVADO = "Esto solo lo verás tú";
const COMPARTIDO = "Tu pareja lo verá cuando los dos contesten.";
const TITULO = "☀️ El Banco Emocional de la Pareja";

const CUANDO_8 = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

// Paso 2: la tarjeta depende de las dos alcancías (la primera que aplique)
export function retroSaldo(a, b) {
  if (a <= 2 && b <= 2) return "Es momento de depositar, sin buscar culpables.";
  if (Math.abs(a - b) >= 2) return "Cada quien lo vive distinto. Vale la pena preguntarse por qué.";
  return "Sigan así: cada día cuenta.";
}

// Paso 5: cada depósito y la misión en que se convierte para la pareja
const DEPOSITOS = [
  { id: "gracias", label: "Que me digas gracias", mision: "Agradecerle algo concreto", ejemplo: "Gracias por esperarme para cenar." },
  { id: "mi_dia", label: "Que me preguntes por mi día", mision: "Preguntarle por su día y escuchar", ejemplo: "¿Qué fue lo mejor y lo peor de hoy?" },
  { id: "abrazo", label: "Un abrazo", mision: "Darle un abrazo largo", ejemplo: "Sin prisa, al llegar a casa." },
  { id: "buenos_dias", label: "Un mensaje de buenos días", mision: "Mandarle un mensaje de buenos días", ejemplo: "Buenos días, que te vaya bonito." },
  { id: "te_acuerdes", label: "Que te acuerdes de lo que te conté", mision: "Preguntarle por algo que me contó", ejemplo: "¿Cómo te fue con lo que me contaste?" },
  { id: "reirnos", label: "Reírnos juntos", mision: "Hacerle reír", ejemplo: "Mándale ese meme que te acordó a ustedes." },
  { id: "detalle", label: "Un detalle sorpresa", mision: "Darle un detalle sorpresa", ejemplo: "Su snack favorito, sin razón." },
];
const MISIONES_GENERALES = ["gracias", "te_acuerdes", "buenos_dias"];

// Tres misiones: primero lo que eligió la pareja (con etiqueta) y, si faltan, las generales sin repetir
export function misionesBanco(respuestas, suyas) {
  const elegidas = (suyas?.depositos || []).filter(id => DEPOSITOS.some(d => d.id === id)).slice(0, 3);
  const ids = [...elegidas, ...MISIONES_GENERALES.filter(id => !elegidas.includes(id))].slice(0, 3);
  return ids.map(id => {
    const d = DEPOSITOS.find(x => x.id === id);
    const leLlena = elegidas.includes(id);
    return { id, label: d.mision, detalle: d.ejemplo, leLlena, ...(leLlena ? { etiqueta: "Le llena a {pareja}" } : {}) };
  });
}

const mapa = (clave, titulo, siguiente) => ({
  tipo: "mapa",
  paso: 3,
  titulo,
  imagen: img("04_mapas"),
  campo: "mapas",
  clave,
  tuRespuesta: "Tu respuesta",
  adivinanza: "¿Qué crees que contestó {pareja}?",
  max: 120,
  atine: [{ valor: true, label: "Le atiné" }, { valor: false, label: "Ahora ya sé" }],
  mochi: {},
  nota: COMPARTIDO,
  boton: "Continuar",
  saltar: "Saltar",
  siguiente,
});

const RETRO_OLVIDO = "Cuando la cuenta está llena, tendemos a interpretar los errores del otro con más cariño.";

export const BANCO_ANTERIOR = {
  id: "semilla8",
  caminoId: "positive_sentiment", // conserva la parada vieja del Camino ("El banco emocional de la pareja")
  totalPasos: 5,
  puntos: true,
  bambu: 20,
  premiarSiYaLeida: true,
  atras: true,
  sinPortada: true,
  inicio: "lectura",

  compartir: ["saldo", "historialSaldo", "mapas", "depositos"],
  // De los mapas solo sale la respuesta propia: lo que adivinó y si le atinó se queda en su cuenta
  alCompartir: { mapas: m => Object.fromEntries(Object.entries(m || {}).map(([k, v]) => [k, { mia: v?.mia ?? null }])) },
  soloLocal: ["tablero"],

  portada: { etiqueta: "Semilla no.8", titulo: TITULO },

  pantallas: {
    // 01 · Lectura
    lectura: {
      tipo: "lectura",
      botonSiguiente: "Siguiente",
      boton: "Empezar",
      tarjetas: [
        {
          etiqueta: "Semilla no.8",
          titulo: TITULO,
          autor: "John Gottman",
          subtitulo: "🏦 El banco emocional",
          imagen: img("01_lectura_banco"),
          texto: 'Imagina que su relación tiene una cuenta de ahorro. Cada momento positivo es un depósito: una sonrisa, un "gracias", un abrazo. Cada momento negativo es un retiro: una crítica, un comentario frío, una pelea. Todas las parejas tienen retiros. Lo que hace la diferencia es cuánto han ahorrado antes, porque eso decide qué tanto aguanta la relación cuando llegan los días difíciles.',
        },
        {
          titulo: "Lo que dicen los estudios",
          imagen: img("01_lectura_estudios"),
          texto: "Gottman observó a muchas parejas hablando de un tema en el que no estaban de acuerdo. Las parejas estables tenían, en promedio, 5 interacciones positivas por cada negativa. En las que terminaron separándose, era casi de una a una.",
        },
        {
          titulo: "La proporción 5 a 1",
          imagen: img("01_lectura_5a1"),
          texto: 'Por cada momento negativo, la relación necesita alrededor de cinco positivos para mantenerse sana. Pelear es normal y también es parte de una relación. La idea es mantener el saldo a favor, para que cuando llegue la tormenta tengan reservas. Gottman también observó que, cuando la cuenta está llena, tendemos a interpretar los errores del otro con más cariño: "seguro tuvo un mal día". Cuando está vacía, cualquier detalle se siente como un ataque.',
        },
        {
          titulo: "Cómo depositar",
          imagen: img("01_lectura_depositar"),
          texto: "Con pequeños momentos de todos los días: agradecer, notar algo bonito, reírse juntos, mandar un mensaje de buenos días, recordar algo que tu pareja te contó. No tiene que ser algo grandioso. Lo que más llena la cuenta es la constancia.",
        },
        {
          titulo: "Conocer el mundo de tu pareja",
          imagen: img("01_lectura_mapas"),
          texto: 'Gottman le llama "mapas del amor" a lo mucho que sabemos de la vida interna de nuestra pareja: sus miedos, sus sueños, el nombre de sus amigos, lo que le preocupa esta semana... Preguntar con interés genuino y acordarse de esos detalles es una de las formas más bonitas de depositar, porque le dice al otro: "me importa conocerte".',
        },
      ],
      siguiente: "clasificar",
    },

    // 02 · Paso 1 · PRIVADO
    clasificar: {
      tipo: "clasificar",
      paso: 1,
      titulo: "¿Depósito o retiro?",
      campo: "clasificar",
      cajas: [
        { id: "deposito", label: "Depósito", imagen: img("02_deposito", 100, 80) },
        { id: "retiro", label: "Retiro", imagen: img("02_retiro", 100, 80) },
      ],
      // equivocada: lo que se explica si la suelta en otra caja
      tarjetas: [
        { id: "cena", texto: '"Gracias por hacer la cena"', caja: "deposito", retro: "Un gracias concreto llena la cuenta.", equivocada: TODO_TEXTO },
        { id: "sarcasmo", texto: '"¿Otra vez llegas tarde?" con sarcasmo', caja: "retiro", retro: "El sarcasmo saca más de lo que parece.", equivocada: TODO_TEXTO },
        { id: "entrevista", texto: "Acordarte de que tenía entrevista y preguntarle cómo le fue", caja: "deposito", retro: "Esto es un mapa del amor en acción.", equivocada: TODO_TEXTO },
        { id: "celular", texto: "Contestar sin despegar los ojos del celular", caja: "retiro", retro: "Es girar lejos, aunque no haya pelea.", equivocada: TODO_TEXTO },
        { id: "abrazo", texto: "Un abrazo largo al llegar", caja: "deposito", retro: "Pequeño y constante, así se llena.", equivocada: TODO_TEXTO },
      ],
      boton: "Continuar",
      siguiente: "saldo",
    },

    // 03 · Paso 2 · COMPARTIBLE (mochi)
    saldo: {
      tipo: "escala",
      paso: 2,
      titulo: "¿Cómo sientes su cuenta esta semana?",
      campo: "saldo",
      niveles: [1, 2, 3, 4, 5].map(n => img(`03_alcancia_${n}`, 100, 100)),
      extremos: ["Vacía", "Llena"],
      mochi: { retro: retroSaldo },
      nota: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "mapa_preocupa",
    },

    // 04 · Paso 3 · COMPARTIBLE (mochi), tres preguntas
    mapa_preocupa: mapa("preocupa", "¿Qué te preocupa esta semana?", "mapa_risa"),
    mapa_risa: mapa("risa", "¿Qué te hizo reír últimamente?", "mapa_sueno"),
    mapa_sueno: mapa("sueno", "¿Con qué sueñas estos días?", "olvido"),

    // 05 · Paso 4 · PRIVADO
    olvido: {
      tipo: "elegir_una",
      paso: 4,
      titulo: "Tu pareja olvidó comprar lo que le pediste. ¿Qué piensas primero?",
      imagen: img("05_olvido"),
      campo: "interpretacion",
      opciones: [
        { id: "dia_pesado", label: '"Seguro tuvo un día pesado"' },
        { id: "nunca_le_importa", label: '"Nunca le importa lo que le pido"',
          retro: { texto: RETRO_OLVIDO, cita: "Puede ser señal de que la cuenta anda baja. Esta semilla es justo para eso." } },
        { id: "se_lo_recuerdo", label: '"Se le olvidó, se lo recuerdo"' },
      ],
      privado: PRIVADO,
      retro: { texto: RETRO_OLVIDO },
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "depositos",
    },

    // 06 · Paso 5 · COMPARTIBLE (mochi)
    depositos: {
      tipo: "elegir_varias",
      paso: 5,
      modo: "checkbox",
      max: 3,
      contador: "{n} de {max}",
      titulo: "¿Qué depósitos te llenan más a ti?",
      imagen: img("06_depositos"),
      campo: "depositos",
      opciones: DEPOSITOS.map(({ id, label }) => ({ id, label })),
      mochi: { titulo: "Lo que más le llena a {pareja}" },
      nota: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "mision",
    },

    // 07 · Misión: sale de lo que eligió la pareja
    mision: {
      tipo: "elegir_plan",
      titulo: "Elige tu misión",
      imagen: img("07_mision"),
      campo: "accion",
      opciones: misionesBanco,
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO_8 }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 08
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
    saldo: { pantalla: "saldo", botonHoy: "¿Cómo está la cuenta hoy?", historial: "historialSaldo" },
    mapas: ["mapa_preocupa", "mapa_risa", "mapa_sueno"],
    bloques: [{ pantalla: "depositos", titulo: "Lo que más le llena a {pareja}" }],
    platicar: {
      titulo: "Para platicar",
      preguntas: [
        "¿Cómo está su banco emocional ahora?",
        "¿Están depositando o retirando más?",
        "¿Qué pequeño depósito podrían hacer esta semana?",
      ],
    },
    propias: ["olvido", "depositos"],
    notaPrivada: PRIVADO,
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: { rutina: true, tipo: "banco", campoTexto: "accion", vence: venceReto, extra: op => ({ leLlena: !!op.leLlena }) },

  // Check-in en la rutina cuando vence: mismos textos de la Semilla no.7
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO_8 },
  },

  // Lo que se guarda al terminar (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => {
    const limpio = t => (textoListo(t) ? t.trim() : null);
    const unMapa = k => {
      const m = r.mapas?.[k] || {};
      return { mia: limpio(m.mia), adivinanza: limpio(m.adivinanza), ...(typeof m.atine === "boolean" ? { atine: m.atine } : {}) };
    };
    const ahora = new Date().toISOString();
    return {
      clasificar: { terminado: r.clasificar?.terminado === true },
      saldo: r.saldo ?? null,
      historialSaldo: r.saldo ? [{ valor: r.saldo, fecha: ahora }] : [],
      mapas: { preocupa: unMapa("preocupa"), risa: unMapa("risa"), sueno: unMapa("sueno") },
      interpretacion: r.interpretacion ?? null,
      depositos: r.depositos || [],
      completadaEn: ahora,
    };
  },
};
