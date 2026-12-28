// Semilla no.8: "El cochinito del cariño" (el banco emocional de John Gottman).
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla8-todas.png
// La gente llega en ceros: cada pantalla dice de qué va y qué hay que hacer.
// Los textos que no estaban en el diseño los aprobó Johana el 24 dic 2026.
// La versión anterior está en semilla8Anterior.config.js (solo para misiones que ya estaban en curso).
//
// Enfoque: notar y sumar momentos buenos. Nunca se cuenta quién puso más: el 5 a 1 es una observación, no una meta.
// Base: balance de momentos positivos y negativos al discutir e intentos de reparación (Gottman), sentir que el otro
// responde a lo que necesitas (Reis) y planes "cuando pase X, hago Y" (Gollwitzer).
//
// Privacidad:
//   - PRIVADO (solo su cuenta): los juegos, lo que adivinó y su moneda de cada día.
//   - COMPARTIBLE (cuando los dos terminan): saldo (qué tan lleno lo siente) y depositos (sus tres monedas favoritas).
import { faltan, planElegido, retomarAnterior, textoFaltan } from "../logic/cochinito";
import { primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;

// `suya`: cómo se dice cuando es de la pareja. Los ids gracias, mi_dia y reirnos vienen de la versión anterior
export const MONEDAS = [
  { id: "mensaje", icono: "mensaje", label: "Un mensaje\na media mañana" },
  { id: "mi_dia", icono: "pregunta", label: "Que pregunte\ncómo me fue", suya: "Que pregunte\ncómo le fue" },
  { id: "cafecito", icono: "cafe", label: "Que me haga\nun cafecito", suya: "Que le haga\nun cafecito" },
  { id: "reirnos", icono: "risa", label: "Reírnos\nde algo" },
  { id: "gracias", icono: "flor", label: "Que me dé\nlas gracias", suya: "Que le dé\nlas gracias" },
  { id: "escuche", icono: "celular", label: "Que me escuche\nsin celular", suya: "Que le escuche\nsin celular" },
  { id: "trastes", icono: "casa", label: "Que lave\nlos trastes" },
  { id: "caminar", icono: "arbol", label: "Salir a\ncaminar" },
  { id: "serie", icono: "tele", label: "Ver una serie\nen pareja" },
];
// Las que solo tenía la versión anterior: alguien pudo haberla terminado antes
const MONEDAS_ANTES = [
  { id: "abrazo", icono: "corazon", label: "Un abrazo" },
  { id: "buenos_dias", icono: "mensaje", label: "Un mensaje de buenos días" },
  { id: "te_acuerdes", icono: "pregunta", label: "Acordarse de lo que se cuentan" },
  { id: "detalle", icono: "corazon", label: "Un detalle sorpresa" },
];
export const monedasDe = ids => (Array.isArray(ids) ? ids : []).map(id => [...MONEDAS, ...MONEDAS_ANTES].find(m => m.id === id)).filter(Boolean);

const JUEGO = {
  tipo: "escenas",
  pieza: "juego",
  campo: "juego",
  titulo: "¿Mete o saca moneda?",
  subtitulo: "Este cochinito guarda el cariño de los dos.\nLo bonito mete monedas. Lo que lastima las saca.",
  bandeja: "Lee lo que pasó",
  pregunta: "¿Qué pasa con el cochinito?",
  // Lo que lastima siempre lo hace "tú", para no señalar a la pareja
  escenas: [
    { id: "entrevista", texto: "{pareja} se acordó de tu entrevista\ny te preguntó cómo te fue", correcta: "mete", porque: "Acordarse de lo tuyo es decirte “me importas”." },
    { id: "sarcasmo", texto: "Llega tarde y le dices con sarcasmo:\n“¡Qué milagro!”", correcta: "saca", porque: "El sarcasmo lastima aunque suene a broma. Ayuda más decir “me preocupé”." },
    { id: "meme", texto: "{pareja} te manda un meme\nque le recordó a ti", correcta: "mete", porque: "Es chiquito y cuenta: dice “pensé en ti”." },
    { id: "celular", texto: "Te cuenta su día y le contestas\nsin dejar de ver el celular", correcta: "saca", porque: "No hubo pelea, pero puede sentirse como “no me importa”. Voltear a ver ayuda." },
    { id: "gracias", texto: "Le dices: “Gracias por lavar los trastes,\nme salvaste el día”", correcta: "mete", porque: "Un gracias que dice por qué llega mucho más." },
    { id: "perdon", texto: "Le hablas feo y al ratito le dices:\n“Perdón por el tono”", correcta: "mete", porque: "Una moneda salió, y pedir perdón mete otra. Reparar también es cariño." },
  ],
  mete: "Mete moneda",
  saca: "Saca moneda",
  resultado: { mete: "Aquí entra una moneda", saca: "Aquí sale una moneda" },
  pista: "Toca una respuesta. Te decimos por qué.",
  cuenta: "Situación {n} de {total}",
  boton: "Siguiente",
  ocultarBotonHastaHecho: true,
  siguiente: "cinco",
};

const CINCO = {
  tipo: "cinco",
  pieza: "cinco",
  titulo: "Una sale, cinco entran",
  subtitulo: "Discutir es normal y a veces se sale una moneda.\nEstos gestos ayudan a meter otras.",
  dijiste: "Se te salió decir:\n“Tú siempre igual”",
  bandeja: "Toca cinco gestos que ayudarían",
  campo: "gestos",
  modo: "checkbox",
  max: 5,
  opciones: [
    { id: "escuchar", label: "Escuchar sin\ninterrumpir" },
    { id: "razon", label: "Decir “en eso\ntienes razón”" },
    { id: "perdon", label: "Pedir perdón\npor el tono" },
    { id: "preguntar", label: "Preguntar “¿tú\ncómo lo ves?”" },
    { id: "chiste", label: "Hacer un chiste\nque relaje" },
    { id: "calma", label: "Decir “te quiero,\nvamos con calma”" },
  ],
  porqueTitulo: "¿Por qué cinco?",
  porque: "John Gottman, psicólogo, observó que las parejas estables tienen unos cinco momentos buenos por uno malo al discutir. Es una pista, no una cuenta.",
  boton: r => (faltan(r.gestos, 5) ? textoFaltan(faltan(r.gestos, 5)) : "Siguiente"),
  lista: r => faltan(r.gestos, 5) === 0,
  siguiente: "hoy",
};

const HOY = {
  tipo: "hoy",
  pieza: "hoy",
  titulo: "¿Cómo lo sientes hoy?",
  subtitulo: "Piensa en las últimas dos semanas.\n¿Qué tan lleno está su cochinito de cariño?",
  bandeja: "Toca el que más se parezca",
  campo: "saldo",
  niveles: [
    { valor: 1, label: "Vacío", monedas: 0, texto: "Se vale sentirlo así, y se vale decirlo." },
    { valor: 2, label: "Poquito", monedas: 2, texto: "Hay algo guardado y mucho espacio para más." },
    { valor: 3, label: "A la mitad", monedas: 5, texto: "Hay cariño guardado y espacio para más." },
    { valor: 4, label: "Casi lleno", monedas: 8, texto: "Hay bastante guardado para los días difíciles." },
    { valor: 5, label: "Lleno", monedas: 11, texto: "Qué bonito momento. Disfrútenlo." },
  ],
  cierre: "No hay culpables: es cómo lo sientes hoy.",
  antes: { titulo: "No hay respuesta mala", texto: "Contesta lo que sientes tú,\naunque tu pareja lo sienta distinto." }, // antes de elegir
  privacidad: "Tu pareja verá tu respuesta cuando los dos terminen.",
  boton: "Siguiente",
  lista: r => !!r.saldo,
  siguiente: "favoritas",
};

const FAVORITAS = {
  tipo: "favoritas",
  pieza: "favoritas",
  titulo: "Tus monedas favoritas",
  subtitulo: "A cada persona le llenan cosas distintas.\nElige las tres que más te llenan a ti.",
  campo: "depositos",
  modo: "checkbox",
  max: 3,
  opciones: MONEDAS,
  listo: "¡Ya tienes tus tres!",
  secreto: "Tu pareja las verá cuando los dos terminen. Por ahora son tu secreto.",
  boton: "Guardar mis monedas",
  lista: r => faltan(r.depositos, 3) === 0,
  siguiente: "adivina",
};

const ADIVINA = {
  tipo: "adivina",
  pieza: "adivina",
  titulo: "Adivina sus monedas",
  subtitulo: "¿Qué tres cosas le llenan más a tu pareja?\nNo tienes que saberlo: es un juego.",
  imagino: "Lo que imagino",
  bandeja: "Toca las que crees que eligió",
  campo: "adivino",
  modo: "checkbox",
  max: 3,
  opciones: MONEDAS,
  cuandoTitulo: "¿Cuándo se descubren?",
  cuando: "Cuando los dos terminen, verán las reales. Si no le atinas, ¡qué bien! Ya sabes algo nuevo de tu pareja.",
  boton: r => (faltan(r.adivino, 3) ? textoFaltan(faltan(r.adivino, 3)) : "Siguiente"),
  lista: r => faltan(r.adivino, 3) === 0,
  siguiente: "moneda",
};

const MONEDA = {
  tipo: "moneda",
  pieza: "moneda",
  titulo: "Tu moneda de cada día",
  subtitulo: `Elige un detalle chiquito para tu pareja.\nLo haces tú, una vez al día, durante ${DIAS} días.`,
  accionTitulo: "1. ¿Qué vas a hacer?",
  // `label` va a la rutina; `corto` es cómo se parte en la tarjeta; `plan`, cómo se dice en "Así queda tu plan"
  acciones: [
    { id: "preguntar", label: "Preguntarle cómo le fue", corto: "Preguntarle\ncómo le fue", plan: "le voy a preguntar cómo le fue", icon: "burbuja-corazon" },
    { id: "gusto", label: "Decirle algo que me gustó", corto: "Decirle algo\nque me gustó", plan: "le voy a decir algo que me gustó", icon: "estrella" },
    { id: "cafecito", label: "Hacerle un cafecito", corto: "Hacerle\nun cafecito", plan: "le voy a hacer un cafecito", icon: "taza" },
    { id: "mensaje", label: "Mandarle un mensaje bonito", corto: "Mandarle un\nmensaje bonito", plan: "le voy a mandar un mensaje bonito", icon: "sobre-corazon" },
  ],
  propia: { label: "Escribir otra idea", placeholder: "Ej. Dejarle una notita", max: 40, icon: "regalo" },
  momentoTitulo: "2. ¿En qué momento?",
  momentoTexto: "Pégalo a algo que ya haces para que no se te olvide.",
  momentos: [
    { id: "despertar", label: "Al despertar" },
    { id: "comer", label: "A la hora de comer" },
    { id: "tarde", label: "Al vernos en la tarde" },
    { id: "dormir", label: "Antes de dormir" },
  ],
  planTitulo: "Así queda tu plan",
  planVacio: "Elige qué vas a hacer y en qué momento", // antes de elegir
  privado: "Solo tú lo ves en tu rutina.",
  boton: "Guardar en mi rutina",
  lista: r => { const x = planElegido(MONEDA, r); return !!x.accion && !!x.momento; },
  pendiente: r => { const x = planElegido(MONEDA, r); return primeraFalta([x.accion, "Falta elegir qué harás"], [x.momento, "Falta elegir cuándo"]); }, // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, comparte, da bambú y pone la moneda en la rutina
  siguiente: "final",
};

export const SEMILLA_BANCO = {
  id: "semilla8",
  mundo: "cochinito",
  caminoId: "positive_sentiment", // conserva la parada vieja del Camino
  caminoTitulo: "Sumar cariño", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  bambu: 20,
  premiarSiYaLeida: true,
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["juego", "favoritas", "moneda"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"
  retomar: retomarAnterior,

  // Solo esto se comparte con la pareja, y se ve cuando los dos terminan
  compartir: ["saldo", "depositos"],

  // Al abrirla ya terminada: los dos cochinitos.
  mochi: {
    titulo: "Sus dos cochinitos",
    abierto: "Los dos terminaron. Esto contestó cada quien.",
    tituloEspera: "Tu cochinito está listo",
    esperando: "Verán las respuestas de los dos cuando {pareja} termine",
    tuyas: "Tus monedas favoritas",
    suyas: "Las monedas favoritas de {pareja}",
    atinaste: { todas: "¡Le atinaste a todas!", algunas: "Le atinaste a {n} de {total}", ninguna: "No le atinaste, y ya sabes algo nuevo" },
    marca: "Las que tienen palomita son las que adivinaste.",
    sienten: "Qué tan lleno lo sienten",
    tu: "Tú",
    retro: {
      bajito: "Es momento de meter monedas, sin buscar culpables.",
      distinto: "Cada quien lo vive distinto. Pregúntense qué les haría sentirlo más lleno.",
      parecido: "Lo sienten parecido. Sigan así: cada día cuenta.",
    },
    platicar: "Para platicar: ¿qué moneda te gustaría recibir esta semana?",
    boton: "Volver al camino",
  },

  portada: { etiqueta: "Semilla no.7", titulo: "El cochinito del cariño", boton: "Empezar" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "El cochinito del cariño",
      subtitulo: "Imagina que su relación tiene una alcancía.\nEn vez de dinero, guarda el cariño de los dos.",
      // APROBADO 27 dic 2026: `funciona` en dos fichas y la lista de lo que van a hacer
      funciona: [
        { titulo: "Algo bonito", texto: "mete una moneda", flecha: "mete" },
        { titulo: "Algo que lastima", texto: "saca una moneda", flecha: "saca" },
      ],
      bandeja: "Hoy vas a…",
      pasos: ["Jugar: ¿mete o saca moneda?", "Elegir los gestos que más te llenan", "Elegir un detalle para cada día"],
      nota: "Unos 6 minutos, cada quien en su teléfono. Al final verán las respuestas de los dos.",
      boton: "Empezar",
      siguiente: "juego",
    },
    juego: JUEGO,
    cinco: CINCO,
    hoy: HOY,
    favoritas: FAVORITAS,
    adivina: ADIVINA,
    moneda: MONEDA,
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla se ven los dos cochinitos
      titulo: "¡Cochinito lleno!",
      subtitulo: "Ya sabes qué le mete cariño a su relación.\nAhora toca hacerlo poquito a poquito.",
      bandeja: "Tu hábito ya está en tu rutina", // APROBADO 27 dic 2026
      dias: DIAS,
      nota: "Está en Raíces y solo tú lo ves. Si un día se te pasa, sigues al siguiente. No pierdes nada.",
      boton: "Ver mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  resultado: (r = {}) => {
    const { accion, momento } = planElegido(MONEDA, r);
    return {
      saldo: r.saldo ?? null,
      depositos: r.depositos || [],
      adivino: r.adivino || [],
      moneda: accion && momento ? { id: accion.id, texto: accion.label, detalle: momento.label, icon: accion.icon } : null,
      completadaEn: new Date().toISOString(),
    };
  },

  // Al terminar, su moneda va a la rutina privada "Yo" por 14 días. No se le avisa a la pareja y no va a acuerdos.
  habitoYo: ({ moneda }) => (moneda ? { texto: moneda.texto, detalle: moneda.detalle, icon: moneda.icon, color: "#f8cfe0", para: "yo", dias: DIAS, sinAcuerdo: true } : null),
};
