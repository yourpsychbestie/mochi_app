// Semilla no.3 de la serie "Los 5 Lenguajes del Amor": Regalos.
// Todo el contenido y los caminos viven aquí; el motor (LessonFlow) es el mismo de las anteriores.
//
// Textos: copiados EXACTOS de los diseños de la Semilla no.3 (imágenes 01–08).
// TODO_TEXTO = texto que falta escribir. Una ReasonCard con TODO_TEXTO se salta.
import { TODO_TEXTO, IMG, CUANDO, ULTIMA_VEZ, esReciente } from "./textos";
import { SERIE_LENGUAJES } from "./leccion1.config";
import { textoListo } from "../logic/leccionFlow";

export const SEMILLA_REGALOS = {
  id: "semilla3",
  serie: SERIE_LENGUAJES.id,
  totalPasos: 5,
  inicio: "detalles",
  // Libreta privada (por usuario); nunca se comparte
  libreta: "libretaPistas",
  libretaTitulo: "Mi libreta de regalos", // nombre de la tarjeta en Perfil

  portada: {
    etiqueta: "Semilla no.3",
    titulo: "Regalos",
    texto: "El detalle y la intención importan más que el precio. Un café, una flor, una comida rica... Es una forma de decir: “pensé en ti”.",
    imagen: IMG.corazon,
    boton: "Empezar",
    botonArriba: true,
  },

  pantallas: {
    // 02
    detalles: {
      tipo: "opciones",
      modo: "checkbox",
      max: 5,
      paso: 1,
      titulo: "¿Qué detalles te llenan más?",
      subtitulo: "Elige hasta 5",
      campo: "detallesFavoritos",
      campoOtro: "detalleOtro",
      opciones: [
        { id: "pequenos", label: "Detalles pequeños" },
        { id: "hecho_a_mano", label: "Algo hecho a mano" },
        { id: "cartas", label: "Cartas o notas" },
        { id: "recuerdo", label: "Un recuerdo de los dos" },
        { id: "experiencias", label: "Experiencias" },
        { id: "necesitaba", label: "Algo que necesitaba" },
        { id: "sorpresas", label: "Sorpresas sin fecha especial" },
        { id: "otro", label: "Otro", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "libreta",
    },

    // 03 · Libreta de pistas (privada)
    libreta: {
      tipo: "lista_frases",
      paso: 2,
      titulo: "¿Qué cosas has notado que le gustan a tu pareja?",
      privado: "Esto solo lo verás tú",
      pistasTitulo: "Inspiración",
      // Al tocar una pista se usa como placeholder del campo (no se agrega como texto)
      pistas: ["Algo que mencionó", "Algo que se le acabó", "Un antojo", "Sus hobbies"],
      placeholder: "Escribe otra idea…",
      boton: "Continuar",
      siguiente: "ultima_vez",
    },

    // 04
    ultima_vez: {
      tipo: "opcion_grande",
      paso: 3,
      imagen: IMG.sentados,
      titulo: "¿Cuándo fue la última vez que le diste un detalle sin ocasión especial?",
      campo: "ultimaVez",
      opciones: ULTIMA_VEZ,
      siguiente: r => (esReciente(r.ultimaVez) ? "reaccion" : "impide"),
    },

    // 05 (camino "Esta semana" / "Este mes")
    reaccion: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 4,
      titulo: "¿Cómo reaccionó tu pareja?",
      subtitulo: "Puedes elegir varias",
      campo: "reaccion",
      campoOtro: "reaccionOtra",
      opciones: [
        { id: "feliz", label: "Se puso feliz" },
        { id: "sorprendio", label: "Se sorprendió" },
        { id: "pena", label: "Le dio pena" },
        { id: "no_dijo_mucho", label: "No dijo mucho" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "razones",
    },

    // 06 (camino "Hace meses" / "No me acuerdo")
    impide: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 4,
      titulo: "¿Qué te lo impide?",
      subtitulo: "Puedes elegir varias",
      campo: "impide",
      campoOtro: "impideOtra",
      opciones: [
        { id: "regalo_dinero", label: "Dinero" },
        { id: "regalo_no_se", label: "No sé qué le gusta" },
        { id: "regalo_olvido", label: "Se me olvida" },
        { id: "regalo_no_importante", label: "Siento que no es importante" },
        { id: "regalo_miedo", label: "Me da miedo que no le guste" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "razones",
    },

    // ReasonCards: "No dijo mucho" en el camino de 05; un motivo por tarjeta en el de 06.
    // Si ninguna tiene texto, se salta.
    razones: {
      tipo: "razones",
      paso: 4,
      ids: r => (esReciente(r.ultimaVez)
        ? ((r.reaccion || []).includes("no_dijo_mucho") ? ["regalo_reaccion_poca"] : [])
        : r.impide || []),
      boton: "Continuar",
      siguiente: "elige",
    },

    // 07
    elige: {
      tipo: "elegir_plan",
      paso: 5,
      titulo: "Elige tu misión: un detalle",
      opcionesDe: "libreta",
      campo: "idea",
      grupos: [
        { campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO },
        {
          campo: "presupuesto",
          titulo: "Presupuesto (opcional)",
          opcional: true,
          opciones: [
            { id: "hecho_a_mano", label: "Hecho a mano" },
            { id: "pequeno", label: "Algo pequeño" },
            { id: "especial", label: "Algo especial" },
          ],
        },
      ],
      // El diseño dice "Guardar en Burbuja", pero el reto ahora va a la rutina personal;
      // se usa el texto del diseño de la Semilla no.4.
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 08
    sembrada: {
      tipo: "sembrada",
      paso: 5,
      imagen: IMG.abrazo,
      titulo: "¡Semilla sembrada!",
      planTitulo: "Misión de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Textos de las ReasonCards, por id. Los escribe la autora.
  razones: {
    regalo_reaccion_poca: TODO_TEXTO,
    regalo_dinero: TODO_TEXTO,
    regalo_no_se: TODO_TEXTO,
    regalo_olvido: TODO_TEXTO,
    regalo_no_importante: TODO_TEXTO,
    regalo_miedo: TODO_TEXTO,
  },

  // Reto personal: se agrega a la rutina privada ("Nuestra rutina de hoy", solo en su teléfono)
  reto: { rutina: true, tipo: "regalos", campoTexto: "idea" },

  // Check-in en la rutina cuando pasa la fecha (sin notificaciones)
  checkinRutina: { // mismos textos que las semillas 5 y 6
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Sí, lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
  },

  resultado: r => {
    const out = { detallesFavoritos: r.detallesFavoritos || [], ultimaVez: r.ultimaVez, completadaEn: new Date().toISOString() };
    if (out.detallesFavoritos.includes("otro") && textoListo(r.detalleOtro)) out.detalleOtro = r.detalleOtro.trim();
    if (esReciente(r.ultimaVez)) {
      out.reaccion = r.reaccion || [];
      if (out.reaccion.includes("otra") && textoListo(r.reaccionOtra)) out.reaccionOtra = r.reaccionOtra.trim();
    } else {
      out.impide = r.impide || [];
      if (out.impide.includes("otra") && textoListo(r.impideOtra)) out.impideOtra = r.impideOtra.trim();
    }
    return out;
  },
};
