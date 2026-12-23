// Semilla no.1 de la serie "Los 5 Lenguajes del Amor": Palabras de Afirmación.
// Todo el contenido y el flujo de la lección viven aquí. Las lecciones 2–5 copian
// este archivo y cambian solo el contenido; el motor (LessonFlow) es el mismo.
//
// Textos: copiados EXACTOS de design/leccion1 (imágenes 01–07).
// TODO_TEXTO = texto que falta escribir. Una ReasonCard con TODO_TEXTO se salta.

import { TODO_TEXTO, IMG } from "./textos";
import { textoListo } from "../logic/leccionFlow";

export { TODO_TEXTO };

export const SERIE_LENGUAJES = {
  id: "lenguajes_amor",
  titulo: "Los 5 lenguajes del amor",
  subtitulo: "¡Aprende a hablarlos todos!",
  imagen: IMG.corazon,
  boton: "Empezar",
};

const MOTIVOS = [
  { id: "me_da_pena", label: "Me da pena" },
  { id: "ya_lo_sabe", label: "Creo que ya lo sabe" },
  { id: "no_momento", label: "No encuentro el momento" },
  { id: "mi_casa", label: "En mi casa no se decían estas cosas" },
  { id: "distanciados", label: "Ahorita estamos distanciados" },
  { id: "otra", label: "Otra", abreCampo: true },
];

export const LECCION_PALABRAS = {
  id: "palabras_afirmacion",
  serie: SERIE_LENGUAJES.id,
  totalPasos: 5,
  inicio: "cosas_bonitas",

  portada: {
    etiqueta: "Semilla no.1",
    titulo: "Palabras de afirmación",
    texto: "Las palabras bonitas a veces son un abrazo al corazón. Decir “te amo”, “te ves increíble hoy”, “gracias por existir” no nos cuesta nada y para el otro pueden significar mucho.",
    imagen: IMG.corazon,
    boton: "Empezar",
  },

  pantallas: {
    // 03
    cosas_bonitas: {
      tipo: "lista_frases",
      paso: 1,
      titulo: "Dime todas las cosas bonitas que piensas de tu pareja",
      privado: "Esto solo lo verás tú",
      pistasTitulo: "Pistas",
      // Al tocar una pista se usa como placeholder del campo (no se agrega como texto)
      pistas: ["Su forma de ser", "Algo de esta semana", "Cómo te trata", "Algo físico"],
      placeholder: "Escribe otra cosa bonita…",
      boton: "Continuar",
      siguiente: "se_lo_dices",
    },

    // 04
    se_lo_dices: {
      tipo: "opcion_grande",
      paso: 2,
      imagen: IMG.sentados,
      titulo: "¡Qué lindo! ¿Se lo dices?",
      campo: "seLoDice",
      opciones: [
        { id: "si", label: "Sí" },
        { id: "a_veces", label: "A veces" },
        { id: "no", label: "No" },
      ],
      siguiente: r => (r.seLoDice === "si" ? "validacion" : "por_que"),
    },

    // 04a (camino "Sí")
    validacion: {
      tipo: "mensaje",
      paso: 3,
      imagen: IMG.corazon,
      texto: "¡Qué bonito que se lo digas! Escuchar lo que tu pareja valora de ti ayuda a sentirse cerca.",
      boton: "Continuar",
      siguiente: "reaccion",
    },

    // 04b (camino "Sí")
    reaccion: {
      tipo: "opciones",
      modo: "radio",
      paso: 3,
      titulo: "¿Cómo reacciona tu pareja cuando se lo dices?",
      campo: "reaccionPareja",
      campoOtro: "reaccionOtra",
      opciones: [
        { id: "feliz", label: "Se pone feliz" },
        { id: "apena", label: "Se apena" },
        { id: "responde", label: "Me responde con algo bonito" },
        { id: "poco", label: "No dice mucho" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "razones",
    },

    // 05 (caminos "A veces" y "No")
    por_que: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 3,
      titulo: r => (r.seLoDice === "a_veces" ? "¿Qué hace que a veces no?" : "¿Por qué?"),
      subtitulo: "Puedes elegir varias",
      campo: "motivos",
      campoOtro: "motivoOtro",
      opciones: MOTIVOS,
      boton: "Continuar",
      siguiente: "razones",
    },

    // ReasonCards entre 05 / 04b y 06. Si ningún motivo tiene texto, se salta.
    razones: {
      tipo: "razones",
      paso: 3,
      ids: r => (r.seLoDice === "si" ? (r.reaccionPareja === "poco" ? ["reaccion_poca"] : []) : r.motivos || []),
      boton: "Continuar",
      siguiente: "elige_una",
    },

    // 06
    elige_una: {
      tipo: "elegir_frase",
      paso: 4,
      titulo: r => (r.seLoDice === "si" ? "Elige una que todavía no le hayas dicho" : "Elige una para decírsela esta semana"),
      canalTitulo: "¿Cómo se lo dirás?",
      canales: [
        { id: "persona", label: "En persona" },
        { id: "mensaje", label: "Por mensaje" },
        { id: "nota", label: "En una nota" },
      ],
      boton: "Guardar en Burbuja",
      siguiente: "listo",
    },

    // 07
    listo: {
      tipo: "listo",
      paso: 5,
      imagen: IMG.abrazo,
      titulo: "¡Semilla sembrada!",
      texto: "Tus cosas bonitas quedaron guardadas en tu frasquito.",
      retoTitulo: "Reto de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Textos de las ReasonCards, por id de motivo. Los escribe la autora.
  razones: {
    me_da_pena: TODO_TEXTO,
    ya_lo_sabe: TODO_TEXTO,
    no_momento: TODO_TEXTO,
    mi_casa: TODO_TEXTO,
    distanciados: TODO_TEXTO,
    otra: TODO_TEXTO,
    reaccion_poca: TODO_TEXTO,
  },

  // Registro privado de la semilla, solo con los campos del camino elegido
  resultado: r => {
    const out = { seLoDice: r.seLoDice, completadaEn: new Date().toISOString() };
    if (r.seLoDice === "si") {
      out.reaccionPareja = r.reaccionPareja;
      if (r.reaccionPareja === "otra" && textoListo(r.reaccionOtra)) out.reaccionOtra = r.reaccionOtra.trim();
    } else {
      out.motivos = r.motivos || [];
      if (out.motivos.includes("otra") && textoListo(r.motivoOtro)) out.motivoOtro = r.motivoOtro.trim();
    }
    return out;
  },

  reto: {
    tipo: "palabras_afirmacion",
    diasCheckin: 3,
  },

  // Pantalla "Mi frasquito" (el título está en checkin.frasquitoTitulo)
  frasquito: {
    privado: "Solo tú lo ves",
    sacar: "Sacar una estrellita",
    otra: "Sacar otra",
    guardar: "Regresarla al frasco",
    salio: "Tu estrellita",
    todas: "Ver todas",
    todasTitulo: "Mis estrellitas",
    reto: "Mi reto",
    cerrar: "Cerrar",
  },

  // Check-in a los 3 días. Textos propuestos en la conversación y aprobados,
  // pendientes de revisión final de la autora.
  checkin: {
    notifTitulo: "¿Se lo dijiste? 💗",
    notifCuerpo: "Cuéntale a Mochi cómo te fue con tu reto.", // sin la frase, por privacidad en la pantalla bloqueada
    frasquitoTitulo: "Mi frasquito",
    titulo: "¿Se lo dijiste?",
    si: "Sí",
    todavia: "Todavía no",
    graciasSi: "¿Cómo reaccionó?",
    noCulpa: "Está bien. A veces da pena o no se da el momento. Puedes intentarlo otro día.",
    moverSemana: "Moverlo una semana",
    cambiar: "Cambiar frase o canal",
    guardarCambio: "Guardar",
    continuar: "Continuar",
    avisoPareja: "Tu pareja te dijo algo bonito esta semana 💗",
    loNote: "Lo noté 💗",
    notadoAviso: "{nombre} lo notó 💗",
  },
};
