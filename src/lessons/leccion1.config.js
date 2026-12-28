// Semilla no.1 de la serie "Los 5 Lenguajes del Amor": "La jacaranda de los deseos" (palabras de afirmación).
// Diseño aprobado por Johana el 23 dic 2026: docs/superpowers/specs/2026-12-23-semilla1-jacaranda-design.md
// PROPUESTO = texto escrito por Claude, pendiente de su revisión.
// La versión anterior está en leccion1Anterior.config.js (solo para retos que ya estaban en curso).

import { TODO_TEXTO, IMG } from "./textos";
import { PALABRAS_ANTERIOR } from "./leccion1Anterior.config";
import { listonesColgados, fraseCompleta, armarFrase, retomarAnterior } from "../logic/jacaranda";
import { primeraFalta } from "../logic/leccionFlow";

export { TODO_TEXTO };

export const SERIE_LENGUAJES = {
  id: "lenguajes_amor",
  titulo: "Los 5 lenguajes del amor",
  subtitulo: "¡Aprende a hablarlos todos!",
  imagen: IMG.corazon,
  boton: "Empezar",
};

const DIAS = 14;

const LISTONES = {
  tipo: "listones",
  pieza: "listones",
  titulo: "¿Qué te encanta de {pareja}?",
  subtitulo: "Elige una cualidad o varias. Solo tú las ves.", // Aprobado por Johana, 24 dic 2026
  bandeja: "Toca lo que te encanta y se cuelga en el árbol",
  lleno: "Tu jacaranda ya está llena", // PROPUESTO
  opciones: [
    { id: "risa", label: "Su risa" },
    { id: "escucha", label: "Me escucha" },
    { id: "cuida", label: "Me cuida" },
    { id: "paciencia", label: "Su paciencia" },
    { id: "piensa", label: "Cómo piensa" },
    { id: "esfuerzo", label: "Su esfuerzo" },
    { id: "cree", label: "Cree en mí" },
  ],
  otro: "+ Escribir otro",
  placeholder: "Su forma de…",
  agregar: "Colgar",
  boton: "Continuar",
  lista: r => listonesColgados(LISTONES, r).length > 0,
  siguiente: "juego",
};

const ARMA = {
  tipo: "arma_frase",
  pieza: "arma",
  titulo: "Arma tu frase",
  subtitulo: "Elige una opción en cada pregunta. Es lo que le vas a decir a tu pareja.", // Aprobado por Johana, 24 dic 2026
  piezas: [
    // PROPUESTO: "¿Cómo empiezas?", "¿Qué hace?" y las opciones que no están en el diseño
    { id: "inicio", color: "rosa", pregunta: "¿Cómo empiezas?", opciones: ["Me encanta", "Me hace bien", "Me siento feliz"], otro: "+ Escribir la mía", placeholder: "Me gusta mucho" },
    {
      id: "hace", color: "amarillo", empieza: "cuando", pregunta: "¿Qué hace?", otro: "+ Escribir la mía", placeholder: "cuando me…",
      // Cada listón colgado propone algo concreto de esa cualidad
      deListones: {
        risa: "cuando te ríes conmigo",
        escucha: "cuando me escuchas sin prisa",
        cuida: "cuando me preparas café",
        paciencia: "cuando me tienes paciencia",
        piensa: "cuando me cuentas lo que piensas",
        esfuerzo: "cuando veo cuánto te esfuerzas",
        cree: "cuando me dices que sí puedo",
      },
      opciones: ["cuando me preparas café", "cuando me escuchas sin prisa", "cuando te ríes conmigo"],
    },
    { id: "siento", color: "azul", empieza: "porque", pregunta: "¿Qué sientes tú?", opciones: ["porque siento que me cuidas", "porque me da calma", "porque me haces reír"], otro: "+ Escribir la mía", placeholder: "porque…" },
  ],
  agregar: "Listo",
  boton: "Colgar mi frase",
  lista: r => fraseCompleta(ARMA, r),
  pendiente: r => `Contesta: ${ARMA.piezas.find(x => !r.frase?.[x.id]?.trim())?.pregunta || ""}`, // APROBADO 25 dic 2026
  siguiente: "nudos",
};

const MOMENTO = {
  tipo: "momento",
  pieza: "momento",
  titulo: "¿Cuándo se lo dices?",
  subtitulo: "Elige un momento de tu día y cómo se lo vas a decir", // Aprobado por Johana, 24 dic 2026
  momentos: [
    { id: "despertar", label: "Al despertar" },
    { id: "despedirnos", label: "Al despedirnos" },
    { id: "dormir", label: "Antes de dormir" },
  ],
  canalTitulo: "¿Cómo?",
  canales: [
    { id: "persona", label: "En persona" },
    { id: "mensaje", label: "Mensaje" },
    { id: "nota", label: "Nota" },
  ],
  bandeja: "Así se verá en tu rutina",
  dias: `${DIAS} días`,
  nota: "Solo tú verás tu frase",
  boton: "Ponerlo en mi rutina",
  lista: r => !!r.momento && !!r.canal,
  pendiente: r => primeraFalta([r.momento, "Falta elegir cuándo"], [r.canal, "Falta elegir cómo"]), // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, da bambú y pone la misión en la rutina
  siguiente: "final",
};

const etiqueta = (lista, id) => lista.find(x => x.id === id)?.label || "";

export const LECCION_PALABRAS = {
  id: "palabras_afirmacion",
  serie: SERIE_LENGUAJES.id,
  mundo: "jacaranda",
  caminoTitulo: "Palabras lindas", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["listones", "juego", "nudos"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"
  retomar: retomarAnterior,

  portada: {
    etiqueta: "Semilla no.1",
    titulo: "La jacaranda de lo que me encanta", // APROBADO 27 dic 2026
    boton: "Empezar",
  },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "La jacaranda de lo que me encanta", // APROBADO 27 dic 2026
      subtitulo: "Aprende a decirle a {pareja} lo que te gusta de su forma de ser", // Aprobado por Johana, 24 dic 2026
      ayuda: "Escuchar algo bonito y sincero ayuda a sentirse cerca.",
      bandeja: "Hoy vas a…",
      pasos: ["Elegir lo que te encanta de {pareja}", "Armar una frase bonita", "Decidir cuándo decírsela"], // APROBADO 27 dic 2026
      duracion: "Unos 5 minutos. Tus respuestas solo las ves tú.",
      boton: "Empezar",
      siguiente: "listones",
    },
    listones: LISTONES,

    // No hay respuesta mala: compara frases y muestra qué hace que una llegue más
    juego: {
      tipo: "escenas",
      pieza: "juego",
      campo: "juego",
      titulo: "¿Cuál se siente más?",
      subtitulo: "Toca la frase que más te gustaría escuchar",
      escenas: [
        { id: "especifico", correcta: "b", opciones: [{ id: "a", label: "Qué lindo detalle" }, { id: "b", label: "Me encantó que me esperaras para cenar" }],
          clave: "Cuenta justo lo que viste", porque: "Lo específico se siente más de verdad" },
        // PROPUESTO: rondas 2 y 3
        { id: "sentir", correcta: "a", opciones: [{ id: "a", label: "Tu mensaje me calmó el día" }, { id: "b", label: "Eres lo máximo" }],
          clave: "Di qué te hizo sentir", porque: "Así sabe que lo que hace te importa" },
        { id: "sin_pero", correcta: "b", opciones: [{ id: "a", label: "Por fin lavaste los trastes" }, { id: "b", label: "Lavaste los trastes y pude descansar" }],
          clave: "Quita el reclamo escondido", porque: "Un “por fin” le gana a lo bonito" },
      ],
      boton: "Siguiente",
      siguiente: "arma",
    },
    arma: ARMA,

    nudos: {
      tipo: "nudos",
      pieza: "nudos",
      titulo: "¿Qué te cuesta de decir cosas bonitas?", // Aprobado por Johana, 24 dic 2026
      subtitulo: "Toca lo que te pasa y te damos una idea",
      // PROPUESTO: los consejos, menos el de "Me da pena"
      opciones: [
        { id: "pena", label: "Me da pena", tip: "Empieza por mensaje. También cuenta.", canal: "mensaje" },
        { id: "sabe", label: "Ya lo sabe", tip: "Quizá sí. Escucharlo de ti se siente distinto." },
        { id: "momento", label: "No encuentro el momento", tip: "Ahorita eliges uno fijo, en el siguiente paso." },
        { id: "casa", label: "En mi casa no se decía", tip: "Se aprende con práctica. Una frase corta basta." },
        { id: "otra", label: "Otra cosa", tip: "Empieza con algo chiquito. No tiene que salir perfecto." },
      ],
      panda: "Con una idea ya puedes empezar",
      boton: "Continuar",
      saltar: "Nada, me sale fácil", // PROPUESTO
      saltarSoloAntes: true,
      campo: "nudos",
      valorSaltar: [],
      lista: r => (r.nudos || []).length > 0,
      siguiente: "momento",
    },
    momento: MOMENTO,

    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla empieza desde la portada
      titulo: "¡Tu jacaranda floreció!",
      // Muestra aprobada por Johana, 25 dic 2026: prototipos/semillas/muestra-mandaselo.png
      subtitulo: r => (r.mandada ? `Tu rutina empieza mañana ${etiqueta(MOMENTO.momentos, r.momento).toLowerCase()}` /* PROPUESTO */ : "Tu frase ya está lista. ¿Se la mandas a {pareja}?"),
      para: "Para {pareja}",
      // Mandarla es opcional y no da bambú; Mochi solo abre WhatsApp con la frase escrita
      mandar: {
        texto: r => armarFrase(ARMA, r),
        boton: "Mandar por WhatsApp",
        despues: "Mejor se la digo después",
        otraVez: "Abrir WhatsApp otra vez", // PROPUESTO
      },
      boton: "Ir a mi rutina",
      irA: "rutina",
      siguiente: null,
    },
  },

  // Registro privado de la semilla (progress/{uid}); nada de esto llega a la pareja
  resultado: r => ({
    listones: listonesColgados(LISTONES, r).map(x => x.label),
    frase: armarFrase(ARMA, r),
    nudos: r.nudos || [],
    momento: r.momento,
    canal: r.canal,
    completadaEn: new Date().toISOString(),
  }),
  alFrasquito: res => [res.frase, ...res.listones],

  // Misión de 14 días en la rutina "Nosotros", solo en el teléfono de quien la hizo
  reto: {
    rutina: true,
    diario: true,
    sinEjercicio: true,
    tipo: "decir_bonito",
    texto: "Decirle algo bonito",
    dias: DIAS,
    desdeManana: true,
    datos: res => ({ momento: res.momento, canal: res.canal, ideas: [res.frase, ...res.listones], ideasDesde: new Date().toISOString() }),
    detalles: r => [etiqueta(MOMENTO.momentos, r.momento), etiqueta(MOMENTO.canales, r.canal)],
    idea: "Idea de hoy", // PROPUESTO
    avisaPareja: true, // sin la frase y máximo una vez cada 7 días
  },
  // Al terminar los 14 días (PROPUESTO)
  checkinRutina: { titulo: "¡14 días diciendo cosas bonitas!", pregunta: "¿Le sigues?", seguir: "Sí, 14 días más", boton: "Ya me sale solo" },

  // "Mi frasquito" y los avisos a la pareja no cambian
  frasquito: PALABRAS_ANTERIOR.frasquito,
  checkin: PALABRAS_ANTERIOR.checkin,
};
