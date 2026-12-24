// Semilla no.10: Reestructuración Cognitiva (TCC).
// Objetivo: notar un pensamiento automático sobre la pareja, investigarlo y distinguir un malentendido de un problema real.
// Reemplaza a la semilla TCC anterior (semillaCognitiva.config.js) en la misma parada del Camino.
//
// Textos: copiados del encargo "Mochi · Semilla 10 (Reestructuración cognitiva)" (16 dic 2026). TODO_TEXTO = falta.
// Sin "REFLEXIONEN JUNTOS": la autora decidió dejarlo fuera (16 dic 2026).
//
// Privacidad: TODA la semilla es privada. No hay mochi compartido (`compartir` no existe) y nada se le muestra a la pareja;
// la pareja solo ve en el Camino que la parada se completó. Las respuestas viven en los datos privados de la persona
// (teléfono + su documento privado en Firestore), como las demás semillas.
import { venceReto } from "../logic/fechas";
import { textoListo } from "../logic/leccionFlow";
import { TODO_TEXTO } from "./textos";

// Ilustraciones: por ahora se reusan las de la semilla TCC anterior (public/lessons/tcc/), como pidió la autora.
// Cuando existan las de public/lessons/semilla10/ con los nombres del encargo, basta cambiar la ruta aquí.
const tcc = (nombre, w, h) => ({ src: `/lessons/tcc/${nombre}.png`, w, h });
const IMG = {
  lectura_intro: tcc("tcc_portada", 300, 200), // 01_lectura_intro.png
  lectura_triangulo: tcc("tcc_triangulo", 230, 186), // 01_lectura_triangulo.png
  lectura_distorsiones: tcc("tcc_gafas", 300, 151), // 01_lectura_distorsiones.png
  lectura_detective: tcc("tcc_detective", 300, 151), // 01_lectura_detective.png
  lectura_cuidado: tcc("tcc_abrazo", 240, 194), // 01_lectura_cuidado.png
  lectura_practica: tcc("tcc_te", 240, 194), // 01_lectura_practica.png
  noRespondio: tcc("tcc_celular", 260, 194), // 02_noRespondio.png
  distorsion: tcc("tcc_gafas", 300, 151), // 03_distorsion.png
  detective: tcc("tcc_detective", 300, 151), // 05_detective.png (panda con lupa)
  mision: tcc("tcc_caminos", 260, 194), // 08_mision.png
  // 09_sembrada.png: se usa el mochi amarillo con brote del Camino (sembrada.mochiBrote)
};

const PRIVADO = "Todo lo que escribas aquí es solo para ti.";
const TITULO = "Reestructuración Cognitiva";
const AUTOR = "TCC · Terapia Cognitivo-Conductual";
const SALTAR = "Saltar";
const CONTINUAR = "Continuar";

const CUANDO = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

const CUIDADO = {
  titulo: "⚠️ Un cuidado importante",
  texto: "Buscar explicaciones más amables ayuda mucho con los malentendidos de todos los días. Pero si hay un patrón que de verdad te lastima, tu malestar merece ser escuchado. La idea es ver con más claridad, también cuando lo que vemos es un problema real que hay que hablar.",
};

// Las 5 distorsiones. `ejemplo`: la definición de la lección, para la retroalimentación del paso 2.
export const DISTORSIONES = [
  { id: "lectura_mente", label: "Lectura de mente", ejemplo: '"Ya sé lo que está pensando"' },
  { id: "generalizacion", label: "Generalización", ejemplo: '"Siempre hace lo mismo", "Nunca me escucha"' },
  { id: "personalizacion", label: "Personalización", ejemplo: '"Está de malas por mi culpa"' },
  { id: "catastrofismo", label: "Catastrofismo", ejemplo: '"Esto ya no tiene arreglo"' },
  { id: "etiquetado", label: "Etiquetado", ejemplo: '"Es un egoísta"' },
];

// Escala de intensidad 1 a 5 (pasos 4 y 5). TODO ilustración: el encargo no dice qué dibujo lleva cada nivel.
const NIVELES = ["1", "2", "3", "4", "5"];
const EXTREMOS = [TODO_TEXTO, TODO_TEXTO];

// Paso 5: si bajó, cuánto; si se quedó igual o subió, el cuidado importante de la lección
export function retroIntensidad(r = {}) {
  const antes = r.intensidadAntes;
  const ahora = r.intensidadDespues;
  if (!antes || !ahora) return null;
  return ahora < antes ? { texto: `Mira, bajó de ${antes} a ${ahora}.` } : CUIDADO;
}

// Misiones. "Hablar lo que encontré" solo si eligió "Algo que de verdad necesitamos hablar"; si no, "Ponerle nombre…".
// "Diario del detective" fija el ¿Cuándo? en "Esta semana" y desde la rutina abre el Diario privado en ese tipo.
const MISIONES = {
  diario: { id: "diario", label: "Diario del detective por una semana", detalle: "Un pensamiento al día y tres explicaciones alternativas.",
    fija: { cuando: "esta_semana" }, abreDiario: "detective" },
  preguntar: { id: "preguntar", label: "Preguntar antes de suponer", detalle: "Oye, vi que no contestaste, ¿todo bien?" },
  hablar: { id: "hablar", label: "Hablar lo que encontré", detalle: "Usa los cuatro pasos de Comunicación No Violenta." },
  nombrar: { id: "nombrar", label: "Ponerle nombre a una distorsión", detalle: "Cuando aparezca un 'siempre' o 'nunca', nómbralo." },
};
export const misionesTcc = (r = {}) => [MISIONES.diario, MISIONES.preguntar, r.tipo === "hablar" ? MISIONES.hablar : MISIONES.nombrar];

// Tipo "La técnica del detective" del Diario privado (src/content/diario.js). Aparece cuando la persona termina esta semilla.
export const DIARIO_DETECTIVE = {
  id: "detective",
  label: "🔍 La técnica del detective",
  sub: "Cuando tengas un pensamiento negativo sobre tu pareja, investígalo antes de creerlo",
  soloConSemilla: "semilla10",
  prompts: [
    { key: "pensamiento", label: "Escribe un pensamiento negativo reciente sobre tu pareja.", hint: "Por ejemplo: no le importa lo que siento." },
    { key: "a_favor", label: "¿Qué evidencia tengo a favor?", hint: "" },
    { key: "en_contra", label: "¿Y en contra?", hint: "" },
    { key: "amiga", label: "¿Qué le diría a una amiga en esta situación?", hint: "" },
    { key: "otra", label: "¿Hay otra explicación posible?", hint: "" },
  ],
};

const texto = v => (textoListo(v?.texto) ? v.texto.trim() : null);

// Una investigación del detective (pasos 4, 5 y 6). También es lo que guarda "Investigar otro pensamiento".
export function investigacion(r = {}, ahora = Date.now()) {
  return {
    pensamiento: texto(r.pensamiento) || "",
    intensidadAntes: r.intensidadAntes ?? null,
    aFavor: texto(r.aFavor),
    enContra: texto(r.enContra),
    amiga: texto(r.amiga),
    otraExplicacion: texto(r.otraExplicacion),
    intensidadDespues: r.intensidadDespues ?? null,
    tipo: r.tipo ?? null,
    fecha: new Date(ahora).toISOString(),
  };
}

// Pantallas del detective con el pensamiento arriba (todas menos la primera)
const preguntaDetective = (campo, titulo, siguiente) => ({
  tipo: "escribir",
  paso: 4,
  titulo,
  imagen: IMG.detective,
  campo,
  citar: "pensamiento",
  privado: PRIVADO,
  boton: CONTINUAR,
  saltar: SALTAR,
  siguiente,
});

export const SEMILLA_TCC10 = {
  id: "semilla10",
  caminoId: "cognitive_restructuring", // la parada de la semilla TCC anterior
  totalPasos: 6,
  puntos: true,
  bambu: 20,
  premiarSiYaLeida: true, // quien hizo la versión anterior también recibe sus +5 al terminar esta
  atras: true,
  sinPortada: true,
  inicio: "lectura",
  // Pantallas que se repiten con "Investigar otro pensamiento" y lo que guarda cada vez
  repetir: ["pensamiento", "a_favor", "en_contra", "amiga", "otra", "despues", "tipo"],
  resultadoRepetir: r => investigacion(r),

  portada: { etiqueta: "Semilla no.10", titulo: TITULO },

  pantallas: {
    // 01 · Lectura
    lectura: {
      tipo: "lectura",
      botonSiguiente: "Siguiente",
      boton: "Empezar",
      tarjetas: [
        {
          etiqueta: "Semilla no.10",
          titulo: TITULO,
          autor: AUTOR,
          nota: PRIVADO,
          imagen: IMG.lectura_intro,
          texto: "Lo que pensamos sobre lo que pasa influye mucho en cómo nos sentimos. Muchas veces la mente interpreta una situación en automático, en segundos, y reaccionamos a esa interpretación más que a los hechos. Aprender a notar y cuestionar esos pensamientos automáticos nos da más libertad para elegir cómo responder.",
        },
        {
          titulo: "🔺 El triángulo de la TCC",
          imagen: IMG.lectura_triangulo,
          texto: 'Pensamientos, emociones y comportamientos están conectados y se influyen entre sí. Por ejemplo: "No me respondió" → "Me está ignorando" → enojo → le contesto seco. La misma situación con otro pensamiento: "No me respondió" → "Seguro está ocupado" → calma → le escribo más tarde. También funciona al revés: cuando ya estamos enojados, la mente busca pensamientos que confirmen ese enojo. Por eso vale la pena hacer una pausa antes de creerle todo a la mente.',
        },
        {
          titulo: "🕶️ Distorsiones cognitivas comunes",
          imagen: IMG.lectura_distorsiones,
          texto: 'Lectura de mente: "Ya sé lo que está pensando".\nGeneralización: "Siempre hace lo mismo", "Nunca me escucha".\nPersonalización: "Está de malas por mi culpa".\nCatastrofismo: "Esto ya no tiene arreglo".\nEtiquetado: "Es un egoísta".',
        },
        {
          titulo: "🔍 La técnica del detective",
          imagen: IMG.lectura_detective,
          texto: "Cuando tengas un pensamiento negativo sobre tu pareja, investígalo antes de creerlo:\n¿Qué evidencia tengo a favor?\n¿Y en contra?\n¿Qué le diría a una amiga en esta situación?\n¿Hay otra explicación posible?",
        },
        { titulo: CUIDADO.titulo, imagen: IMG.lectura_cuidado, texto: CUIDADO.texto },
        {
          titulo: "✍️ Práctica diaria",
          imagen: IMG.lectura_practica,
          texto: "Durante una semana, anota un pensamiento negativo que tengas sobre tu pareja. Luego busca tres explicaciones alternativas y observa cómo cambia lo que sientes. Si te das cuenta de que te cuesta mucho encontrar explicaciones amables, puede ser señal de que su banco emocional necesita depósitos.",
        },
      ],
      siguiente: "triangulo",
    },

    // 02 · Paso 1 · El triángulo en acción
    triangulo: {
      tipo: "triangulo_camino",
      paso: 1,
      imagen: IMG.noRespondio,
      situacion: "No me respondió",
      titulo: "¿Qué pensarías primero?",
      campo: "triangulo",
      campoOtro: "trianguloOtro",
      esquinas: ["Pensamiento", "Emoción", "Lo que hago"],
      opciones: [
        { id: "ignorando", label: "Me está ignorando", camino: ["Me está ignorando", "Enojo", "Le contesto seco"] },
        { id: "ocupado", label: "Seguro está ocupado", camino: ["Seguro está ocupado", "Calma", "Le escribo más tarde"] },
      ],
      otro: { boton: "Ver el otro camino", titulo: "Misma situación, otro final" },
      texto: "También funciona al revés: cuando ya estamos enojados, la mente busca pensamientos que confirmen ese enojo.",
      boton: CONTINUAR,
      siguiente: "distorsion",
    },

    // 03 · Paso 2 · Atrapa la distorsión (una frase por pantalla)
    distorsion: {
      tipo: "escenas",
      paso: 2,
      titulo: "Atrapa la distorsión",
      imagen: IMG.distorsion,
      campo: "quiz",
      opciones: DISTORSIONES.map(({ id, label, ejemplo }) => ({ id, label, retro: { texto: ejemplo } })),
      escenas: [
        { id: "tarde", texto: "Siempre llega tarde", correcta: "generalizacion" },
        { id: "molesto", texto: "Ya sé que está molesto conmigo", correcta: "lectura_mente" },
        { id: "culpa", texto: "Está de malas por mi culpa", correcta: "personalizacion" },
        { id: "arreglo", texto: "Esto ya no tiene arreglo", correcta: "catastrofismo" },
        { id: "egoista", texto: "Es un egoísta", correcta: "etiquetado" },
      ],
      acierto: "¡Atrapada!",
      boton: CONTINUAR,
      siguiente: "mias",
    },

    // 04 · Paso 3 · ¿Cuáles se te aparecen más a ti?
    mias: {
      tipo: "elegir_varias",
      paso: 3,
      modo: "checkbox",
      max: 3,
      titulo: "¿Cuáles se te aparecen más a ti?",
      contador: "{n} de {max}",
      campo: "misDistorsiones",
      opciones: DISTORSIONES.map(({ id, label }) => ({ id, label })),
      retro: { texto: "A todos se nos aparecen. Notarlas ya es la mitad del trabajo." },
      nota: PRIVADO,
      boton: CONTINUAR,
      saltar: SALTAR,
      siguiente: "pensamiento",
    },

    // 05 · Paso 4 · La técnica del detective (una pantalla por campo; la primera no se puede saltar)
    pensamiento: {
      tipo: "escribir",
      paso: 4,
      titulo: "Escribe un pensamiento negativo reciente sobre tu pareja",
      imagen: IMG.detective,
      placeholder: "Por ejemplo: no le importa lo que siento.",
      campo: "pensamiento",
      privado: PRIVADO,
      escala: { titulo: "¿Qué tan fuerte se siente?", campo: "intensidadAntes", niveles: NIVELES, extremos: EXTREMOS },
      boton: CONTINUAR,
      siguiente: "a_favor",
    },
    a_favor: preguntaDetective("aFavor", "¿Qué evidencia tengo a favor?", "en_contra"),
    en_contra: preguntaDetective("enContra", "¿Y en contra?", "amiga"),
    amiga: preguntaDetective("amiga", "¿Qué le diría a una amiga en esta situación?", "otra"),
    otra: preguntaDetective("otraExplicacion", "¿Hay otra explicación posible?", "despues"),

    // 06 · Paso 5 · La misma escala del paso 4
    despues: {
      tipo: "escala",
      paso: 5,
      titulo: "¿Qué tan fuerte se siente ahora?",
      campo: "intensidadDespues",
      niveles: NIVELES,
      extremos: EXTREMOS,
      citar: "pensamiento",
      retro: retroIntensidad,
      privado: PRIVADO,
      boton: CONTINUAR,
      saltar: SALTAR,
      siguiente: "tipo",
    },

    // 07 · Paso 6 · ¿Qué fue esto?
    tipo: {
      tipo: "elegir_una",
      paso: 6,
      titulo: "¿Qué fue esto?",
      campo: "tipo",
      opciones: [
        { id: "malentendido", label: "Un malentendido", retro: { texto: "Listo. Ya lo viste más claro." } },
        { id: "hablar", label: "Algo que de verdad necesitamos hablar",
          retro: { texto: "Tu malestar merece ser escuchado. La semilla de Comunicación No Violenta te ayuda a decirlo." } },
        { id: "no_se", label: "No sé todavía", retro: { texto: "Está bien. Obsérvalo unos días más." } },
      ],
      privado: PRIVADO,
      boton: CONTINUAR,
      saltar: SALTAR,
      siguiente: "mision",
    },

    // 08 · Misión
    mision: {
      tipo: "elegir_plan",
      titulo: "Elige tu misión",
      imagen: IMG.mision,
      campo: "accion",
      opciones: misionesTcc,
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 09
    sembrada: {
      tipo: "sembrada",
      mochiBrote: true, // el mochi amarillo con brote del Camino, en lugar de 09_sembrada.png
      sinAtras: true,
      titulo: "¡Semilla sembrada!",
      premio: "+20 bambú",
      texto: "Tu misión ya está en tu rutina de Raíces 🌱",
      planTitulo: "Misión de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Al volver a abrirla (SemillaCompletadaPrivada): sus respuestas, "Investigar otro pensamiento" y las investigaciones
  completada: {
    privada: true,
    nota: PRIVADO,
    lista: "investigaciones",
    detalle: [["aFavor", "a_favor"], ["enContra", "en_contra"], ["amiga", "amiga"], ["otraExplicacion", "otra"]],
    tipo: "tipo",
    repetir: "Investigar otro pensamiento",
    investigacionesTitulo: TODO_TEXTO,
    borrar: TODO_TEXTO, // etiqueta del botón para borrar una investigación (lector de pantalla)
    ver: TODO_TEXTO, // etiqueta del botón para ver las respuestas de una investigación (lector de pantalla)
    propias: ["triangulo", "mias"],
    boton: "Volver a mis semillas",
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: { rutina: true, tipo: "tcc", campoTexto: "accion", vence: venceReto, extra: op => (op.abreDiario ? { abreDiario: op.abreDiario } : {}) },

  // Check-in en la rutina cuando vence: mismos textos de las Semillas no.7 a no.9
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO },
  },

  // Lo que se guarda al terminar, en los datos privados (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => {
    const ahora = Date.now();
    return {
      triangulo: r.triangulo ?? null,
      quiz: { terminado: r.quiz?.terminado === true },
      misDistorsiones: Array.isArray(r.misDistorsiones) ? r.misDistorsiones : [],
      investigaciones: textoListo(r.pensamiento?.texto) ? [investigacion(r, ahora)] : [],
      completadaEn: new Date(ahora).toISOString(),
    };
  },
};
