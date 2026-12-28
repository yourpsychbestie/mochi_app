// Semilla no.12: Regulación emocional (DBT · Terapia Dialéctica Conductual).
// Objetivo: armar su caja de emergencia: saber qué hace cada quien cuando se desborda y qué le ayuda.
//
// Textos: copiados del encargo de la Semilla 12. Lo marcado // APROBADO lo escribió Claude porque el encargo
// no lo traía o porque la autora le pidió decidir; ella lo aprobó el 25 dic 2026.
// Decisiones de Claude (16 dic 2026), a petición de la autora:
//   - Ocupa la parada "emotional_regulation" del Camino; la semilla DBT anterior pasa a SEMILLAS_RETIRADAS.
//     La "Caja de emergencia" de Perfil se queda para quien ya la tenía.
//   - Precaución de TIPP: texto de la lección + ampliación APROBADA; también en "Intenso ejercicio".
//   - La respiración: la ilustración fija del panda dentro de un círculo que crece y se encoge.
//   - "REFLEXIONEN JUNTOS" también aparece en la semilla completada (como en la no.11).
//
// Diseño: el clima (src/lessons/mundos/clima), 17 pantallas aprobadas por la autora el 24 dic 2026.
//
// Privacidad:
//   - COMPARTIBLE (mochi, cuando los dos terminan): solo el plan de emergencia (paso 6): meAyuda,
//     palabraPropuesta y la palabra que cada quien tocó como "Nuestra palabra".
//   - PRIVADO (solo su cuenta): cuandoExploto, stop, respiración, tipp, validar y el reto.
//   - Los tableros de los juegos no se guardan en la cuenta (soloLocal).
import { AYUDA_MISION } from "./textos";
import { venceReto } from "../logic/fechas";
import { subio } from "../logic/semilla12";
import { primeraFalta } from "../logic/leccionFlow";

// Ilustraciones de la autora: van en public/lessons/semilla12/ con estos nombres.
// Mientras falte el archivo, la pantalla deja el espacio con su nombre.
const img = (nombre, w = 300, h = 200) => ({ src: `/lessons/semilla12/${nombre}.png`, w, h });

const PRIVADO = "Esto solo lo verás tú";
const COMPARTIDO = "Tu pareja lo verá cuando los dos contesten.";
// 25 dic 2026: sin términos técnicos en títulos ni instrucciones; el nombre de la técnica queda solo como fuente. APROBADO: títulos,
// nombres de los pasos y de las cuatro formas de calmarse, juego de las nubes y misiones.
const TITULO = "Calma antes de explotar";
const AUTOR = "Basado en la terapia dialéctica conductual (DBT) de Marsha Linehan";

const CUANDO_12 = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

// ── Texto de la lección ── (los `id` no se cambian: con ellos se guarda lo que contestó cada quien)
export const STOP = {
  titulo: "🛑 Frenar en 4 pasos",
  subtitulo: "Para cuando sientes que vas a explotar",
  letras: [
    { id: "S", letra: "1", nombre: "Frena", texto: "no digas ni hagas nada todavía." },
    { id: "T", letra: "2", nombre: "Toma distancia", texto: "da un paso atrás, respira y date unos segundos." },
    { id: "O", letra: "3", nombre: "Observa", texto: "¿qué estás sintiendo? ¿Qué está pasando realmente?" },
    { id: "P", letra: "4", nombre: "Elige qué hacer", texto: "pregúntate qué respuesta te ayudaría a cuidar la relación y actúa desde ahí." },
  ],
};
// APROBADO 27 dic 2026: los 4 pasos en la historia de la cena, para la lectura
const EJEMPLO_STOP = [
  ["S", "te quedas en silencio. Todavía no contestas."],
  ["T", "vas por un vaso de agua y respiras."],
  ["O", "notas el enojo, y también que te preocupaste."],
  ["P", "le dices: “Me preocupé. ¿Me avisas la próxima vez?”"],
].map(([id, texto]) => ({ ...STOP.letras.find(l => l.id === id), texto }));
const CUIDADO_CORAZON = "Si tienes algún problema del corazón, consulta antes con tu médico.";
export const TIPP = {
  titulo: "🧊 Calmar tu cuerpo",
  subtitulo: "Para cuando la emoción es muy intensa",
  letras: [
    { id: "temperatura", letra: "1", nombre: "Agua fría", texto: `mojarte la cara con agua fría ayuda al cuerpo a calmarse rápido. ${CUIDADO_CORAZON}` },
    { id: "ejercicio", letra: "2", nombre: "Moverte con energía", texto: "unos minutos de saltos, correr o subir escaleras ayudan a descargar la energía del enojo." },
    { id: "respiracion", letra: "3", nombre: "Respirar lento", texto: "respira lento, sacando el aire más despacio de como entra. Por ejemplo, inhala en 4 y exhala en 6." },
    { id: "musculos", letra: "4", nombre: "Apretar y soltar", texto: "tensa un grupo de músculos al inhalar y suéltalo al exhalar, poco a poco por todo el cuerpo." },
  ],
};
export const VALIDAR = {
  titulo: "💚 Reconocer antes de solucionar",
  texto: 'Cuando tu pareja está molesta, antes de buscar soluciones, reconoce lo que siente: "Entiendo que te moleste, tiene sentido después de lo que pasó". Con eso le dices que lo que siente tiene sentido, aunque tú lo veas diferente. Cuando alguien siente que le entienden, es más fácil que se calme. En terapia esto se llama validar.',
};
export const REFLEXIONEN = {
  titulo: "🤔 REFLEXIONEN JUNTOS",
  tituloMundo: "Reflexionen juntos",
  preguntas: [
    "¿Qué técnica creen que les serviría más?",
    "¿En qué momento de la semana podrían practicarla?",
    "¿Cómo se sienten cuando su pareja reconoce lo que sienten?",
  ],
};

// Precauciones de TIPP. La de Temperatura empieza con el texto de la lección; lo demás es APROBADO
// (basado en las precauciones del manual de habilidades DBT de Linehan para el agua fría y el ejercicio intenso).
const PRECAUCION = {
  temperatura: {
    texto: CUIDADO_CORAZON,
    cita: "Si tomas medicamento para la presión o el corazón (como betabloqueadores), tienes alergia al frío o vives con un trastorno de la conducta alimentaria, consulta también antes de probarla.", // APROBADO
  },
  ejercicio: {
    texto: "Guárdala para cuando la emoción esté muy alta.",
    cita: "Si tienes alguna condición médica o vives con un trastorno de la conducta alimentaria, consulta antes con tu médico.", // APROBADO
  },
};
const RETRO_TIPP = { texto: "Guárdala para cuando la emoción esté muy alta." };

// Respiración pausada: 4 s inhala, 6 s exhala, 6 respiraciones (1 minuto). Se reusa en "Respirar ahora".
const respiracion = {
  tipo: "practica",
  animacion: "respiracion",
  pieza: "respirar",
  paso: 3,
  titulo: "Respiración pausada",
  ayuda: "Inhala cuando el círculo crece y saca el aire despacio cuando se encoge.", // APROBADO
  explica: "Cada respiración despeja una nube. Dura 1 minuto.", // APROBADO
  imagen: { src: "/lessons/dbt/dbt_respira.png", w: 200, h: 200 }, // el panda oficial que ya respiraba en la semilla DBT anterior
  campo: "respiracion",
  inhala: 4,
  exhala: 6,
  rondas: 6,
  textos: {
    empezar: "Empezar",
    inhala: "Inhala",
    exhala: "Exhala",
    contador: "Respiración {n} de {total}", // APROBADO
    listo: "¡Listo! Un minuto completo.", // APROBADO
  },
  ocultarBotonHastaHecho: true, // antes de empezar solo se ven "Empezar" y "Luego"
  boton: "Continuar",
  saltar: "Luego",
  saltarSoloAntes: true,
  valorSaltar: "luego",
  // "Luego": se salta la segunda escala
  siguiente: r => (r.respiracion === "luego" ? "tipp" : "respira_despues"),
};

// Qué se hace en cada una, para elegir sin haber leído la lección // APROBADO 25 dic 2026
const RESUMEN_TIPP = {
  temperatura: "Mojarte la cara",
  ejercicio: "Saltar o correr unos minutos",
  respiracion: "Sacar el aire más despacio",
  musculos: "Tensar los músculos y relajarlos",
};

// La calma se contesta con un clima; estos nombres los lee el lector de pantalla // APROBADO
const CLIMAS = ["Tormenta", "Lluvia", "Nublado", "Sol con nubes", "Cielo despejado"];

export const MISIONES_12 = [
  { id: "respirar", label: "Practicar 1 minuto de respiración", detalle: '"Inhala en 4, exhala en 6."', fija: { cuando: "esta_semana" } },
  { id: "stop", label: "Usar los 4 pasos para frenar", detalle: '"La próxima vez que sientas que vas a explotar."' },
  { id: "validar", label: "Reconocer lo que siente antes de solucionar", detalle: '"Tiene sentido que te sientas así."' },
];

export const ME_AYUDA = [
  { id: "espacio", label: "Que me des espacio un rato" },
  { id: "abrazo", label: "Un abrazo" },
  { id: "suave", label: "Que me hables suave" },
  { id: "respirar", label: "Que respiremos juntos" },
  { id: "seguimos", label: "Que me digas que seguimos bien" },
];

export const SEMILLA_12 = {
  id: "semilla12",
  mundo: "clima",
  caminoId: "emotional_regulation", // ocupa la parada de la semilla DBT anterior
  caminoTitulo: "Calmar el enojo", // APROBADO: en el Camino se lee de qué trata, no el nombre del mundo
  totalPasos: 6,
  puntos: true,
  bambu: 20,
  premiarSiYaLeida: true,
  atras: true,
  sinPortada: true,
  inicio: "portada",
  partes: ["lectura", "respira_antes", "validar"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"

  compartir: ["meAyuda", "palabraPropuesta", "palabraElegida", "palabraElegidaEn"],
  soloLocal: ["tablero", "stopJuego"],

  portada: { etiqueta: "Semilla no.10", titulo: TITULO },

  pantallas: {
    // APROBADO · Portada: de qué trata, qué se hace hoy, cuánto dura y qué verá la pareja
    portada: {
      tipo: "inicio",
      pieza: "portada",
      etiqueta: "Semilla no.10",
      titulo: "Calma antes de explotar",
      subtitulo: "Cuando el enojo sube mucho es fácil decir algo que lastima. Aprende a bajarlo antes de hablar.",
      imagen: { src: "/lessons/dbt/dbt_portada.png", w: 290, h: 165 },
      bandeja: "Hoy vas a…",
      pasos: ["Conocer 4 pasos para frenar", "Practicar cómo calmar tu cuerpo", "Armar tu parte del plan para cuando discutan"], // APROBADO 27 dic 2026
      duracion: "Unos 10 minutos. Tu pareja solo verá qué te ayuda y la palabra de pausa que propongas, cuando los dos terminen.",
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
          etiqueta: "Semilla no.10",
          titulo: `🧘 ${TITULO}`,
          escena: "intro",
          autor: AUTOR,
          imagen: img("01_lectura_intro"),
          // APROBADO 27 dic 2026: dos tarjetas con una sola historia, la cena. Calmar el cuerpo y reconocer se explican en su ejercicio
          texto: 'Quedaron de cenar y tu pareja llega una hora tarde, sin avisar. Sientes calor en la cara y ya traes la frase lista: "Nunca piensas en mí". Si la dices así, empieza la pelea. Si te frenas un momento, puedes decir lo que de verdad te pasa.',
        },
        { titulo: "🛑 Así se ve frenar en 4 pasos", escena: "stop", subtitulo: "La misma cena, con una pausa", imagen: img("01_lectura_stop"), letras: EJEMPLO_STOP }, // APROBADO 27 dic 2026
      ],
      siguiente: "cuandoExploto",
    },

    // 02 · Paso 1 · PRIVADO
    cuandoExploto: {
      tipo: "elegir_una",
      pieza: "exploto",
      paso: 1,
      titulo: "Cuando sientes que vas a explotar, ¿qué haces casi siempre?",
      ayuda: "Piensa en la última vez que te enojaste mucho y elige lo que más se parezca.", // APROBADO
      imagen: img("02_explotar"),
      campo: "cuandoExploto",
      opciones: [
        { id: "digo_cosas", label: "Digo cosas de las que luego me arrepiento" },
        { id: "me_voy", label: "Me encierro o me voy sin decir nada" },
        { id: "silencio", label: "Me quedo en silencio pero hirviendo por dentro" },
        { id: "manejo", label: "Lo puedo manejar casi siempre" },
        { id: "prefiero_no", label: "Prefiero no contestar", sinRetro: true },
      ],
      retro: { texto: "Lo que hagas hoy tiene sentido. Aquí vas a sumar herramientas." },
      privado: PRIVADO,
      boton: "Continuar",
      siguiente: "stop",
    },

    // 03 · Paso 2 · PRIVADO
    stop: {
      tipo: "ordenar",
      pieza: "ordenar",
      primero: "¿Cuál va primero?", // APROBADO
      sigue: "¿Cuál sigue?", // APROBADO
      paso: 2,
      titulo: "Pon en orden los 4 pasos", // APROBADO 25 dic 2026
      ayuda: "Son los pasos para frenar antes de explotar. Toca primero el que harías primero, luego el que sigue.", // APROBADO
      campo: "stop",
      campoJuego: "stopJuego",
      sinNumero: true, // en los renglones no se ve el número: diría la respuesta
      tarjetas: STOP.letras, // en el orden correcto
      revueltas: ["O", "S", "P", "T"],
      equivocada: "Esa va más adelante. ¿Cuál va primero?", // APROBADO
      retro: { texto: "Ya tienes tus 4 pasos para frenar." },
      boton: "Continuar",
      siguiente: "respira_antes",
    },

    // 04 · Paso 3 · PRIVADO (escala → respiración → escala)
    respira_antes: {
      tipo: "escala",
      paso: 3,
      titulo: "¿Cuánta calma sientes ahorita?",
      ayuda: "Vas a respirar un minuto y a comparar tu calma antes y después. Toca un clima.", // APROBADO
      pieza: "calma",
      explica: "Tormenta es nada de calma. Cielo despejado es mucha calma.", // APROBADO
      campo: "respiraAntes",
      niveles: CLIMAS,
      extremos: ["Nada", "Mucha"],
      privado: PRIVADO,
      boton: "Continuar",
      siguiente: "respira",
    },
    respira: respiracion,
    respira_despues: {
      tipo: "escala",
      paso: 3,
      titulo: "¿Y ahora?",
      ayuda: "¿Cuánta calma sientes después de respirar? Toca un clima.", // APROBADO
      pieza: "calma",
      campoAntes: "respiraAntes",
      marcaAntes: "Antes", // APROBADO
      campo: "respiraDespues",
      niveles: CLIMAS,
      extremos: ["Nada", "Mucha"],
      privado: PRIVADO,
      retro: r => (!r.respiraDespues ? null : subio(r.respiraAntes, r.respiraDespues)
        ? { texto: "Eso hace tu cuerpo cuando exhalas más largo." }
        : { texto: "A veces toma más de un minuto. Puedes repetirlo cuando quieras." }),
      boton: "Continuar",
      siguiente: "tipp",
    },

    // 05 · Paso 4 · PRIVADO
    tipp: {
      tipo: "elegir_una",
      pieza: "tipp",
      paso: 4,
      titulo: "¿Qué te late probar para calmarte?",
      ayuda: "Son cuatro formas de calmar tu cuerpo cuando la emoción es muy fuerte. Elige una.", // APROBADO
      campo: "tipp",
      opciones: TIPP.letras.map(l => ({
        id: l.id,
        label: `${l.letra} · ${l.nombre}`,
        resumen: RESUMEN_TIPP[l.id],
        detalle: l.texto,
        imagen: img(`05_tipp_${l.id}`, 120, 120),
        retro: PRECAUCION[l.id] || RETRO_TIPP,
      })),
      privado: PRIVADO,
      // Con precaución (Agua fría, Moverte con energía), el botón es "Entendido"
      boton: r => (PRECAUCION[r.tipp] ? "Entendido" : "Continuar"),
      siguiente: "validar",
    },

    // 06 · Paso 5 · PRIVADO
    validar: {
      tipo: "clasificar",
      pieza: "validar",
      bandeja: "Toca una frase y luego su nube", // APROBADO
      intenta: "Prueba con la otra nube.", // APROBADO
      terminado: "¡Listo! Cada frase está en su nube", // APROBADO
      paso: 5,
      titulo: "¿Qué frase le haría sentir que le entiendes?", // APROBADO 27 dic 2026
      ayuda: "Decirle que lo que siente tiene sentido ayuda mucho, aunque tú lo veas distinto.", // APROBADO 27 dic 2026
      imagen: img("06_validar"),
      etiquetaGlobo: "Tu pareja dice:", // APROBADO
      globo: '"Me sentí muy mal cuando no llegaste a la cena"',
      campo: "validar",
      cajas: [
        { id: "valida", label: "Sí ayuda" }, // APROBADO 27 dic 2026
        { id: "no_valida", label: "No ayuda" }, // APROBADO 27 dic 2026
      ],
      tarjetas: [
        { id: "entiendo", texto: '"Entiendo que te hayas sentido mal, tiene sentido después de lo que pasó"', caja: "valida", retro: "Le dice que lo que siente tiene sentido.", equivocada: "Le dice que lo que siente tiene sentido." },
        { id: "no_es_para_tanto", texto: '"No es para tanto"', caja: "no_valida", retro: "Minimiza lo que siente.", equivocada: "Minimiza lo que siente." },
        { id: "no_esperarme", texto: '"Lo que tienes que hacer es no esperarme"', caja: "no_valida", retro: "Busca la solución antes de escuchar.", equivocada: "Busca la solución antes de escuchar." },
        { id: "te_dolio", texto: '"Te dolió que no llegara, ¿verdad?"', caja: "valida", retro: "Nombra lo que siente.", equivocada: "Nombra lo que siente." },
      ],
      final: VALIDAR,
      boton: "Continuar",
      siguiente: "plan",
    },

    // 07 · Paso 6 · COMPARTIBLE (mochi)
    plan: {
      tipo: "elegir_y_escribir",
      pieza: "plan",
      paso: 6,
      titulo: "Nuestro plan de emergencia",
      ayuda: "Es lo que harán cuando una plática suba de tono. Contesta tu parte; tu pareja contestará la suya.", // APROBADO
      imagen: img("07_plan"),
      chips: {
        titulo: "Cuando me desbordo, lo que me ayuda es…",
        campo: "meAyuda",
        max: 2,
        contador: "{n} de {max}",
        opciones: ME_AYUDA,
      },
      corto: {
        titulo: "Nuestra palabra para pedir pausa",
        ayuda: "Si alguien la dice, paran un rato y retoman la plática con más calma. Propón una.", // APROBADO
        campo: "palabraPropuesta",
        max: 30, // APROBADO
        ideas: "Ideas:", // APROBADO
        pistas: ["Pausa panda", "Tiempo"],
      },
      // El mochi se junta con las dos partes; la palabra elegida también viaja en la mitad de cada quien
      campos: ["meAyuda", "palabraPropuesta", "palabraElegida", "palabraElegidaEn"],
      camposSaltar: ["meAyuda", "palabraPropuesta"],
      mochi: {
        titulo: "Nuestro plan de emergencia",
        listo: "Ya contestaron los dos. Este es su plan.", // APROBADO
        leAyuda: "Cuando {nombre} se desborda, le ayuda…",
        palabraTitulo: "Nuestra palabra",
        palabraInstruccion: "Toquen una para elegirla. La pueden cambiar cuando quieran.", // APROBADO
        propuso: "La propuso {nombre}", // APROBADO
      },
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
      opciones: MISIONES_12,
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO_12 }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 09
    sembrada: {
      tipo: "sembrada",
      pieza: "final",
      subtitulo: "Tu misión ya está en tu rutina de Raíces.",
      privado: "Solo tú la ves",
      nota: "Cuando la hagas, márcala en Raíces, en la parte “Yo”. Si esta semana no se puede, no pierdes nada.",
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
    plan: { pantalla: "plan" },
    practicar: { boton: "Respirar ahora", arriba: true, inicio: "respira", pantallas: { respira: { ...respiracion, paso: undefined } } },
    consulta: [STOP, TIPP],
    bloques: [],
    platicar: { titulo: REFLEXIONEN.titulo, tituloMundo: REFLEXIONEN.tituloMundo, preguntas: REFLEXIONEN.preguntas },
    propias: ["cuandoExploto", "tipp"],
    notaPrivada: PRIVADO,
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: { rutina: true, tipo: "dbt", campoTexto: "accion", vence: venceReto },

  // Check-in en la rutina cuando vence: mismos textos de las Semillas no.7 a no.11
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO_12 },
  },

  // Lo que se guarda en la cuenta al terminar (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => ({
    cuandoExploto: r.cuandoExploto ?? null,
    stop: { terminado: r.stop?.terminado === true },
    respiracion: { antes: r.respiraAntes ?? null, despues: r.respiracion === "hecho" ? r.respiraDespues ?? null : null, estado: r.respiracion === "hecho" ? "hecho" : "luego" },
    tipp: r.tipp ?? null,
    validar: { terminado: r.validar?.terminado === true },
    meAyuda: Array.isArray(r.meAyuda) ? r.meAyuda : [],
    palabraPropuesta: typeof r.palabraPropuesta === "string" && r.palabraPropuesta.trim() ? r.palabraPropuesta.trim() : null,
    palabraElegida: r.palabraElegida ?? null,
    palabraElegidaEn: r.palabraElegidaEn ?? null,
    completadaEn: new Date().toISOString(),
  }),
};
