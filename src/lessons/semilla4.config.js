// Semilla no.4 de la serie "Los 5 Lenguajes del Amor": Actos de Servicio.
// Todo el contenido y los caminos viven aquí; el motor (LessonFlow) es el mismo de las anteriores.
//
// Textos: copiados EXACTOS de los diseños de la Semilla no.4 (imágenes 01–09).
// TODO_TEXTO = texto que falta escribir. Una ReasonCard con TODO_TEXTO se salta.
import { TODO_TEXTO, IMG, CUANDO } from "./textos";
import { SERIE_LENGUAJES } from "./leccion1.config";
import { textoListo } from "../logic/leccionFlow";

const esJusto = r => r.reparto === "si";

export const SEMILLA_SERVICIO = {
  id: "semilla4",
  serie: SERIE_LENGUAJES.id,
  totalPasos: 5,
  inicio: "ayuda",
  // Libreta privada (por usuario); nunca se comparte
  libreta: "libretaServicio",
  libretaTitulo: "Mi libreta de ayuda", // nombre de la tarjeta en Perfil

  portada: {
    etiqueta: "Semilla no.4",
    titulo: "Actos de servicio",
    texto: "Hacer algo sin que te pidan: lavar los platos, preparar el desayuno, resolver algo que le preocupa. A veces, un “te ayudo” puede sentirse igual que un “te amo”.",
    imagen: IMG.sentados,
    boton: "Empezar",
    botonArriba: true,
  },

  pantallas: {
    // 02
    ayuda: {
      tipo: "opciones",
      modo: "checkbox",
      max: 5,
      paso: 1,
      titulo: "¿Qué ayuda te llena más?",
      subtitulo: "Elige hasta 5",
      campo: "ayudaFavorita",
      campoOtro: "ayudaOtra",
      opciones: [
        { id: "cocine", label: "Que cocine" },
        { id: "platos", label: "Que lave los platos" },
        { id: "super", label: "Que haga el súper" },
        { id: "pendiente", label: "Que resuelva un pendiente" },
        { id: "cuide", label: "Que me cuide cuando estoy mal" },
        { id: "sin_pedir", label: "Que me ayude sin pedírselo" },
        { id: "trabajo", label: "Que me apoye con el trabajo" },
        { id: "otro", label: "Otro", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "libreta",
    },

    // 03 · Libreta (privada)
    libreta: {
      tipo: "lista_frases",
      paso: 2,
      titulo: "¿Qué le preocupa o le cansa a tu pareja estos días?",
      privado: "Esto solo lo verás tú",
      pistasTitulo: "Inspiración",
      pistas: ["Algo de la casa", "Algo que siempre le toca", "Algo del trabajo", "Un trámite"],
      placeholder: "Escribe otra cosa…",
      boton: "Continuar",
      siguiente: "reparto",
    },

    // 04
    reparto: {
      tipo: "opcion_grande",
      paso: 3,
      imagen: IMG.sentados,
      titulo: "¿Sientes que las tareas están repartidas de forma justa?",
      campo: "reparto",
      opciones: [
        { id: "si", label: "Sí" },
        { id: "mas_o_menos", label: "Más o menos" },
        { id: "no", label: "No" },
      ],
      siguiente: r => (esJusto(r) ? "funciona" : "que_pasa"),
    },

    // 05 (camino "Sí")
    funciona: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 4,
      titulo: "¿Qué les funciona?",
      subtitulo: "Puedes elegir varias",
      campo: "funciona",
      campoOtro: "funcionaOtra",
      opciones: [
        { id: "platicamos", label: "Lo platicamos" },
        { id: "cada_quien", label: "Cada quien tiene sus tareas" },
        { id: "turnamos", label: "Nos turnamos" },
        { id: "sin_pedirlo", label: "Nos ayudamos sin pedirlo" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "elige",
    },

    // 06 (camino "Más o menos" / "No")
    que_pasa: {
      tipo: "opciones",
      modo: "checkbox",
      paso: 4,
      titulo: "¿Qué pasa?",
      subtitulo: "Puedes elegir varias",
      campo: "quePasa",
      campoOtro: "quePasaOtra",
      opciones: [
        { id: "servicio_yo_mas", label: "Yo hago más" },
        { id: "servicio_pareja_mas", label: "Mi pareja hace más" },
        { id: "servicio_carga_mental", label: "Uno se acuerda de todo" },
        { id: "servicio_horarios", label: "Tenemos horarios distintos" },
        { id: "servicio_no_platicado", label: "No lo hemos platicado" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      boton: "Continuar",
      siguiente: "razones",
    },

    // ReasonCards después de 06. Si ningún motivo tiene texto, se salta.
    razones: {
      tipo: "razones",
      paso: 4,
      ids: r => r.quePasa || [],
      boton: "Continuar",
      siguiente: "acuerdo",
    },

    // 07 · Acuerdo opcional (solo camino "Más o menos" / "No")
    acuerdo: {
      tipo: "acuerdo",
      paso: 4,
      imagen: IMG.te,
      titulo: "¿Quieren platicar cómo repartir las tareas?",
      agregar: "Agregar a nuestra rutina", // va a Raíces "Nosotros" por 14 días
      ahoraNo: "Ahora no",
      campo: "acuerdoAgregado",
      siguiente: "elige",
    },

    // 08
    elige: {
      tipo: "elegir_plan",
      paso: 5,
      titulo: "Elige tu misión",
      opcionesDe: "libreta",
      campo: "accion",
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 09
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

  // Textos de las ReasonCards, por id de motivo. Los escribe la autora.
  razones: {
    servicio_yo_mas: TODO_TEXTO,
    servicio_pareja_mas: TODO_TEXTO,
    servicio_carga_mental: TODO_TEXTO,
    servicio_horarios: TODO_TEXTO,
    servicio_no_platicado: TODO_TEXTO,
  },

  // Conclusión de la semilla. Con `habito`, va primero a la rutina "Nosotros" de los dos (caduca en
  // `dias`); al vencer, cada quien elige seguir, soltarlo o volverlo acuerdo de Burbuja con `q`/`seccion`.
  acuerdo: {
    id: "semilla4_reparto_tareas",
    q: "¿Cómo nos repartimos las tareas de la casa?",
    seccion: "Nuestra casa",
    aviso: "Tu pareja quiere hacer un acuerdo sobre las tareas de la casa", // notificación a la pareja cuando se vuelve acuerdo
    habito: {
      texto: "Preguntarnos con qué nos ayudamos hoy",
      icon: "manos-juntas",
      color: "#f8cfe0",
      para: "juntos",
      dias: 14,
      aviso: "{nombre} agregó a su rutina un hábito de la Semilla no.4 🌱", // notificación a la pareja
    },
  },

  // Reto personal: se agrega a la rutina privada ("Nuestra rutina de hoy", solo en su teléfono)
  reto: { rutina: true, tipo: "actos_servicio", campoTexto: "accion" },

  // Check-in en la rutina cuando pasa la fecha (sin notificaciones)
  checkinRutina: { // mismos textos que las semillas 5 y 6
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Sí, lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
  },

  resultado: r => {
    const out = { ayudaFavorita: r.ayudaFavorita || [], reparto: r.reparto, completadaEn: new Date().toISOString() };
    if (out.ayudaFavorita.includes("otro") && textoListo(r.ayudaOtra)) out.ayudaOtra = r.ayudaOtra.trim();
    if (esJusto(r)) {
      out.funciona = r.funciona || [];
      if (out.funciona.includes("otra") && textoListo(r.funcionaOtra)) out.funcionaOtra = r.funcionaOtra.trim();
    } else {
      out.quePasa = r.quePasa || [];
      if (out.quePasa.includes("otra") && textoListo(r.quePasaOtra)) out.quePasaOtra = r.quePasaOtra.trim();
      out.acuerdoAgregado = !!r.acuerdoAgregado;
    }
    return out;
  },
};
