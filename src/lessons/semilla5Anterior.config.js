// Versión anterior de la Semilla no.5 (hasta el 24 dic 2026). Ya no se abre: se queda para que las misiones que alguien
// ya tenía en su rutina y su check-in sigan funcionando. La nueva: semilla5.config.js.
//
// Semilla no.5 de la serie "Los 5 Lenguajes del Amor": Contacto Físico.
// Todo el contenido y los caminos viven aquí; el motor (LessonFlow) es el mismo de las anteriores.
//
// Textos: copiados EXACTOS de los diseños de la Semilla no.5 (imágenes 01–08).
// TODO_TEXTO = texto que falta escribir. Una ReasonCard con TODO_TEXTO se salta.
//
// Enfoque: preferencias y consentimiento. Ninguna respuesta es "mejor" que otra;
// el reto siempre es ofrecer o preguntar. Sin contadores, rachas ni metas de "más contacto".
//
// Caminos según "¿Cómo te sientes con el contacto que tienen hoy?":
//   Me gusta así                  → elige → sembrada
//   Quisiera más / Quisiera menos → ReasonCard → elige → sembrada
//   Es complicado                 → cierre sin reto → fin (no se crea reto)
import { TODO_TEXTO, IMG, CUANDO } from "./textos";
import { SERIE_LENGUAJES } from "./leccion1.config";
import { textoListo } from "../logic/leccionFlow";

const caminoSegun = r =>
  r.comoSeSiente === "es_complicado" ? "complicado"
    : r.comoSeSiente === "me_gusta_asi" ? "elige"
      : "razones";

export const CONTACTO_ANTERIOR = {
  id: "semilla5",
  serie: SERIE_LENGUAJES.id,
  totalPasos: 5,
  inicio: "contacto",

  // Campos que se comparten con la pareja (mecánica del mochi: se ven cuando los dos terminan).
  // comoSeSiente, el camino y el reto son PRIVADOS y nunca van aquí.
  compartir: ["contactoFavorito", "momentosDisfruta", "momentosEspacio", "espacioOtro"],

  // Vista del mochi al abrir la semilla ya terminada desde el Camino (MochiRespuestas).
  // Textos adaptados de la pantalla de mochi de Conócete; {pareja} = nombre de la pareja.
  mochi: {
    esperando: "Tu mitad está lista. Se abre cuando {pareja} termine la semilla.",
    parejaLista: "{pareja} ya puso su mitad. Termina la semilla para abrirlas.",
    abierto: "",
    vacio: "",
    boton: "Volver a mis semillas",
  },

  portada: {
    etiqueta: "Semilla no.5",
    titulo: "Contacto físico",
    texto: "A veces el cuerpo dice lo que las palabras no alcanzan. Más allá de los besos y las caricias, esto también significa tomarse de la mano, abrazarse, sentarse cerca.", // PROPUESTO: revisar (antes terminaba en "abrazarse...")
    imagen: IMG.abrazo,
    boton: "Empezar",
    botonArriba: true,
  },

  pantallas: {
    // 02
    contacto: {
      tipo: "opciones",
      modo: "checkbox",
      max: 5,
      paso: 1,
      titulo: "¿Qué contacto te llena más?",
      subtitulo: "Elige hasta 5",
      campo: "contactoFavorito",
      opciones: [
        { id: "abrazos", label: "Abrazos" },
        { id: "mano", label: "Tomarnos de la mano" },
        { id: "besos", label: "Besos" },
        { id: "pelo", label: "Caricias en el pelo" },
        { id: "masajes", label: "Masajes" },
        { id: "acurrucarnos", label: "Acurrucarnos" },
        { id: "cerca", label: "Sentarnos cerca" },
        // Excluyente: al marcarla se desmarcan las demás, y al marcar otra se desmarca ella
        { id: "poco_contacto", label: "Prefiero poco contacto", excluyente: true },
      ],
      boton: "Continuar",
      siguiente: "disfrutas",
    },

    // 03
    disfrutas: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 2,
      titulo: "¿Cuándo lo disfrutas más?",
      subtitulo: "Puedes elegir varias",
      campo: "momentosDisfruta",
      opciones: [
        { id: "despertar", label: "Al despertar" },
        { id: "despedirnos", label: "Al despedirnos" },
        { id: "reencontrarnos", label: "Al reencontrarnos" },
        { id: "triste", label: "Cuando estoy triste" },
        { id: "viendo_algo", label: "Viendo algo juntos" },
        { id: "antes_dormir", label: "Antes de dormir" },
      ],
      boton: "Continuar",
      siguiente: "espacio",
    },

    // 04
    espacio: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 3,
      titulo: "¿Cuándo prefieres espacio?",
      subtitulo: "Puedes elegir varias",
      campo: "momentosEspacio",
      campoOtro: "espacioOtro",
      opciones: [
        { id: "enojo", label: "Cuando me enojo" },
        { id: "dia_pesado", label: "Después de un día pesado" },
        { id: "publico", label: "En público" },
        { id: "abruma", label: "Cuando algo me abruma" },
        { id: "otro", label: "Otro", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "como_te_sientes",
    },

    // 05 · Privada: nunca se le muestra a la pareja
    como_te_sientes: {
      tipo: "opcion_grande",
      paso: 4,
      imagen: IMG.corazon,
      titulo: "¿Cómo te sientes con el contacto que tienen hoy?",
      campo: "comoSeSiente",
      opciones: [
        { id: "me_gusta_asi", label: "Me gusta así" },
        { id: "quisiera_mas", label: "Quisiera más" },
        { id: "quisiera_menos", label: "Quisiera menos" },
        { id: "es_complicado", label: "Es complicado" },
      ],
      siguiente: caminoSegun,
    },

    // ReasonCard (camino "Quisiera más" / "Quisiera menos"). Sin texto, se salta.
    razones: {
      tipo: "razones",
      paso: 4,
      ids: r => (r.comoSeSiente ? [`contacto_${r.comoSeSiente}`] : []),
      boton: "Continuar",
      siguiente: "elige",
    },

    // 06 · Es complicado: cierre sin reto, no se agrega nada a la rutina
    complicado: {
      tipo: "cierre_sin_reto",
      paso: 4,
      imagen: IMG.te,
      titulo: "Está bien que sea complicado",
      // Contenido de la tarjeta; cada elemento es un párrafo
      // El tercer párrafo deja a propósito un camino hacia la terapia.
      parrafos: [
        "El contacto físico puede traer muchas cosas: el cansancio, el estrés, cómo te sientes con tu cuerpo o experiencias que dejaron huella.",
        "Puedes ir a tu ritmo. Decir qué te gusta y qué no también es una forma de cuidarse.",
        "Si el contacto te trae recuerdos difíciles o te hace sentir mal, hablarlo con una psicóloga o un psicólogo puede ayudarte mucho.",
      ],
      boton: "Terminar",
      siguiente: null,
    },

    // 07
    elige: {
      tipo: "elegir_plan",
      paso: 5,
      titulo: "Elige tu misión",
      campo: "accion",
      // Lista fija: siempre ofrecer o preguntar, nunca imponer
      opciones: [
        { id: "preguntar_abrazo", label: "Preguntarle cómo le gusta que le abrace" },
        { id: "mano_caminar", label: "Ofrecerle la mano al caminar" },
        { id: "respetar_espacio", label: "Respetar su momento de espacio" },
      ],
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO }],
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

  // Textos de las ReasonCards, por respuesta de la pantalla 05. Los escribe la autora.
  razones: {
    contacto_quisiera_mas: "Pedir más contacto es válido. Ayuda decir qué te gustaría en concreto: “¿Me abrazas un ratito cuando llegues?” es más fácil de cumplir que “Ya nunca me abrazas”. Si tu pareja dice “ahorita no”, puede ser cansancio o su momento del día. Intenten en otro rato.",
    contacto_quisiera_menos: "También es válido querer menos contacto. Ayuda decirlo con cariño y proponer otra forma de estar juntos: “Hoy no tengo ganas de abrazos, ¿vemos una peli juntos?”. Así tu pareja sabe que la quieres cerca.",
  },

  // Reto personal: se agrega a la rutina privada (actos que hace por su pareja cada día). No va a Burbuja.
  reto: { rutina: true, tipo: "contacto_fisico", campoTexto: "accion" },

  // Check-in en la rutina cuando pasa la fecha (sin notificaciones)
  // noPude = mensaje amable al tocar "No pude".
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Sí, lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
  },

  resultado: r => {
    const out = {
      contactoFavorito: r.contactoFavorito || [],
      momentosDisfruta: r.momentosDisfruta || [],
      momentosEspacio: r.momentosEspacio || [],
      comoSeSiente: r.comoSeSiente,
      completadaEn: new Date().toISOString(),
    };
    if (out.momentosEspacio.includes("otro") && textoListo(r.espacioOtro)) out.espacioOtro = r.espacioOtro.trim();
    return out;
  },
};
