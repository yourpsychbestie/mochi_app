// Semilla "Regulación Emocional" (DBT). Ocupa la parada "emotional_regulation" del Camino (etapa Flor).
// El motor (LessonFlow) es el mismo de las otras semillas; las pantallas nuevas viven en PantallasDBT.jsx.
//
// Textos: los de Johana van EXACTOS de la spec "Mochi · Semilla Regulación Emocional (DBT)" (10 dic 2026).
// PROPUESTO = texto de interfaz marcado [propuesta] en la spec (o que agregó Claude). Necesita la aprobación
// de Johana antes de publicar.
//
// Flujo (10 pasos en la barra; la portada no cuenta, igual que en el diseño de Canva):
//   portada → sentir → stop → orden → tipp → respira → validar → quiz → frase → juntos ("Juntar mochi") → listo
// La pantalla "sentir" no bloquea nada: solo decide cuál herramienta lleva "Recomendada para ti".
//
// Privacidad:
//   - sentir, el juego, el quiz y el medidor de la respiración se quedan en el teléfono (`soloLocal`):
//     ni siquiera van al avance guardado.
//   - la frase de la pantalla 9 va a la caja de emergencia de la persona (privada).
//   - las respuestas de "Reflexionen juntos" solo van a la pareja si la persona enciende "Compartir".
import { textoListo } from "../logic/leccionFlow";

// Ilustraciones de Canva (PNG con fondo transparente). Si falta un archivo, PandaArt muestra un espacio reservado.
// w × h = proporción aproximada del diseño.
const DIR = "/lessons/dbt";
export const IMG_DBT = {
  portada: { src: `${DIR}/dbt_portada.png`, w: 320, h: 180 }, // MAHdToI-TYc · pandas con botiquín
  sentir: { src: `${DIR}/dbt_sentir.png`, w: 300, h: 240 }, // MAHdThSpmhI · panda enojado con termómetro
  stop: { src: `${DIR}/dbt_stop.png`, w: 200, h: 160 }, // MAHdTlcfyOQ · panda con señal de alto
  orden: { src: `${DIR}/dbt_orden.png`, w: 160, h: 130 }, // MAHdTuN4wr0 · panda dando un paso atrás
  tipp: { src: `${DIR}/dbt_tipp.png`, w: 150, h: 100 }, // MAHdTgCH96E · agua fría y panda saltando
  respira: { src: `${DIR}/dbt_respira.png`, w: 150, h: 150 }, // MAHdTimZcvw · panda meditando
  validar: { src: `${DIR}/dbt_validar.png`, w: 200, h: 150 }, // MAHdTp1XBxc · panda escuchando a su pareja
  quiz: { src: `${DIR}/dbt_quiz.png`, w: 220, h: 190 }, // MAHdTgqD78w · pandas en la cena
  juntos: { src: `${DIR}/dbt_juntos.png`, w: 260, h: 180 }, // MAHdTiEBp7Q · pandas, botiquín y mochi
  celebrando: { src: `${DIR}/dbt_celebrando.png`, w: 250, h: 195 }, // MAHdTgvFxmo · pandas celebrando
};

// Frase de ejemplo de Johana (pantallas 7 y 9)
const FRASE_EJEMPLO = "Entiendo que estés molesto, tiene sentido después de lo que pasó";

const PREGUNTAS = [
  { campo: "reflexionTecnica", titulo: "¿Qué técnica creen que les serviría más?" },
  { campo: "reflexionMomento", titulo: "¿En qué momento de la semana podrían practicarla?" },
  { campo: "reflexionValidar", titulo: "¿Cómo se sienten cuando el otro valida lo que sienten?" },
];

// Pasos del STOP (texto de Johana). `letra` va en rosa.
// Nota: la spec escribe "deténte"; el diseño de Canva y la RAE dicen "detente". Se usa "detente".
const PASOS_STOP = [
  { id: "S", letra: "S · Para:", texto: "detente. No digas ni hagas nada todavía.", corto: "S · Para" },
  { id: "T", letra: "T · Toma distancia:", texto: "da un paso atrás, respira y date unos segundos.", corto: "T · Toma distancia" },
  { id: "O", letra: "O · Observa:", texto: "¿qué estás sintiendo? ¿Qué está pasando realmente?", corto: "O · Observa" },
  { id: "P", letra: "P · Procede con consciencia:", texto: "pregúntate qué respuesta te ayudaría a cuidar la relación y actúa desde ahí.", corto: "P · Procede con consciencia" },
];

const PASOS_TIPP = [
  { letra: "T · Temperatura:", texto: "mojarte la cara con agua fría ayuda al cuerpo a calmarse rápido. Si tienes algún problema del corazón, consulta antes con tu médico." },
  { letra: "I · Intenso ejercicio:", texto: "unos minutos de saltos, correr o subir escaleras ayudan a descargar la energía del enojo." },
  { letra: "P · Pausar la respiración:", texto: "respira lento, haciendo la exhalación más larga que la inhalación. Por ejemplo, inhala en 4 y exhala en 6." },
  { letra: "P · Progresiva relajación muscular:", texto: "tensa un grupo de músculos al inhalar y suéltalo al exhalar, poco a poco por todo el cuerpo." },
];

const compartidos = r => (r.compartirReflexion ? PREGUNTAS.map(q => q.campo) : []);

export const SEMILLA_DBT = {
  id: "semilla_dbt",
  caminoId: "emotional_regulation", // conserva la parada vieja del Camino
  totalPasos: 10,
  inicio: "sentir",
  bambu: 5,
  atras: true, // flecha "atrás" en todas las pantallas menos la portada
  libreta: "cajaEmergencia", // la frase de la pantalla 9 se guarda aquí (privada)
  // Nunca salen del teléfono, ni en el avance guardado
  soloLocal: ["sentir", "orden", "ordenOk", "ordenMal", "quiz", "intensidadAhora"],

  compartir: compartidos,

  // Vista del mochi al abrir la semilla terminada desde el Camino (mismos textos que la semilla TCC)
  mochi: {
    color: "rosa",
    esperando: "Tu mitad está lista. Se abre cuando {pareja} termine la semilla.",
    parejaLista: "{pareja} ya puso su mitad. Termina la semilla para abrirlas.",
    abierto: "",
    vacio: "",
    boton: "Volver a mis semillas",
    secciones: PREGUNTAS,
  },

  // 1
  portada: {
    etiqueta: "DBT · Terapia Dialéctica Conductual",
    titulo: "Regulación Emocional",
    texto: "Las emociones intensas pueden llevarnos a decir o hacer cosas que dañan la relación. La DBT, creada por Marsha Linehan, nos da herramientas concretas para bajar la intensidad y responder con más calma. Piensen en esta lección como su caja de emergencia.",
    imagen: IMG_DBT.portada,
    boton: "Empezar",
  },

  pantallas: {
    // 2 · Tocar una opción avanza. No bloquea nada: STOP y TIPP se ven siempre.
    sentir: {
      tipo: "opcion_grande",
      paso: 1,
      imagen: IMG_DBT.sentir,
      titulo: "Cuando la emoción sube, ¿cómo se siente?", // PROPUESTO
      campo: "sentir",
      opciones: [
        { id: "explotar", label: "🛑 Siento que voy a explotar" },
        { id: "intensa", label: "🧊 La emoción es muy intensa" },
      ],
      nota: "Cada respuesta abre una herramienta de su caja de emergencia", // PROPUESTO
      siguiente: "stop",
    },

    // 3
    stop: {
      tipo: "herramienta",
      estilo: "tarjeta",
      paso: 2,
      imagen: IMG_DBT.stop,
      titulo: "🛑 STOP",
      subtitulo: "Para cuando sientes que vas a explotar",
      etiqueta: "Tu freno de emergencia", // PROPUESTO
      pasos: PASOS_STOP,
      campoRecomendada: "sentir",
      recomendadaSi: "explotar",
      recomendada: "Recomendada para ti",
      animarPasos: 300, // ms entre paso y paso
      boton: "Continuar",
      siguiente: "orden",
    },

    // 4 · Juego: solo acepta S → T → O → P. Sin puntaje ni límite de intentos.
    orden: {
      tipo: "orden",
      paso: 3,
      imagen: IMG_DBT.orden,
      titulo: "Pon en orden el STOP", // PROPUESTO
      subtitulo: "Toca los pasos en el orden correcto", // PROPUESTO
      filas: ["O", "S", "P", "T"].map(id => ({ id, label: PASOS_STOP.find(x => x.id === id).corto })),
      correcto: PASOS_STOP.map(x => x.id),
      contador: "Seleccionado: {n} de 4", // PROPUESTO
      campo: "orden",
      campoOk: "ordenOk",
      campoMal: "ordenMal",
      boton: "Comprobar",
      botonSiguiente: "Continuar",
      siguiente: "tipp",
    },

    // 5
    tipp: {
      tipo: "herramienta",
      estilo: "tarjetas",
      paso: 4,
      imagen: IMG_DBT.tipp,
      titulo: "🧊 TIPP",
      subtitulo: "Para cuando la emoción es muy intensa",
      pasos: PASOS_TIPP,
      campoRecomendada: "sentir",
      recomendadaSi: "intensa",
      recomendada: "Recomendada para ti",
      nota: "En la siguiente pantalla practican la respiración juntos", // PROPUESTO
      boton: "Continuar",
      siguiente: "respira",
    },

    // 6 · 4 s inhala, 6 s exhala, 5 rondas. "Saltar" siempre visible mientras corre.
    respira: {
      tipo: "respiracion",
      paso: 5,
      imagen: IMG_DBT.respira,
      titulo: "Respiren juntos", // PROPUESTO
      subtitulo: "Inhala en 4 · exhala en 6", // PROPUESTO
      inhala: 4,
      exhala: 6,
      rondas: 5,
      textoInhala: "Inhala…",
      textoExhala: "Exhala…",
      instruccion: "Cuando el círculo crece, inhalas. Cuando se hace chiquito, exhalas.", // PROPUESTO
      ronda: "Ronda {n} de {total}", // PROPUESTO
      saltar: "Saltar",
      // Opcional y solo local (está en soloLocal): no se guarda historial
      medidor: { titulo: "¿Qué tan intensa sientes la emoción ahora?", campo: "intensidadAhora" }, // PROPUESTO
      boton: "Continuar",
      siguiente: "validar",
    },

    // 7 · Texto de Johana dividido en tres partes, sin cambiar palabras
    validar: {
      tipo: "validar",
      paso: 6,
      imagen: IMG_DBT.validar,
      titulo: "💚 Validar antes de solucionar",
      antes: "Cuando tu pareja está molesta, antes de buscar soluciones, reconoce lo que siente:",
      etiqueta: "Prueba decir", // PROPUESTO
      frase: FRASE_EJEMPLO,
      despues: "Validar significa reconocer que sus emociones tienen una razón de ser, aunque tú lo veas diferente. Sentirse comprendido baja mucho la defensiva.",
      boton: "Continuar",
      siguiente: "quiz",
    },

    // 8 · Respuesta incorrecta: feedback amable y se puede volver a elegir
    quiz: {
      tipo: "quiz",
      paso: 7,
      imagen: IMG_DBT.quiz,
      antes: "Tu pareja dice:", // PROPUESTO
      cita: "“Me sentí ignorado en la cena”", // PROPUESTO
      pregunta: "¿Qué respuesta valida?", // PROPUESTO
      campo: "quiz",
      correcta: "valida",
      opciones: [ // PROPUESTO (las tres opciones y su feedback)
        { id: "valida", label: "“Entiendo que te sintieras así, tiene sentido después de lo que pasó”", feedback: "¡Eso es! Reconoces lo que siente." },
        { id: "invalida", label: "“Pero sí te estaba haciendo caso”", feedback: "Esta respuesta invalida lo que siente. Prueba otra." },
        { id: "solucion", label: "“La próxima apago el celular y ya”", feedback: "Esta salta a la solución antes de reconocer lo que siente. Prueba otra." },
      ],
      // PROPUESTO. Usa "no es X, es Y" (ver Pendientes). Alternativa de la spec:
      // "Pista: validar es reconocer lo que siente, aunque no estés de acuerdo"
      pista: "Pista: validar no es darle la razón, es reconocer lo que siente",
      boton: "Continuar",
      siguiente: "frase",
    },

    // 9 · Privada. Guardar (≥ 3 caracteres) la manda a la caja de emergencia; se puede omitir.
    frase: {
      tipo: "frase",
      paso: 8,
      titulo: "Escribe tu propia frase para validar a tu pareja", // PROPUESTO
      privado: "Esto solo lo verás tú",
      pistasTitulo: "Pistas",
      pistas: [ // PROPUESTO
        { label: "“Entiendo que…”", inserta: "Entiendo que " },
        { label: "“Tiene sentido que…”", inserta: "Tiene sentido que " },
        { label: "“Me imagino que…”", inserta: "Me imagino que " },
        { label: "“Veo que…”", inserta: "Veo que " },
      ],
      ejemplo: FRASE_EJEMPLO,
      placeholder: "Escribe tu frase…",
      max: 200,
      minimo: 3,
      campo: "frase",
      nota: "Tu frase se guarda en su caja de emergencia 💗", // PROPUESTO
      boton: "Guardar",
      omitir: "Ahora no", // PROPUESTO (Claude): la spec dice que se puede omitir pero no da el texto
      siguiente: "juntos",
    },

    // 10 · Cada quien responde en su teléfono; "Juntar mochi" termina la semilla
    juntos: {
      tipo: "reflexion",
      paso: 9,
      imagen: IMG_DBT.juntos,
      titulo: "Reflexionen juntos",
      subtitulo: "Cada quien responde su mitad del mochi",
      tarjetaTitulo: "Preguntas para los dos",
      preguntas: PREGUNTAS,
      ayuda: "Toca cada pregunta para responderla", // PROPUESTO (Claude)
      compartir: { campo: "compartirReflexion", label: "Compartir mis respuestas con mi pareja" }, // PROPUESTO (Claude)
      nota: "Compartir es opcional: tú eliges qué mostrar",
      boton: "Juntar mochi",
      completa: true,
      siguiente: "listo",
    },

    // 11
    listo: {
      tipo: "listo_reto",
      paso: 10,
      sinAtras: true, // la semilla ya quedó terminada
      imagen: IMG_DBT.celebrando,
      titulo: "¡Listo!",
      texto: "+5 bambú 🎋 Tu reto se agregó a tus retos diarios.",
      planTitulo: "Reto de la semana",
      planTexto: "Practica tu técnica (STOP o TIPP) la próxima vez que sientas que la emoción sube, y valida una vez al día algo que sienta tu pareja.", // PROPUESTO
      planDetalles: ["1 práctica al día", "7 días"],
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Reto de 7 días en la rutina personal (no va a Burbuja). Cada día es un check opcional:
  // tocarlo marca el día, sin ejercicio extra y sin rachas que se pierdan.
  reto: {
    rutina: true,
    diario: true,
    sinEjercicio: true,
    tipo: "dbt_practica",
    dias: 7,
    texto: "Practica tu técnica (STOP o TIPP) la próxima vez que sientas que la emoción sube, y valida una vez al día algo que sienta tu pareja.", // PROPUESTO
  },
  checkinRutina: { boton: "Terminar" },

  // Caja de emergencia en Perfil: la frase guardada + accesos rápidos a STOP, TIPP y la respiración
  caja: {
    titulo: "Caja de emergencia", // PROPUESTO (Claude): nombre de la tarjeta en Perfil
    frasesTitulo: "Mis frases para validar", // PROPUESTO (Claude)
    accesos: [
      { id: "stop", label: "🛑 STOP" },
      { id: "tipp", label: "🧊 TIPP" },
      { id: "respira", label: "Respiren juntos" },
    ],
  },

  // Lo que se guarda al terminar, en la cuenta de la persona (privado). A la pareja solo llegan las respuestas
  // de "Reflexionen juntos" si encendió "Compartir" (ver `compartir`). Lo de soloLocal nunca se guarda.
  resultado: r => {
    const out = { compartirReflexion: !!r.compartirReflexion, completadaEn: new Date().toISOString() };
    PREGUNTAS.forEach(({ campo }) => { if (textoListo(r[campo])) out[campo] = r[campo].trim(); });
    return out;
  },
};
