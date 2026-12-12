// Semilla "Reestructuración Cognitiva" (TCC). Ocupa la parada "cognitive_restructuring" del Camino (etapa Flor).
// Todo el contenido y los caminos viven aquí; el motor (LessonFlow) es el mismo de las otras semillas.
//
// Textos: copiados EXACTOS de la spec "Mochi · Semilla Reestructuración Cognitiva" (9 dic 2026).
// PROPUESTO = texto que no viene en la spec o que propuso Claude; pendiente de que Johana lo apruebe.
// TODO_TEXTO = texto que falta escribir; no se muestra hasta que exista.
//
// Flujo (11 pasos; la barra avanza uno por pantalla):
//   portada → panda → triangulo → gafas (×5 frases) → pensamiento → detective → alternativas → bifurcacion
//   bifurcacion: "Un malentendido de todos los días" → juntos; las otras dos → cuidado → juntos
//   juntos ("Juntar mochi": termina la semilla, +5 bambú y reto de 7 días) → listo
//
// Privacidad: todo es privado salvo lo que la persona elige compartir en "juntos".
// La bifurcación, la intensidad, el detective y las gafas nunca se comparten.
import { TODO_TEXTO } from "./textos";
import { alternativasListas, textoListo } from "../logic/leccionFlow";

// Ilustraciones de Canva (PNG con fondo transparente). Si falta un archivo, PandaArt muestra un placeholder.
// w × h = proporción del original en Canva.
const DIR = "/lessons/tcc";
export const IMG_TCC = {
  portada: { src: `${DIR}/tcc_portada.png`, w: 300, h: 200 }, // MAHdNBPmqws · detective + signo de interrogación
  celular: { src: `${DIR}/tcc_celular.png`, w: 260, h: 194 }, // MAHdNCT16j4 · panda mirando su celular
  triangulo: { src: `${DIR}/tcc_triangulo.png`, w: 230, h: 186 }, // MAHdNPPbBsM · panda en el triángulo
  gafas: { src: `${DIR}/tcc_gafas.png`, w: 300, h: 151 }, // MAHdNFLAVz0 · gafas chistosas
  detective: { src: `${DIR}/tcc_detective.png`, w: 300, h: 151 }, // MAHdNDXQTQw · detective con lupa
  caminos: { src: `${DIR}/tcc_caminos.png`, w: 260, h: 194 }, // MAHdNFnFoes · frente a dos caminos
  abrazo: { src: `${DIR}/tcc_abrazo.png`, w: 240, h: 194 }, // MAHdNPlqWI0 · pandas abrazados
  te: { src: `${DIR}/tcc_te.png`, w: 240, h: 194 }, // MAHdNOlCkQk · té y mochi rosa
  celebrando: { src: `${DIR}/tcc_celebrando.png`, w: 260, h: 210 }, // MAHdNGkpR3o · pandas celebrando
};

// Qué se comparte según la elección de la pantalla 10 (por defecto: solo las alternativas)
const COMPARTIR = { nada: [], alternativas: ["alternativas"], todo: ["pensamiento", "alternativas"] };
const COMPARTIR_POR_DEFECTO = "alternativas";
const eleccionCompartir = r => (COMPARTIR[r.compartir] ? r.compartir : COMPARTIR_POR_DEFECTO);

const PREGUNTA_PENSAMIENTO = "¿Qué pensamiento negativo se repite sobre tu pareja?";
const PREGUNTA_ALTERNATIVAS = "¿Puedes encontrar dos explicaciones alternativas?";

export const SEMILLA_COGNITIVA = {
  id: "semilla_tcc",
  caminoId: "cognitive_restructuring", // conserva la parada vieja del Camino
  totalPasos: 11,
  inicio: "panda",
  bambu: 5,

  compartir: r => COMPARTIR[eleccionCompartir(r)],

  // Vista del mochi al abrir la semilla terminada desde el Camino (MochiRespuestas).
  // Mismos textos que el mochi de la Semilla no.5.
  mochi: {
    color: "rosa",
    esperando: "Tu mitad está lista. Se abre cuando {pareja} termine la semilla.",
    parejaLista: "{pareja} ya puso su mitad. Termina la semilla para abrirlas.",
    abierto: "",
    vacio: "",
    boton: "Volver a mis semillas",
    secciones: [
      { campo: "pensamiento", titulo: PREGUNTA_PENSAMIENTO },
      { campo: "alternativas", titulo: PREGUNTA_ALTERNATIVAS },
    ],
  },

  // 1
  portada: {
    paso: 1,
    etiqueta: "TCC · Terapia Cognitivo-Conductual",
    titulo: "Reestructuración cognitiva",
    texto: "Lo que pensamos sobre lo que pasa influye mucho en cómo nos sentimos. Muchas veces la mente interpreta una situación en automático, en segundos, y reaccionamos a esa interpretación más que a los hechos. Aprender a notar y cuestionar esos pensamientos automáticos nos da más libertad para elegir cómo responder.",
    imagen: IMG_TCC.portada,
    boton: "Empezar",
  },

  pantallas: {
    // 2 · Tocar una opción avanza; no hay respuesta correcta
    panda: {
      tipo: "opcion_grande",
      paso: 2,
      imagenDespuesDelTitulo: true,
      imagen: IMG_TCC.celular,
      titulo: "“No me respondió” ¿Qué pensó el panda?",
      campo: "pensoPanda",
      opciones: [
        { id: "ignorando", label: "“Me está ignorando”" },
        { id: "ocupado", label: "“Seguro está ocupado”" },
      ],
      siguiente: "triangulo",
    },

    // 3 · Se resalta el camino que eligió en la 2
    triangulo: {
      tipo: "triangulo",
      paso: 3,
      titulo: "El triángulo de la TCC",
      subtitulo: "Pensamientos, emociones y comportamientos están conectados y se influyen entre sí.",
      etiqueta: "“No me respondió”",
      campo: "pensoPanda",
      caminos: [
        { id: "ignorando", texto: "“Me está ignorando” → enojo → le contesto seco" },
        { id: "ocupado", texto: "“Seguro está ocupado” → calma → le escribo más tarde" },
      ],
      texto: "También funciona al revés: cuando ya estamos enojados, la mente busca pensamientos que confirmen ese enojo. Por eso vale la pena hacer una pausa antes de creerle todo a la mente.",
      imagen: IMG_TCC.triangulo,
      boton: "Continuar",
      siguiente: "gafas",
    },

    // 4 · Juego de las gafas: 5 rondas, sin penalización
    gafas: {
      tipo: "gafas",
      paso: 4,
      titulo: "¿Qué gafas trae puestas?",
      imagen: IMG_TCC.gafas,
      frases: [
        { id: "lectura", frase: "“Ya sé lo que está pensando”", correcta: "lectura_mente" },
        { id: "siempre", frase: "“Siempre hace lo mismo”", correcta: "generalizacion" },
        { id: "culpa", frase: "“Está de malas por mi culpa”", correcta: "personalizacion" },
        { id: "arreglo", frase: "“Esto ya no tiene arreglo”", correcta: "catastrofismo" },
        { id: "egoista", frase: "“Es un egoísta”", correcta: "etiquetado" },
      ],
      opciones: [
        { id: "lectura_mente", label: "Lectura de mente" },
        { id: "generalizacion", label: "Generalización" },
        { id: "personalizacion", label: "Personalización" },
        { id: "catastrofismo", label: "Catastrofismo" },
        { id: "etiquetado", label: "Etiquetado" },
      ],
      boton: "Comprobar",
      botonSiguiente: "Continuar", // PROPUESTO: revisar (la spec no dice qué botón lleva a la siguiente frase)
      aviso: "Las gafas son para revisar tus propios pensamientos, no los de tu pareja 🕶️", // PROPUESTO: revisar (Claude)
      siguiente: "pensamiento",
    },

    // 5 · Privada
    pensamiento: {
      tipo: "pensamiento",
      paso: 5,
      titulo: PREGUNTA_PENSAMIENTO,
      privado: "Esto solo lo verás tú",
      pistas: [
        { label: "“Siempre…”", inserta: "Siempre " },
        { label: "“Nunca…”", inserta: "Nunca " },
        { label: "“Ya sé lo que…”", inserta: "Ya sé lo que " },
        { label: "“Es un…”", inserta: "Es un " },
      ],
      placeholder: "Escribe tu pensamiento…",
      campo: "pensamiento",
      medidor: { titulo: "¿Qué tan fuerte lo sientes?", campo: "intensidadAntes" },
      boton: "Investigarlo 🔍",
      siguiente: "detective",
    },

    // 6 · Privada; responder es opcional
    detective: {
      tipo: "detective",
      paso: 6,
      titulo: "La técnica del detective",
      subtitulo: "Investígalo antes de creerlo",
      imagen: IMG_TCC.detective,
      campoPensamiento: "pensamiento",
      campo: "detective",
      pistas: [
        { id: "a_favor", label: "¿Qué evidencia tengo a favor?" },
        { id: "en_contra", label: "¿Y en contra?" },
        { id: "amiga", label: "¿Qué le diría a una amiga en esta situación?" },
        { id: "otra", label: "¿Hay otra explicación posible?" },
      ],
      ayuda: "Toca cada pista para responderla",
      boton: "Continuar",
      siguiente: "alternativas",
    },

    // 7 · Basta con una explicación para avanzar
    alternativas: {
      tipo: "alternativas",
      paso: 7,
      titulo: "Busca tres explicaciones alternativas",
      campoPensamiento: "pensamiento",
      campo: "alternativas",
      placeholders: ["1. Escribe otra explicación…", "2. …", "3. …"],
      ayuda: "💡 ¿Qué le dirías a una amiga? ¿Hay otra explicación posible?",
      medidor: { titulo: "Ahora, ¿qué tan fuerte lo sientes?", campo: "intensidadDespues", porDefectoDe: "intensidadAntes", antesDe: "intensidadAntes" },
      boton: "Continuar",
      siguiente: "bifurcacion",
    },

    // 8 · Privada: nunca se comparte ni se avisa a la pareja
    bifurcacion: {
      tipo: "opcion_grande",
      paso: 8,
      imagen: IMG_TCC.caminos,
      titulo: "¿Esto es un malentendido o algo que de verdad te lastima?",
      campo: "bifurcacion",
      opciones: [
        { id: "malentendido", label: "Un malentendido de todos los días" },
        { id: "me_lastima", label: "Un patrón que de verdad me lastima" },
        { id: "me_costo", label: "Me costó encontrar explicaciones amables" },
      ],
      siguiente: r => (r.bifurcacion === "malentendido" ? "juntos" : "cuidado"),
    },

    // 9 · Solo para "me lastima" y "me costó"
    cuidado: {
      tipo: "cuidado",
      paso: 9,
      imagen: IMG_TCC.abrazo,
      titulo: "Un cuidado importante",
      texto: "Buscar explicaciones más amables ayuda mucho con los malentendidos de todos los días. Pero si hay un patrón que de verdad te lastima, tu malestar merece ser escuchado. La idea es ver con más claridad, también cuando lo que vemos es un problema real que hay que hablar.",
      tarjeta: {
        titulo: "Banco emocional",
        texto: "Si te das cuenta de que te cuesta mucho encontrar explicaciones amables, puede ser señal de que su banco emocional necesita depósitos.",
        firma: "Dr. y Dra. Gottman",
      },
      // Recurso de ayuda para casos con miedo, control o violencia. Pendiente de Johana; no se muestra hasta tener texto.
      recurso: TODO_TEXTO,
      boton: "Continuar",
      siguiente: "juntos",
    },

    // 10 · Elige qué compartir; "Juntar mochi" termina la semilla
    juntos: {
      tipo: "juntos",
      paso: 10,
      imagen: IMG_TCC.te,
      titulo: "Reflexionen juntos",
      subtitulo: "Cada quien responde su mitad del mochi",
      tarjeta: {
        titulo: "Preguntas para los dos",
        preguntas: [PREGUNTA_PENSAMIENTO, PREGUNTA_ALTERNATIVAS, "¿Hay algo que en realidad necesitan hablar?"],
      },
      campo: "compartir",
      porDefecto: COMPARTIR_POR_DEFECTO,
      // PROPUESTO: revisar (la spec describe las tres opciones pero no sus textos)
      opciones: [
        { id: "nada", label: "Nada" },
        { id: "alternativas", label: "Solo mis explicaciones alternativas" },
        { id: "todo", label: "También mi pensamiento" },
      ],
      nota: "Compartir es opcional: tú eliges qué mostrar", // PROPUESTO: revisar (Claude)
      boton: "Juntar mochi",
      completa: true,
      siguiente: "listo",
    },

    // 11
    listo: {
      tipo: "listo_reto",
      paso: 11,
      imagen: IMG_TCC.celebrando,
      titulo: "¡Semilla sembrada!",
      texto: "+5 bambú 🎋 Tu reto se agregó a tus retos diarios.",
      planTitulo: "Reto de la semana",
      planTexto: "Durante una semana, anota un pensamiento negativo que tengas sobre tu pareja. Luego busca tres explicaciones alternativas y observa cómo cambia lo que sientes.",
      planDetalles: ["1 pensamiento al día", "7 días"],
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Reto de 7 días en la rutina personal (privado, no va a Burbuja).
  // Cada día abre una versión corta de las pantallas 5 y 7.
  reto: {
    rutina: true,
    diario: true,
    tipo: "tcc_pensamiento",
    dias: 7,
    texto: "Anota un pensamiento negativo que tengas sobre tu pareja y busca tres explicaciones alternativas.",
  },
  checkinRutina: { boton: "Terminar" },

  // Lo que se guarda al terminar (en los datos privados de la persona).
  // Solo lleva el pensamiento y las alternativas si eligió compartirlos; la bifurcación nunca se guarda aquí.
  resultado: r => {
    const eleccion = eleccionCompartir(r);
    const out = { compartir: eleccion, intensidadAntes: r.intensidadAntes, intensidadDespues: r.intensidadDespues, completadaEn: new Date().toISOString() };
    if (COMPARTIR[eleccion].includes("alternativas")) out.alternativas = alternativasListas(r.alternativas);
    if (COMPARTIR[eleccion].includes("pensamiento") && textoListo(r.pensamiento)) out.pensamiento = r.pensamiento.trim();
    return out;
  },
};
