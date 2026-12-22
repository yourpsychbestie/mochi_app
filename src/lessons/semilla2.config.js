// Semilla no.2 de la serie "Los 5 Lenguajes del Amor": Tiempo de Calidad.
// Todo el contenido y los caminos viven aquí; el motor (LessonFlow) es el mismo de la no.1.
//
// Textos: copiados EXACTOS de los diseños de la Semilla no.2 (imágenes 01–08).
// TODO_TEXTO = texto que falta escribir. Una ReasonCard con TODO_TEXTO se salta.
import { TODO_TEXTO, IMG, CUANDO, ULTIMA_VEZ, esReciente } from "./textos";
import { SERIE_LENGUAJES } from "./leccion1.config";
import { textoListo } from "../logic/leccionFlow";

export const SEMILLA_TIEMPO = {
  id: "semilla2",
  serie: SERIE_LENGUAJES.id,
  totalPasos: 5,
  inicio: "momentos",

  // 01 · Portada: el botón va debajo del texto y los pandas abajo
  portada: {
    etiqueta: "Semilla no.2",
    titulo: "Tiempo de calidad",
    texto: "Hay parejas que pasan horas juntas sin tener nunca tiempo de calidad. Lo más importante es estar presente y tener la intención de disfrutar ese momento.",
    imagen: IMG.te,
    boton: "Empezar",
    botonArriba: true,
  },

  pantallas: {
    // 02
    momentos: {
      tipo: "opciones",
      modo: "checkbox",
      max: 5,
      otroRequiereTexto: true, // "Otro" vacío no cuenta (no podría salir en el plan)
      paso: 1,
      titulo: "¿Qué momentos juntos te llenan más?",
      subtitulo: "Elige hasta 5",
      campo: "momentosFavoritos",
      campoOtro: "momentoOtro",
      opciones: [
        { id: "peliculas", label: "Ver películas" },
        { id: "caminar", label: "Salir a caminar" },
        { id: "platicar_comiendo", label: "Platicar mientras comen" },
        { id: "bailar", label: "Salir a bailar" },
        { id: "cenar", label: "Salir a cenar" },
        { id: "conciertos", label: "Ir a conciertos" },
        { id: "otro", label: "Otro", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "ultima_vez",
    },

    // 03
    ultima_vez: {
      tipo: "opcion_grande",
      paso: 2,
      imagen: IMG.sentados,
      titulo: "¿Cuándo fue la última vez que tuvieron un momento así?",
      campo: "ultimaVez",
      opciones: ULTIMA_VEZ,
      siguiente: r => (esReciente(r.ultimaVez) ? "especial" : "impide"),
    },

    // 04 (camino "Esta semana" / "Este mes")
    especial: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 3,
      titulo: "¿Qué lo hizo especial?",
      subtitulo: "Puedes elegir varias",
      campo: "especial",
      campoOtro: "especialOtra",
      opciones: [
        { id: "sin_celular", label: "Estábamos sin celular" },
        { id: "platicamos", label: "Platicamos mucho" },
        { id: "algo_nuevo", label: "Hicimos algo nuevo" },
        { id: "nos_reimos", label: "Nos reímos" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "plan",
    },

    // 05 (camino "Hace meses" / "No me acuerdo")
    impide: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 3,
      titulo: "¿Qué se los impide?",
      subtitulo: "Puedes elegir varias",
      campo: "impide",
      campoOtro: "impideOtra",
      opciones: [
        { id: "impide_trabajo", label: "Trabajo u horarios" },
        { id: "impide_cansancio", label: "Cansancio" },
        { id: "impide_celular", label: "El celular" },
        { id: "impide_dinero", label: "Dinero" },
        { id: "impide_familia", label: "Hijos o familia" },
        { id: "impide_no_saben", label: "No sabemos qué hacer" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "razones",
    },

    // ReasonCards después de 05. Si ningún motivo tiene texto, se salta.
    razones: {
      tipo: "razones",
      paso: 3,
      ids: r => r.impide || [],
      boton: "Continuar",
      siguiente: "plan",
    },

    // 06
    plan: {
      tipo: "elegir_plan",
      paso: 4,
      titulo: "Elige tu misión: un plan",
      opcionesDe: "momentos",
      campo: "plan",
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO }],
      toggle: { campo: "sinCelulares", label: "Sin celulares", porDefecto: true },
      boton: "Enviar invitación",
      siguiente: "sembrada",
    },

    // 07
    sembrada: {
      tipo: "sembrada",
      paso: 5,
      imagen: IMG.abrazo,
      titulo: "¡Semilla sembrada!",
      planTitulo: "Plan de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Textos de las ReasonCards, por id de motivo. Los escribe la autora.
  razones: {
    impide_trabajo: TODO_TEXTO,
    impide_cansancio: TODO_TEXTO,
    impide_celular: TODO_TEXTO,
    impide_dinero: TODO_TEXTO,
    impide_familia: TODO_TEXTO,
    impide_no_saben: TODO_TEXTO,
  },

  // Estado del plan en la tarjeta "Plan de la semana"
  estados: {
    esperando_pareja: "Esperando a tu pareja",
    aceptado: "¡Ya quedó!",
    reprogramado: "Nuevo día por confirmar",
    hecho: "¡Lo hicieron!",
  },
  // Se muestra en lugar del estado si la pareja todavía no está vinculada (el plan queda guardado)
  sinPareja: "Se envía cuando se vinculen",

  plan: { tipo: "tiempo_calidad" },

  // 08 · Invitación (la ve la pareja)
  invitacion: {
    imagen: IMG.sentados,
    titulo: "¡Tu pareja te invitó a un plan!",
    planTitulo: "Plan de la semana",
    aceptar: "Aceptar",
    proponer: "Proponer otro día",
    // Pantalla extra "Proponer otro día"
    proponerTitulo: "¿Qué día te queda mejor?",
    cuandoTitulo: "¿Cuándo?",
    enviarPropuesta: "Enviar propuesta",
    // Quien invitó ve la nueva fecha y puede aceptarla
    propuestaTitulo: "Tu pareja propone otro día",
    aceptarPropuesta: "Aceptar el nuevo día",
    // Avisos (notificación dentro de la app y local)
    notifInvitacion: "¡Tu pareja te invitó a un plan!",
    avisoAceptado: "¡Tu pareja aceptó el plan! 💗",
    avisoReprogramado: "Tu pareja propuso otro día para el plan",
  },

  // Check-in al terminar el periodo del plan (reutiliza la pantalla de la Semilla no.1).
  // "Sí" y "Todavía no" son los mismos botones del check-in de la no.1.
  checkin: {
    notifTitulo: "¿Cómo les fue con su plan? 💗",
    notifCuerpo: "Entra a Mochi y cuéntanos si lo hicieron.",
    titulo: "¿Hicieron su plan?",
    si: "Sí",
    todavia: "Todavía no",
    noCulpa: "Está bien. Hay semanas complicadas. Pueden elegir otro día.",
    cuandoTitulo: "¿Cuándo?",
    guardarCambio: "Guardar",
  },

  // Registro privado de la semilla, solo con los campos del camino elegido
  resultado: r => {
    const out = { momentosFavoritos: r.momentosFavoritos || [], ultimaVez: r.ultimaVez, completadaEn: new Date().toISOString() };
    if (out.momentosFavoritos.includes("otro") && textoListo(r.momentoOtro)) out.momentoOtro = r.momentoOtro.trim();
    if (esReciente(r.ultimaVez)) {
      out.especial = r.especial || [];
      if (out.especial.includes("otra") && textoListo(r.especialOtra)) out.especialOtra = r.especialOtra.trim();
    } else {
      out.impide = r.impide || [];
      if (out.impide.includes("otra") && textoListo(r.impideOtra)) out.impideOtra = r.impideOtra.trim();
    }
    return out;
  },
};
