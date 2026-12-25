// Semilla no.11: Aceptación y Compromiso (ACT · Terapia de Aceptación y Compromiso).
// Objetivo: hacerle espacio a una emoción difícil y elegir una acción desde los valores.
//
// Textos: copiados del encargo de la Semilla 11, con lo que la autora aprobó el 16 dic 2026:
//   - "Desde el/la …" arriba de cada misión, con el artículo de cada valor.
//   - "Ser una persona honesta conmigo y contigo" (en lugar de "Ser honesto…", para que le quede a cualquiera).
//   - Reemplaza en el Camino a la lección vieja "La aceptación y el compromiso" (la vieja sigue en lecciones.js).
//   - "REFLEXIONEN JUNTOS" también aparece en la semilla completada.
//
// Privacidad:
//   - COMPARTIBLE (mochi, cuando los dos terminan): solo valores (paso 5, la brújula).
//   - PRIVADO (solo su cuenta): pelota, emoción, metaValor, cincoAnos y el reto.
//   - SOLO EN ESTE TELÉFONO: la defusión (pensamiento y escalas). Nunca se guarda en la cuenta;
//     src/logic/defusion.js la escribe en localStorage y solo guarda la última vez.
import { GUIA_REFLEXIONEN, AYUDA_MISION } from "./textos";
import { venceReto } from "../logic/fechas";
import { fraseDefusion, sinQueInicial, bajo, textoDefusion, guardarDefusion } from "../logic/defusion";
import { primeraFalta } from "../logic/leccionFlow";

// Diseño: el estanque (src/lessons/mundos/estanque), 17 pantallas aprobadas por la autora el 24 dic 2026.
// `tituloMundo`, `bandeja` y `explica` solo se usan ahí.

// Ilustraciones de la autora (solo sin el mundo): van en public/lessons/semilla11/ con estos nombres.
// Mientras falte el archivo, la pantalla deja el espacio con su nombre.
const img = (nombre, w = 300, h = 200) => ({ src: `/lessons/semilla11/${nombre}.png`, w, h });

const PRIVADO = "Esto solo lo verás tú";
const COMPARTIDO = "Tu pareja lo verá cuando los dos contesten.";
const TITULO = "Aceptación y Compromiso";
const AUTOR = "ACT · Terapia de Aceptación y Compromiso";

const CUANDO_11 = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

// Texto de la lección (no cambiar nada)
const MAREA = {
  titulo: "🌊 Luchar contra la marea",
  texto: "Intentar suprimir una emoción es como tratar de mantener una pelota bajo el agua: cansa muchísimo y al final sale con más fuerza. Aceptar significa dejar de pelearte con lo que sientes. Desde ahí tienes más energía para decidir qué hacer.",
};
const REFLEXIONEN = {
  titulo: "🤔 REFLEXIONEN JUNTOS",
  tituloMundo: "Reflexionen juntos",
  preguntas: [
    "¿En qué situación has estado luchando contra lo que sientes?",
    "¿Qué valor quieres que guíe tu forma de amar?",
    "¿Qué harías distinto si actuaras desde él?",
  ],
};

// Paso 5 · los valores y la misión que sale de cada uno (pantalla 08)
export const VALORES = [
  { id: "carino", label: "Cariño", desde: "Desde el cariño", mision: "Decirle algo tierno sin razón", ejemplo: '"Me gusta estar contigo."' },
  { id: "honestidad", label: "Honestidad", desde: "Desde la honestidad", mision: "Decirle algo que siento aunque me cueste", ejemplo: '"Ayer me sentí lejos de ti."' },
  { id: "paciencia", label: "Paciencia", desde: "Desde la paciencia", mision: "Esperar a que termine de hablar antes de contestar", ejemplo: '"Respira y escucha hasta el final."' },
  { id: "humor", label: "Humor", desde: "Desde el humor", mision: "Hacerle reír cuando tenga un día pesado", ejemplo: '"Un meme, una cara chistosa."' },
  { id: "respeto", label: "Respeto", desde: "Desde el respeto", mision: "Preguntarle su opinión antes de decidir algo de los dos", ejemplo: '"¿Tú qué piensas?"' },
  { id: "generosidad", label: "Generosidad", desde: "Desde la generosidad", mision: "Hacer algo por mi pareja sin que me lo pida", ejemplo: '"Prepararle su café."' },
  { id: "valentia", label: "Valentía", desde: "Desde la valentía", mision: "Hablar de algo que he estado evitando", ejemplo: '"Empieza con algo pequeño."' },
  { id: "curiosidad", label: "Curiosidad", desde: "Desde la curiosidad", mision: "Preguntarle algo que no sé de su vida", ejemplo: '"¿Qué querías ser de grande?"' },
  { id: "lealtad", label: "Lealtad", desde: "Desde la lealtad", mision: "Hablar bien de mi pareja frente a otras personas", ejemplo: '"Cuéntale a alguien algo que admiras de tu pareja."' },
  { id: "ternura", label: "Ternura", desde: "Desde la ternura", mision: "Darle un abrazo largo sin decir nada", ejemplo: '"Solo estar."' },
];

const ACCION_PROPIA = { id: "propia", label: "Una acción que cuesta", detalle: '"Elige algo pequeño desde ese lugar, aunque dé miedo."', abreCampo: true };

// Las 2 primeras misiones: las de los 2 primeros valores que eligió. Si eligió 1, la otra es Paciencia
// (o Cariño, si ya eligió Paciencia). Si no eligió ninguno, Paciencia y Cariño. Siempre al final: la acción propia.
export function valoresDeMision(valores) {
  const elegidos = (Array.isArray(valores) ? valores : []).filter(id => VALORES.some(v => v.id === id)).slice(0, 2);
  for (const extra of ["paciencia", "carino"]) if (elegidos.length < 2 && !elegidos.includes(extra)) elegidos.push(extra);
  return elegidos;
}
export function misionesAct(respuestas) {
  return [
    ...valoresDeMision(respuestas?.valores).map(id => VALORES.find(v => v.id === id))
      .map(v => ({ id: `valor_${v.id}`, valor: v.id, label: v.mision, detalle: v.ejemplo, etiqueta: v.desde })),
    ACCION_PROPIA,
  ];
}

// Paso 3 · defusión: las tres pantallas. Se reusan en "Practicar defusión" de la semilla completada.
const ESCALA_1_5 = ["1", "2", "3", "4", "5"];
const EXTREMOS_JALA = ["Casi no me jala", "Me jala mucho"];
const DEFUSION_INICIO = "Estoy teniendo el pensamiento de que";
export const DEFUSION_CAMPOS = ["defusionPensamiento", "defusionAntes", "defusionDespues"];
const pantallasDefusion = {
  pensamiento: {
    tipo: "escribir",
    paso: 3,
    pieza: "escribe",
    escena: "nube",
    titulo: "Escribe el pensamiento que más te atrapa",
    ayuda: "Una idea que te da vueltas y te hace sentir mal.",
    bandeja: "Tu pensamiento",
    explica: "Se guarda nada más en este teléfono. Lo vas a usar en las dos pantallas que siguen.",
    imagen: img("04_defusion"),
    campo: "defusionPensamiento",
    pistas: [],
    placeholder: "Por ejemplo: mi pareja no me quiere.",
    privado: PRIVADO,
    boton: "Continuar",
    saltar: "Saltar",
    // Si salta, pasa directo al paso 4
    siguiente: r => (textoDefusion(r.defusionPensamiento) ? "jala_antes" : "metaValor"),
  },
  jala_antes: {
    tipo: "escala",
    paso: 3,
    pieza: "hojas",
    titulo: "¿Qué tanto te jala este pensamiento?",
    ayuda: "Es decir, cuánto te cuesta soltarlo. Toca una hoja.",
    cita: r => textoDefusion(r.defusionPensamiento),
    campo: "defusionAntes",
    niveles: ESCALA_1_5,
    extremos: EXTREMOS_JALA,
    privado: PRIVADO,
    boton: "Continuar",
    siguiente: "jala_despues",
  },
  jala_despues: {
    tipo: "escala",
    paso: 3,
    pieza: "hojas",
    encabezado: r => ({ grande: fraseDefusion(DEFUSION_INICIO, textoDefusion(r.defusionPensamiento)), inicio: DEFUSION_INICIO, pensamiento: sinQueInicial(textoDefusion(r.defusionPensamiento)), debajo: "Léelo despacio, en voz alta o en tu mente." }),
    titulo: "¿Y ahora?",
    ayuda: "Leído así, ¿qué tanto te jala? Toca una hoja.",
    campo: "defusionDespues",
    niveles: ESCALA_1_5,
    extremos: EXTREMOS_JALA,
    privado: PRIVADO,
    retro: r => (!r.defusionDespues ? null : bajo(r.defusionAntes, r.defusionDespues)
      ? { texto: "Esa pequeña frase crea distancia." } : { texto: "A veces cuesta. Practicarlo lo hace más fácil." }),
    // Al continuar, la última defusión se guarda en este teléfono (no en la cuenta) y reemplaza a la anterior
    alContinuar: (r, { claveLocal }) => guardarDefusion(claveLocal, {
      pensamiento: textoDefusion(r.defusionPensamiento), antes: r.defusionAntes ?? null, despues: r.defusionDespues ?? null }),
    boton: "Continuar",
    siguiente: "metaValor",
  },
};

export const SEMILLA_ACT = {
  id: "semilla11",
  mundo: "estanque",
  caminoId: "acceptance_commitment", // ocupa la parada vieja del Camino ("La aceptación y el compromiso")
  caminoTitulo: "Manejar lo que sientes", // APROBADO: en el Camino se lee de qué trata, no el nombre del mundo
  totalPasos: 6,
  puntos: true,
  bambu: 20,
  premiarSiYaLeida: true,
  atras: true,
  sinPortada: true,
  inicio: "portada",

  compartir: ["valores"],
  // El tablero del juego y la defusión nunca se guardan en la cuenta (la defusión va a localStorage)
  soloLocal: ["tablero", ...DEFUSION_CAMPOS],

  portada: { etiqueta: "Semilla no.13", titulo: TITULO },

  pantallas: {
    // Portada: de qué trata, qué se hace hoy, cuánto dura y qué verá la pareja
    portada: {
      tipo: "inicio",
      pieza: "portada",
      etiqueta: "Semilla no.13",
      titulo: "Hazle espacio a lo que sientes",
      subtitulo: "Los celos, el miedo o el enojo llegan sin avisar. Aprende a sentirlos y a elegir cómo actuar.",
      imagen: { src: "/onboarding/bienvenida.webp", w: 278, h: 290 },
      bandeja: "¿De qué se trata?",
      explica: "Pelear con una emoción cansa mucho. Hoy vas a practicar otra forma de llevarla.",
      pasos: ["Ponle nombre a lo que sientes", "Toma distancia de un pensamiento", "Elige los valores que te guían"],
      duracion: "Unos 10 minutos. Tu pareja solo verá los valores que elijas, cuando los dos terminen.",
      boton: "Empezar",
      siguiente: "lectura",
    },
    // 01 · Lectura
    lectura: {
      tipo: "lectura",
      pieza: "lectura",
      botonSiguiente: "Siguiente",
      boton: "A practicar", // APROBADO: "Empezar" ya está en la portada
      saltar: "Saltar la lectura", // APROBADO: va directo al primer ejercicio
      tarjetas: [
        {
          etiqueta: "Semilla no.13",
          titulo: `🌊 ${TITULO}`,
          escena: "intro",
          autor: AUTOR,
          imagen: img("01_lectura_intro"),
          texto: "No podemos controlar nuestras emociones ni las de nuestra pareja, pero sí podemos elegir cómo actuar con ellas. La ACT nos invita a hacerle espacio a lo incómodo y a actuar de acuerdo con lo que realmente nos importa.",
        },
        { titulo: MAREA.titulo, escena: "marea", imagen: img("01_lectura_marea"), texto: MAREA.texto },
        {
          titulo: "💭 Defusión cognitiva",
          escena: "defusion",
          subtitulo: "Es decir: tomar distancia de un pensamiento", // APROBADO
          imagen: img("01_lectura_defusion"),
          texto: 'Los pensamientos son algo que pasa por nuestra mente, y no siempre dicen la verdad. Prueba esto: en lugar de "mi pareja no me quiere", di "estoy teniendo el pensamiento de que mi pareja no me quiere". Esa pequeña frase crea distancia y te ayuda a observar el pensamiento sin dejar que te arrastre.',
        },
        {
          titulo: "🎯 Valores y metas",
          escena: "valores",
          imagen: img("01_lectura_valores"),
          texto: 'Una meta depende del otro: "que mi pareja me hable más". Un valor depende de ti: "ser alguien que escucha con empatía". Los valores funcionan como una brújula. Te guían incluso en los días en que el otro no responde como esperabas.',
        },
        {
          titulo: "⏳ El ejercicio de los 5 años",
          escena: "aniversario",
          imagen: img("01_lectura_5anos"),
          texto: "Imagina que es su aniversario dentro de 5 años. ¿Qué tipo de pareja te gustaría haber sido? ¿Cómo quieres que te recuerden? Elige una pequeña acción que puedas hacer hoy desde ese lugar, aunque cueste.",
        },
        { titulo: REFLEXIONEN.titulo, tituloMundo: REFLEXIONEN.tituloMundo, escena: "juntos", preguntas: REFLEXIONEN.preguntas, texto: REFLEXIONEN.preguntas.join(" "), guia: GUIA_REFLEXIONEN },
      ],
      siguiente: "pelota",
    },

    // 02 · Paso 1 · PRIVADO
    pelota: {
      tipo: "practica",
      animacion: "pelota",
      pieza: "pelota",
      ocultarBotonHastaHecho: true,
      saltarSoloAntes: true,
      paso: 1,
      titulo: "La pelota bajo el agua",
      ayuda: "Imagina que la pelota es una emoción que no quieres sentir.", // APROBADO
      campo: "pelota",
      segundos: 5,
      textos: { presiona: "Mantén presionado para hundir la pelota.", suelta: "Ahora suéltala." },
      imagenes: {
        pelota: img("02_pelota", 96, 96),
        agua: img("02_agua", 400, 200),
        hundida: img("02_pelota_hundida"),
        flotando: img("02_pelota_flotando"),
      },
      retro: MAREA,
      boton: "Continuar",
      saltar: "Saltar",
      valorSaltar: "saltado",
      siguiente: "emocion",
    },

    // 03 · Paso 2 · PRIVADO
    emocion: {
      tipo: "elegir_una",
      paso: 2,
      titulo: "¿Con qué emoción has estado peleando últimamente?",
      pieza: "emocion",
      ayuda: "Elige la que más te ha pasado.",
      bandeja: "Toca una emoción",
      explica: "Pelear es esconderla o tratar de no sentirla.",
      otroTitulo: "¿Cuál?",
      imagen: img("03_emocion"),
      campo: "emocion",
      campoOtro: "otraEmocion",
      maxOtro: 40,
      opciones: [
        { id: "celos", label: "Celos" },
        { id: "tristeza", label: "Tristeza" },
        { id: "enojo", label: "Enojo" },
        { id: "inseguridad", label: "Inseguridad" },
        { id: "miedo", label: "Miedo" },
        { id: "culpa", label: "Culpa" },
        { id: "otra", label: "Otra", abreCampo: true },
        { id: "prefiero_no", label: "Prefiero no contestar", sinRetro: true },
      ],
      retro: { texto: "Sentirla es humano. Aquí no hay que arreglarla, solo hacerle espacio." },
      privado: PRIVADO,
      boton: "Continuar",
      siguiente: "pensamiento",
    },

    // 04 · Paso 3 · SOLO EN ESTE TELÉFONO
    ...pantallasDefusion,

    // 05 · Paso 4 · PRIVADO
    metaValor: {
      tipo: "clasificar",
      paso: 4,
      titulo: "¿Meta o valor?",
      pieza: "metaValor",
      ayuda: "Una meta depende de la otra persona. Un valor depende de ti.",
      bandeja: "Toca una frase y luego su hoja",
      intenta: "Prueba con la otra hoja.", // APROBADO
      terminado: "¡Listo! Cada frase está en su hoja", // APROBADO
      campo: "metaValor",
      cajas: [
        { id: "meta", label: "Meta", porque: "depende de la otra persona" },
        { id: "valor", label: "Valor", porque: "depende de ti" },
      ],
      // equivocada: lo que se explica si la suelta en la otra caja (la misma razón: de quién depende)
      tarjetas: [
        { id: "hable", texto: '"Que mi pareja me hable más"', caja: "meta", retro: "Depende del otro.", equivocada: "Depende del otro." },
        { id: "escucha", texto: '"Ser alguien que escucha con empatía"', caja: "valor", retro: "Depende de ti.", equivocada: "Depende de ti." },
        { id: "perdon", texto: '"Que me pida perdón"', caja: "meta", retro: "Depende del otro.", equivocada: "Depende del otro." },
        { id: "honesta", texto: '"Ser una persona honesta conmigo y contigo"', caja: "valor", retro: "Depende de ti.", equivocada: "Depende de ti." },
        { id: "enoje", texto: '"Que no se enoje"', caja: "meta", retro: "Depende del otro.", equivocada: "Depende del otro." },
      ],
      boton: "Continuar",
      siguiente: "brujula",
    },

    // 06 · Paso 5 · COMPARTIBLE (mochi)
    brujula: {
      tipo: "elegir_varias",
      paso: 5,
      modo: "checkbox",
      max: 3,
      contador: "{n} de {max}",
      titulo: "Mi brújula para amar",
      ayuda: "Un valor es cómo quieres tratar a tu pareja, hasta en un día difícil.",
      pieza: "brujula",
      bandeja: "Elige de 1 a 3",
      imagen: img("06_brujula"),
      campo: "valores",
      opciones: VALORES.map(({ id, label }) => ({ id, label })),
      mochi: { titulo: "Así quiere amarte {pareja}" },
      nota: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "cincoAnos",
    },

    // 07 · Paso 6 · PRIVADO
    cincoAnos: {
      tipo: "escribir",
      paso: 6,
      pieza: "escribe",
      titulo: "¿Qué tipo de pareja te gustaría haber sido?",
      ayuda: "Imagina que es su aniversario dentro de 5 años.",
      bandeja: "Con una o dos frases basta",
      imagen: img("07_aniversario"),
      campo: "cincoAnos",
      pistas: [
        { label: "Alguien que…", inserta: "Alguien que " },
        { label: "Quiero que me recuerde como…", inserta: "Quiero que me recuerde como " },
      ],
      placeholder: "Escribe aquí…",
      privado: PRIVADO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "mision",
    },

    // 08 · Misión
    mision: {
      tipo: "elegir_plan",
      pendiente: (_, e) => primeraFalta([e.accion, "Falta elegir la misión"], [e.cuando, "Falta elegir cuándo"]), // APROBADO 25 dic 2026
      pieza: "mision",
      titulo: "Elige tu misión",
      ayuda: AYUDA_MISION,
      imagen: img("08_mision"),
      campo: "accion",
      campoOtro: "accionPropia",
      otroTitulo: "¿Cuál?",
      maxOtro: 80,
      opciones: misionesAct,
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO_11 }],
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
      pieza: "final",
      subtitulo: "Lo que sientes puede venir contigo. Tú eliges cómo tratas a quien quieres.",
      bandeja: "Tu misión ya está en tu rutina",
      privado: "Solo tú la ves",
      nota: "Cuando la hagas, márcala en Raíces, en la parte “Yo”. Si esta semana no se puede, no pierdes nada.",
      comparte: "Cuando terminen los dos, {pareja} verá tus valores.",
      yaTermino: "{pareja} ya puede ver tus valores.", // APROBADO
      enTelefono: "Tu pensamiento no sale de tu teléfono.",
      soloTuyo: "Lo que contestaste solo lo ves tú.", // APROBADO
      planTitulo: "Misión de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  mochi: { esperando: "Esperando a {pareja}", boton: "Volver al camino" },

  // Al volver a abrirla
  completada: {
    bloques: [{ pantalla: "brujula", titulo: "Así quiere amarte {pareja}" }],
    platicar: { titulo: REFLEXIONEN.titulo, tituloMundo: REFLEXIONEN.tituloMundo, preguntas: REFLEXIONEN.preguntas },
    propias: ["brujula", "cincoAnos"],
    notaPrivada: PRIVADO,
    // "Practicar defusión": repite el paso 3; solo se guarda la última vez, en este teléfono
    practicar: { boton: "Practicar defusión", inicio: "pensamiento", pantallas: pantallasDefusion },
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: {
    rutina: true, tipo: "act", campoTexto: "accion", vence: venceReto,
    extra: (op, eleccion = {}) => ({ valor: op.valor ?? null, ...(op.abreCampo ? { accionPropia: (eleccion.accionPropia || "").trim() } : {}) }),
  },

  // Check-in en la rutina cuando vence: mismos textos de las Semillas no.7 a no.9
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO_11 },
  },

  // Lo que se guarda en la cuenta al terminar (sin undefined: Firestore no los acepta). La defusión no va aquí.
  resultado: (r = {}) => ({
    pelota: r.pelota ?? null,
    emocion: r.emocion ?? null,
    ...(r.emocion === "otra" ? { otraEmocion: (r.otraEmocion || "").trim() || null } : {}),
    metaValor: { terminado: r.metaValor?.terminado === true },
    valores: Array.isArray(r.valores) && r.valores.length ? r.valores : null,
    cincoAnos: (r.cincoAnos?.texto || "").trim() || null,
    completadaEn: new Date().toISOString(),
  }),
};
