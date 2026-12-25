// Semilla no.14: La valentía de ser vulnerable (Brené Brown · Reis y Shaver).
// Objetivo: dar una vuelta al ciclo de la intimidad con algo pequeño y seguro.
//
// Textos: copiados del encargo de la Semilla 14. Lo marcado // APROBADO lo escribió Claude; lo marcado // CAMBIO
// es un texto del encargo que Claude ajustó. La autora aprobó los dos el 25 dic 2026.
// Diseño: la calle de las ventanitas (src/lessons/mundos/calle), 17 pantallas aprobadas por la autora el 24 dic 2026.
// Decisiones de Claude (18 dic 2026), a petición de la autora ("como el mejor psicólogo y experto en UX"):
//   - Ocupa la parada vieja "intimacy_vulnerability" del Camino (etapa 3). La lección vieja sigue en lecciones.js.
//   - La ventanita enviada le aparece a la pareja en el Jardín (inicio), como tarjeta abajo, igual que "Lo noté".
//     La tarjeta no enseña el texto (por si alguien más ve el teléfono): se abre con "Abrir". Se queda hasta que
//     elige una de las tres respuestas; "Luego" la esconde solo hasta la próxima vez que abra la app (no se guarda).
//     No usa el sistema de avisos de la app (ese guarda `read`) ni pone numeritos en el menú.
//   - Quien la recibe no guarda un archivo de ventanitas: una vez que responde, sale de su Jardín. La historia la
//     guarda quien se abrió. (Razón clínica: lo que alguien comparte es un momento suyo, y evitar un archivo ajeno
//     cuida justo "Que no lo uses después en una pelea".)
//   - Quien la envió ve la respuesta en una tarjeta en su Jardín (y para siempre en "Mis ventanitas").
//     Con "¿Me cuentas más?" la tarjeta agrega una salida: abrir otra ventanita o contárselo en persona.
//   - `oculta` se guarda en los datos privados de quien la envió, no en la colección compartida: la pareja no se
//     entera de que la ocultó.
//   - Sin pareja conectada, "Enviar a mi pareja" no aparece; se puede guardar solo para sí.
//   - "Enviar" avisa en chiquito que ya no se podrá borrar (en lugar de un "¿seguro?", que asusta justo en el
//     momento de abrirse).
//   - La misión 3 sale de la PRIMERA opción que tocó la pareja en el paso 6 (se guardan en el orden en que se tocan).
//   - Paso 3: la cuarta opción muestra "y cambias el tema a ti" debajo, sin paréntesis, para que se entienda.
//   - Paso 4 con "Reducir movimiento": el círculo completo en 01_lectura_ciclo.png y los pasos se iluminan.
//   - "REFLEXIONEN JUNTOS" también aparece en la semilla completada (como en las no.11 a no.13).
//   - Paso 1: niveles de cerrado a abierto (candado, llave, puerta, ventanita, corazón) en lugar de caritas
//     (una carita triste juzga a quien le cuesta).
//
// Privacidad:
//   - COMPARTIBLE (mochi, cuando los dos terminan): solo `necesito` (paso 6).
//   - Una ventanita ENVIADA va a la colección compartida "ventanitas" (ver logic/ventanitas.js).
//   - PRIVADO (solo su cuenta): facilidad, frenos, respuesta, ciclo, las ventanitas guardadas solo para sí y el reto.
import { GUIA_REFLEXIONEN, AYUDA_MISION } from "./textos";
import { venceReto } from "../logic/fechas";
import { primeraFalta } from "../logic/leccionFlow";

// Ilustraciones de la autora: van en public/lessons/semilla14/ con estos nombres.
// Mientras falte el archivo, la pantalla deja el espacio con su nombre.
const img = (nombre, w = 300, h = 200) => ({ src: `/lessons/semilla14/${nombre}.png`, w, h });

const PRIVADO = "Esto solo lo verás tú";
const COMPARTIDO = "Tu pareja lo verá cuando los dos contesten.";
const TITULO = "La Valentía de Ser Vulnerable";
const AUTOR = "Brené Brown · Investigación sobre vulnerabilidad";

const CUANDO_14 = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

// ── Texto de la lección (no cambiar nada) ──
export const FORTALEZA = {
  titulo: "🏰 El mito de la fortaleza",
  texto: 'Muchas veces creemos que mostrar lo que sentimos nos hace ver débiles. La investigación muestra lo contrario: abrirnos genera cercanía. Cuando dices "tengo miedo de perderte", le permites al otro conocerte de verdad y acercarse a ti.',
};
export const TRES_FRASES = ["Gracias por contarme", "Entiendo por qué eso es difícil", "Aquí estoy"];
// CAMBIO: "siento que me comprendes", antes "me siento comprendido" (para que le quede a cualquier persona)
export const CICLO_PASOS = ["me abro", "me respondes con cariño", "siento que me comprendes", "confío más", "me abro un poco más"];
export const PRIMER_PASO = "Alguien tiene que dar el primer paso, y puedes ser tú.";
export const REFLEXIONEN = {
  titulo: "🤔 REFLEXIONEN JUNTOS",
  tituloMundo: "Reflexionen juntos",
  preguntas: [
    "¿Cuándo fue la última vez que te mostraste vulnerable con tu pareja?",
    "¿Cómo respondió?",
    "¿Qué pequeña cosa podrías compartir hoy?",
  ],
};

// Paso 5 · profundidad y el inicio de la frase que aparece ya escrito
export const PROFUNDIDAD = [
  { id: "ligera", label: "Ligera", inicio: "Hoy me sentí…" },
  { id: "media", label: "Media", inicio: "Me da miedo…" },
  { id: "profunda", label: "Profunda", inicio: "Algo que casi no te cuento es…" },
];

// Respuestas listas de la pareja (no hay campo libre: así la primera respuesta siempre es segura)
export const RESPUESTAS_VENTANITA = [
  { id: "gracias", label: "Gracias por contarme 💛" },
  { id: "aqui_estoy", label: "Aquí estoy" },
  { id: "cuentame_mas", label: "¿Me cuentas más?" },
];

// Paso 6 · lo que cada quien necesita, y la misión en que se convierte para su pareja
export const NECESITO = [
  { id: "escuches", label: "Que me escuches sin arreglar", mision: "Escucharle sin dar soluciones", ejemplo: "Solo escucha hasta el final." },
  { id: "abrazo", label: "Un abrazo", mision: "Darle un abrazo cuando se abra", ejemplo: "Sin decir nada más." },
  { id: "preguntes", label: "Que me preguntes más", mision: 'Preguntarle "¿me cuentas más?"', ejemplo: "Y escuchar la respuesta." },
  { id: "entiendes", label: "Que me digas que me entiendes", mision: 'Decirle "entiendo por qué eso es difícil"', ejemplo: "Aunque tú lo veas distinto." },
  { id: "pelea", label: "Que no lo uses después en una pelea", mision: "Cuidar lo que me confía", ejemplo: "No sacarlo en una pelea." }, // CAMBIO: antes "Cuidar lo que me cuenta"
];
const SIN_SEMILLA = { mision: "Estar presente cuando se abra", ejemplo: "Aquí estoy." };

// Tres misiones; la tercera sale de la primera opción que tocó la pareja en el paso 6
export function misionesVulnerabilidad(respuestas, suyas) {
  const primera = Array.isArray(suyas?.necesito) ? NECESITO.find(n => n.id === suyas.necesito[0]) : null;
  return [
    { id: "ventanita", label: "Compartir una ventanita", detalle: "Algo pequeño: cómo te sentiste hoy en el trabajo o en la escuela.", leAyuda: false }, // CAMBIO: "o en la escuela"
    { id: "gracias", label: 'Responder con "Gracias por contarme"', detalle: "La próxima vez que tu pareja se abra.", leAyuda: false },
    primera
      ? { id: `necesita_${primera.id}`, label: primera.mision, detalle: primera.ejemplo, leAyuda: true, etiqueta: "Le ayuda a {pareja}" }
      : { id: "presente", label: SIN_SEMILLA.mision, detalle: SIN_SEMILLA.ejemplo, leAyuda: false },
  ];
}

// Paso 5 · la ventanita. Se reusa en "Abrir otra ventanita" de la semilla completada.
const ventanita = {
  tipo: "ventanita",
  pieza: "ventanita",
  paso: 5,
  titulo: "Una ventanita",
  ayuda: "Una ventanita es algo tuyo que casi no cuentas. Elige qué tan profunda, escríbela y decide: guardarla solo para ti o enviársela a tu pareja.", // APROBADO 25 dic 2026: antes "Primero escríbela y después decide:", y el campo no sale hasta elegir
  imagen: img("06_ventanita"),
  profundidad: { titulo: "¿Qué tan profundo quieres ir hoy?", campo: "profundidad", opciones: PROFUNDIDAD,
    pista: "Elige una y aquí escribes. Ligera: algo de tu día. Media: algo que te da miedo. Profunda: algo que casi no cuentas." }, // APROBADO 25 dic 2026: la pista
  campo: "ventanitaTexto",
  campoId: "ventanitaId",
  maxTexto: 2000, // igual que en firestore.rules
  guardar: "Guardar solo para mí",
  enviar: "Enviar a mi pareja",
  avisoEnviar: "Una vez enviada, ya no se puede borrar.", // APROBADO
  sinPareja: "Cuando conecten sus cuentas, también podrás enviársela.", // APROBADO
  guardada: "Guardada solo para ti", // APROBADO
  enviada: "Enviada",
  privado: "Nadie la ve hasta que tú la envíes", // APROBADO: antes "Esto solo lo verás tú", y aquí sí se puede enviar
  boton: "Continuar",
  saltar: "Saltar",
  saltarSoloAntes: true, // ya guardada o enviada, "Saltar" ya no aparece
  siguiente: "necesito",
};

export const SEMILLA_14 = {
  id: "semilla14",
  caminoId: "intimacy_vulnerability", // ocupa la parada vieja "La valentía de ser vulnerable" (etapa 3)
  caminoTitulo: "Abrirse con confianza", // APROBADO: en el Camino se lee de qué trata, no el nombre del mundo
  mundo: "calle",
  totalPasos: 6,
  puntos: true,
  bambu: 20,
  premiarSiYaLeida: true,
  atras: true,
  sinPortada: true,
  inicio: "portada",

  compartir: ["necesito"],

  portada: { etiqueta: "Semilla no.14", titulo: TITULO },

  pantallas: {
    // APROBADO · Portada: de qué trata, qué se hace hoy, cuánto dura y qué verá la pareja
    portada: {
      tipo: "inicio",
      pieza: "portada",
      etiqueta: "Semilla no.14",
      titulo: "Abrirte con tu pareja",
      subtitulo: "Contar lo que de verdad sientes puede dar miedo, y también los acerca. Aquí practicas con algo pequeño.",
      imagen: { src: "/onboarding/privado.webp", w: 290, h: 242 },
      bandeja: "Hoy vas a…",
      pasos: ["Descubrir qué te frena para abrirte", "Practicar qué decir cuando tu pareja se abre contigo", "Escribir algo tuyo y decidir si se lo compartes"],
      duracion: "Unos 10 minutos. Tu pareja solo verá qué necesitas cuando te abres, y lo que tú decidas enviarle.",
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
          etiqueta: "Semilla no.14",
          titulo: `🔓 ${TITULO}`,
          escena: "intro",
          autor: AUTOR,
          imagen: img("01_lectura_intro"),
          texto: "La intimidad emocional nace cuando nos dejamos ver tal como somos, con nuestros miedos e imperfecciones. Brené Brown ha estudiado durante años la vulnerabilidad y dice que de ahí nacen la conexión, la empatía y el amor.",
        },
        { titulo: FORTALEZA.titulo, escena: "castillo", imagen: img("01_lectura_fortaleza"), texto: FORTALEZA.texto },
        {
          titulo: "✨ Pequeños momentos de vulnerabilidad",
          escena: "ventanas",
          imagen: img("01_lectura_ventanas"),
          texto: 'No hace falta una gran confesión. Basta con compartir cosas como: "Hoy sentí inseguridad en el trabajo", "Me da miedo envejecer", "A veces siento que no soy suficiente para ti". Son pequeñas ventanas que invitan al otro a acercarse.', // CAMBIO: antes "Hoy me sentí inseguro en el trabajo"
        },
        {
          titulo: "🤲 Responder a la vulnerabilidad",
          escena: "responder",
          imagen: img("01_lectura_responder"),
          texto: 'Cuando tu pareja se abre, lo más importante es estar presente. Evita frases como "no es para tanto" o correr a dar soluciones. Mejor di: "Gracias por contarme", "Entiendo por qué eso es difícil", "Aquí estoy". Cómo respondes en ese momento le enseña si es seguro volver a abrirse contigo.',
        },
        {
          titulo: "🔄 El ciclo de la intimidad",
          escena: "ciclo",
          imagen: img("01_lectura_ciclo"),
          texto: `Los psicólogos Reis y Shaver describieron cómo crece la intimidad: ${CICLO_PASOS.join(" → ")}. Cada vuelta del ciclo los acerca un poco más. ${PRIMER_PASO}`,
        },
        { titulo: REFLEXIONEN.titulo, tituloMundo: REFLEXIONEN.tituloMundo, escena: "juntos", preguntas: REFLEXIONEN.preguntas, texto: REFLEXIONEN.preguntas.join(" "), guia: GUIA_REFLEXIONEN },
      ],
      siguiente: "facilidad",
    },

    // 02 · Paso 1 · PRIVADO · sin tarjeta de retroalimentación
    facilidad: {
      tipo: "escala",
      pieza: "facilidad",
      paso: 1,
      titulo: "¿Qué tan fácil te es mostrar lo que sientes con tu pareja?",
      ayuda: "Por ejemplo, decirle que algo te dolió o que tienes miedo.", // APROBADO
      tamTitulo: 24,
      imagen: img("02_facil"),
      campo: "facilidad",
      niveles: ["Ventana cerrada", "Ventana casi cerrada", "Ventana a la mitad", "Ventana casi abierta", "Ventana abierta"], // APROBADO: de cerrado a abierto, sin caritas; se dibujan
      extremos: ["Me cuesta muchísimo", "Me sale natural"],
      explica: ["La ventana cerrada es que te cuesta muchísimo.", "La ventana abierta es que te sale natural."], // APROBADO
      privado: PRIVADO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "frenos",
    },

    // 03 · Paso 2 · PRIVADO
    frenos: {
      tipo: "elegir_varias",
      pieza: "frenos",
      paso: 2,
      modo: "checkbox",
      max: 3,
      contador: "{n} de {max}",
      titulo: "¿Qué te frena?",
      ayuda: "Cuando sientes algo y mejor te lo callas, ¿por qué es? Elige hasta 3.", // APROBADO
      campo: "frenos",
      opciones: [
        { id: "debil", label: "Miedo a parecer débil" },
        { id: "burle", label: "Que se burle" },
        { id: "preocupe", label: "Que se preocupe" },
        { id: "como", label: "No sé cómo decirlo" },
        { id: "casa", label: "En mi casa no se hablaba de eso" },
        { id: "nada", label: "Nada, me sale fácil", excluyente: true },
      ],
      retro: { titulo: FORTALEZA.titulo, texto: FORTALEZA.texto }, // en la calle no se repite: ya está en la lectura
      privado: PRIVADO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "responder",
    },

    // 04 · Paso 3 · PRIVADO · cada opción con su tarjeta, y debajo las tres frases de la lección
    responder: {
      tipo: "elegir_una",
      pieza: "responder",
      paso: 3,
      imagen: img("04_responder"),
      titulo: "¿Cómo responderías?",
      ayuda: "Elige lo primero que te saldría decir.", // APROBADO
      arriba: "Tu pareja te dice:", // APROBADO (el encargo dice: "tu pareja te dice")
      frase: '"A veces siento que no soy suficiente para ti"',
      mejor: "Mejor di:", // APROBADO (sale de la lección)
      campo: "respuesta",
      opciones: [
        { id: "para_tanto", label: '"No es para tanto"', retro: { texto: "Aunque lo digas con cariño, le dice que lo que siente no cuenta." } }, // CAMBIO: antes "Aunque sea con cariño, le dice…"
        { id: "ganas", label: '"Pues échale ganas"', retro: { texto: "Correr a dar soluciones cierra la puerta." } },
        { id: "aqui", abre: true, label: '"Gracias por contarme. Aquí estoy"', retro: { texto: "Esto le enseña que es seguro volver a abrirse." } },
        { id: "yo_tambien", label: '"Yo también me siento así y…"', detalle: "y cambias el tema a ti",
          retro: { texto: "Compartir está bien, pero primero escucha. Si no, la plática se vuelve sobre ti." } }, // CAMBIO: antes "Compartir está bien, después de escucharle."
      ].map(o => ({ ...o, retro: { ...o.retro, cita: TRES_FRASES.map(f => `"${f}"`).join("\n") } })),
      privado: PRIVADO,
      boton: "Continuar",
      saltar: "Saltar",
      saltarSoloAntes: true, // ya contestó: queda lugar para leer el porqué
      siguiente: "ciclo",
    },

    // 05 · Paso 4 · PRIVADO · el ciclo de la intimidad
    ciclo: {
      tipo: "ciclo",
      pieza: "ciclo",
      paso: 4,
      titulo: "El ciclo de la intimidad",
      ayuda: "Así crece la confianza entre dos personas, un paso a la vez.", // APROBADO
      campo: "ciclo",
      pasos: CICLO_PASOS.map((texto, i) => ({ texto, imagen: img(`05_ciclo_${i + 1}`, 240, 240) })),
      imagenQuieta: img("01_lectura_ciclo", 300, 300), // con "Reducir movimiento": el círculo completo
      tocar: "Toca para avanzar", // APROBADO
      tocarAria: "Avanzar al siguiente paso del ciclo", // APROBADO
      pasoAria: "Paso {n} de {total}: {texto}", // APROBADO
      final: PRIMER_PASO,
      boton: "Continuar",
      saltar: "Saltar",
      saltarSoloAntes: true,
      siguiente: "ventanita",
    },

    // 06 · Paso 5 · PRIVADO salvo que la envíe
    ventanita,

    // 07 · Paso 6 · COMPARTIBLE (mochi)
    necesito: {
      tipo: "elegir_varias",
      pieza: "necesito",
      paso: 6,
      modo: "checkbox",
      max: 2,
      contador: "{n} de {max}",
      titulo: "Cuando me abro, lo que más necesito es…",
      ayuda: "Elige hasta 2, para que tu pareja sepa cómo acompañarte.", // APROBADO
      imagen: img("07_necesito"),
      campo: "necesito",
      opciones: NECESITO.map(({ id, label }) => ({ id, label })),
      mochi: { titulo: "Cuando {pareja} se abre, necesita…", juntos: "Lo que necesita cada quien" }, // `juntos`: APROBADO
      nota: COMPARTIDO,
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
      opciones: misionesVulnerabilidad,
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO_14 }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 09
    sembrada: {
      tipo: "sembrada",
      pieza: "final",
      subtitulo: "Tu misión ya está en tu rutina de Raíces.",
      privado: "Solo tú la ves",
      nota: "Cuando la hagas, márcala en Raíces, en la parte “Yo”. Si esta semana no se puede, no pierdes nada.", // APROBADO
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

  mochi: { esperando: "Esperando a {pareja}", boton: "Volver al camino" },

  // Al volver a abrirla
  completada: {
    ventanitas: {
      titulo: "Mis ventanitas",
      explica: "Aquí viven las que has abierto. Solo tú ves esta lista.", // APROBADO
      vacia: "Todavía no hay ninguna. Puedes abrir la primera cuando quieras.", // APROBADO
      enviada: "Enviada",
      soloParaMi: "Solo para mí", // APROBADO
      respondio: "{pareja} te respondió", // APROBADO
      ocultar: "Ocultar", // APROBADO
      ocultarAria: "Ocultar esta ventanita de mi lista", // APROBADO
      profundidad: PROFUNDIDAD,
      respuestas: RESPUESTAS_VENTANITA,
      abrir: { boton: "Abrir otra ventanita", inicio: "ventanita", pantallas: { ventanita } },
    },
    bloques: [{ pantalla: "necesito", titulo: "Cuando {pareja} se abre, necesita…" }],
    platicar: { titulo: REFLEXIONEN.titulo, tituloMundo: REFLEXIONEN.tituloMundo, preguntas: REFLEXIONEN.preguntas },
    propias: ["necesito"],
    notaPrivada: PRIVADO,
  },

  // Tarjetas del Jardín (fuera de la semilla)
  jardin: {
    recibida: {
      aviso: "{pareja} te abrió una ventanita", // APROBADO
      calma: "Ábrela cuando tengas un momento tranquilo.", // APROBADO
      abrir: "Abrir", // APROBADO
      luego: "Luego", // APROBADO
      titulo: "Una ventanita de {pareja}", // APROBADO
      imagen: img("06_ventanita_recibida"),
      instruccion: "Elige cómo responderle:", // APROBADO
      respuestas: RESPUESTAS_VENTANITA,
      listo: "Tu respuesta le llegó a {pareja}.", // APROBADO
      cerrar: "Cerrar", // APROBADO
    },
    respuesta: {
      aviso: "{pareja} respondió tu ventanita", // APROBADO
      respuestas: RESPUESTAS_VENTANITA,
      masTexto: "Puedes abrir otra ventanita o contárselo en persona.", // APROBADO (solo con "¿Me cuentas más?")
      cerrar: "Cerrar", // APROBADO
    },
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: {
    rutina: true, tipo: "vulnerabilidad", campoTexto: "accion", vence: venceReto,
    extra: op => ({ leAyuda: !!op.leAyuda }),
  },

  // Check-in en la rutina cuando vence: mismos textos de las Semillas no.7 a no.13
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO_14 },
  },

  // Lo que se guarda en la cuenta al terminar (sin undefined: Firestore no los acepta).
  // Las ventanitas no van aquí: tienen su propia lista (lenguajes.ventanitas).
  resultado: (r = {}) => ({
    facilidad: r.facilidad ?? null,
    frenos: Array.isArray(r.frenos) ? r.frenos : [],
    respuesta: r.respuesta ?? null,
    ciclo: { terminado: r.ciclo?.terminado === true },
    necesito: Array.isArray(r.necesito) ? r.necesito : [],
    completadaEn: new Date().toISOString(),
  }),
};
