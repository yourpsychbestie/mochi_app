// Versión anterior de la Semilla no.6 (hasta el 24 dic 2026). Ya no se abre: se queda para que las misiones que alguien
// ya tenía en su rutina y su check-in sigan funcionando. La nueva: semilla6.config.js.
//
// Semilla no.6: El Apego: Cómo Nos Calmamos Juntos (Bowlby · Main · EFT).
// Primera semilla después de la serie de los 5 Lenguajes del Amor. El motor (LessonFlow) es el mismo.
//
// Textos: copiados EXACTOS de los diseños (design/semilla6, imágenes 01–11) y del encargo.
// TODO_TEXTO = texto que falta escribir.
//
// Privacidad:
//   - PRIVADO (solo su cuenta): respuestasTest, ansiedad, evitacion, resultado, conQuienSeguro y el reto.
//   - COMPARTIDO con la pareja (mecánica del mochi): baile y meAyuda.
//   - INVESTIGACIÓN (anónima, solo con el aviso aceptado al instalar): ver src/logic/investigacion.js.
//     El texto libre (conQuienSeguro) nunca se dona.
//
// Flujo: 02 regularnos → 03 un solo apego → 04 test (10) → 05 resultado → 06 seguro se construye
//        → 07 con quién → 08 baile → 09 me ayuda → 10 elige → 11 sembrada
import { TODO_TEXTO, IMG, CUANDO } from "./textos";
import { venceReto } from "../logic/fechas";
import { calcularApego6 } from "../logic/apego";
import { textoListo } from "../logic/leccionFlow";
import { TEST_APEGO } from "./semilla6.config";

const GESTOS = [
  {
    id: "nombrar",
    label: "Ponle nombre a lo que sientes",
    detalle: "“Me dio miedo cuando no me contestaste” en vez de “Nunca me haces caso”.",
  },
  {
    id: "pedir_directo",
    label: "Pide lo que necesitas de forma directa",
    detalle: "“¿Me abrazas un ratito?” funciona mejor que esperar a que el otro lo adivine.",
  },
  {
    id: "lugar_seguro",
    label: "Sé un lugar seguro para el otro",
    detalle: "Responde cuando te busca, aunque sea con un “ahorita no puedo, pero en un rato hablamos”.",
  },
];

// Gesto con la etiqueta "Sugerido para ti" según el resultado (null = sin etiqueta). No se preselecciona.
const GESTO_SUGERIDO = {
  busca: "nombrar",
  se_aleja: "lugar_seguro",
  busca_y_se_aleja: "pedir_directo",
  seguro: "lugar_seguro",
  depende: null, // sin etiqueta
};

export const APEGO_ANTERIOR = {
  id: "semilla6",
  caminoId: "attachment_styles", // conserva la parada vieja del Camino ("Estilos de Apego")
  totalPasos: TEST_APEGO.orden.length, // la barra solo aparece en el test
  inicio: "regularnos",

  // Se comparte con la pareja (mecánica del mochi). El resultado del test NUNCA va aquí.
  compartir: ["baile", "meAyuda"],
  // Campos que se pueden cambiar desde el mochi mientras la pareja no haya contestado
  editablesHastaPareja: ["baile"],

  mochi: {
    esperando: "Tu mitad está lista. Se abre cuando {pareja} termine la semilla.",
    parejaLista: "{pareja} ya puso su mitad. Termina la semilla para abrirlas.",
    abierto: "",
    vacio: "",
    boton: "Volver a mis semillas", // PROPUESTO: revisar (antes: "Seguir el camino")
  },

  // Repetir el test desde la semilla terminada (solo test → resultado). Guarda el historial.
  repetir: {
    boton: "Volver a hacer el test", // PROPUESTO: revisar
    inicio: "test",
    fin: "resultado",
    // {mes} = mes del último resultado; {titulo} = título de ese resultado
    historial: "La vez pasada ({mes}): {titulo}",
  },

  portada: {
    etiqueta: "Semilla no.9",
    titulo: "Apego y calma",
    subtitulo: "Bowlby · Main · EFT",
    texto: "El apego es el lazo que nos hace buscar a alguien cuando tenemos miedo o tristeza. No es solo cosa de la infancia: toda la vida necesitamos personas que nos den seguridad. Y lo mejor: tu forma de apegarte no está escrita en piedra.",
    imagen: IMG.abrazo,
    boton: "Empezar",
  },

  pantallas: {
    // 02
    regularnos: {
      tipo: "texto",
      titulo: "El apego es una forma de regularnos",
      texto: "De bebés no sabíamos calmarnos: alguien nos cargaba, nos hablaba bonito y el cuerpo se tranquilizaba. A eso se le llama co-regulación, y de adultos sigue pasando: un abrazo o una voz tranquila le avisan al cuerpo que no está en peligro. Por eso, cuando tu pareja no responde, a veces sientes algo más grande que enojo: el cuerpo lo vive como una alarma.",
      imagen: IMG.abrazo,
      boton: "Continuar",
      siguiente: "un_solo_apego",
    },

    // 03
    un_solo_apego: {
      tipo: "texto",
      imagen: IMG.te,
      imagenArriba: true,
      titulo: "No tenemos un solo apego",
      texto: "Durante mucho tiempo se pensó que cada persona tenía “un” estilo de apego para toda la vida. Hoy sabemos que puedes sentir mucha seguridad con una amistad, ansiedad con tu pareja y distancia con papá o mamá. Cada relación tiene su propia historia y su propio nivel de confianza. Así que no eres “una persona ansiosa” o “una persona evitativa”: quizás en esta relación en particular te cuesta sentir seguridad.",
      nota: "Responde pensando en tu relación de hoy. No hay respuestas buenas ni malas.", // PROPUESTO: revisar
      boton: "Empezar test",
      siguiente: "test",
    },

    // 04 · 10 frases en la misma pantalla. PRIVADO.
    test: {
      tipo: "test",
      test: TEST_APEGO,
      imagen: IMG.corazon,
      campo: "respuestasTest",
      anterior: "un_solo_apego", // la flecha en la primera frase regresa aquí
      siguiente: "resultado",
    },

    // 05 · PRIVADO: no se comparte ni hay botón de compartir
    resultado: {
      tipo: "resultado",
      etiqueta: "Lo que hoy más se parece a ti", // PROPUESTO: revisar (antes: "Tu resultado")
      nota: "Tu resultado puede cambiar con el tiempo y con cada relación.", // PROPUESTO: revisar
      imagen: IMG.abrazo,
      boton: "Continuar",
      siguiente: "seguro_se_construye",
    },

    // 06
    seguro_se_construye: {
      tipo: "texto",
      titulo: "El apego seguro también se construye",
      texto: "Mucha gente que tuvo una infancia difícil llega a un apego seguro de adulta. Se llama “apego seguro ganado”. La clave es mirar tu historia sin regañarte: reconocer lo que dolió, entender cómo te marcó y elegir qué quieres hacer distinto. Nadie necesita una infancia perfecta para llegar ahí.",
      imagen: IMG.corazon,
      boton: "Continuar",
      siguiente: "con_quien",
    },

    // 07 · PRIVADO. Escribir es opcional.
    con_quien: {
      tipo: "texto_libre",
      titulo: "¿Con quién sientes más seguridad y por qué?",
      privado: "Esto solo lo verás tú",
      placeholder: "Escribe aquí…",
      campo: "conQuienSeguro",
      boton: "Continuar",
      siguiente: "baile",
    },

    // 08 · Compartido (mochi). Se puede cambiar mientras la pareja no haya contestado.
    baile: {
      tipo: "opcion_grande",
      imagen: IMG.corazon,
      titulo: "Cuando se sienten inseguros, ¿uno busca y el otro se aleja?",
      campo: "baile",
      opciones: [
        { id: "yo_busco_pareja_se_aleja", label: "Yo busco y mi pareja se aleja" },
        { id: "pareja_busca_yo_me_alejo", label: "Mi pareja busca y yo me alejo" },
        { id: "los_dos_buscamos", label: "Los dos buscamos" },
        { id: "los_dos_nos_alejamos", label: "Los dos nos alejamos" },
        { id: "depende", label: "Depende" },
      ],
      siguiente: "me_ayuda",
    },

    // 09 · Compartido (mochi), recíproco. Opciones: TODO revisarlas (la autora).
    me_ayuda: {
      tipo: "opciones",
      modo: "checkbox",
      max: 3,
      titulo: "Cuando me entra la inseguridad, me ayuda que…", // PROPUESTO: revisar (antes: "Cuando me siento inseguro/a, me ayuda que…")
      subtitulo: "Elige hasta 3",
      nota: "Tu pareja lo verá cuando los dos contesten.",
      campo: "meAyuda",
      opciones: [
        { id: "abrace", label: "Me abrace" },
        { id: "estamos_bien", label: "Me diga que estamos bien" },
        { id: "escuche", label: "Me escuche sin querer resolver" },
        { id: "pregunte", label: "Me pregunte qué necesito" },
        { id: "rato_solas", label: "Me dé un rato a solas" },
        { id: "volvemos_hablar", label: "Me diga cuándo volvemos a hablar" },
      ],
      boton: "Continuar",
      siguiente: "elige",
    },

    // 10
    elige: {
      tipo: "elegir_plan",
      titulo: "Elige tu misión: un gesto",
      campo: "accion",
      opciones: GESTOS,
      sugerido: r => GESTO_SUGERIDO[calcularApego6(TEST_APEGO, r.respuestasTest)?.resultado] || null,
      etiquetaSugerido: "Sugerido para ti",
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 11
    sembrada: {
      tipo: "sembrada",
      imagen: IMG.abrazo,
      titulo: "¡Semilla sembrada!",
      planTitulo: "Misión de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Título y texto de 05 según el resultado
  resultados: {
    busca: {
      titulo: "Tiendes a buscar",
      texto: "Hay quienes, cuando se sienten inseguros, buscan más: preguntan, reclaman, necesitan escuchar “aquí estoy” una y otra vez (apego ansioso). Ninguno lo hace por molestar. Son dos formas de protegerse que aprendimos en algún momento. Entender esto ayuda a dejar de tomarlo tan personal.",
    },
    se_aleja: {
      titulo: "Tiendes a alejarte", // PROPUESTO: revisar
      texto: "Hay quienes hacen lo contrario: se alejan, se callan, “prefieren no hablar de eso” (apego evitativo). Ninguno lo hace por molestar. Son dos formas de protegerse que aprendimos en algún momento. Entender esto ayuda a dejar de tomarlo tan personal.",
    },
    // PROPUESTO: revisar (título y texto)
    seguro: {
      titulo: "Tiendes a confiar",
      texto: "Cuando algo se mueve entre ustedes, sueles confiar en que pueden hablarlo y volver a estar bien (apego seguro). No quiere decir que nunca dudes: quiere decir que, cuando pasa, encuentras el camino de regreso.",
    },
    // PROPUESTO: revisar (título y texto)
    busca_y_se_aleja: {
      titulo: "Tiendes a buscar y a alejarte",
      texto: "A veces necesitas mucho a tu pareja y, cuando se acerca, algo en ti quiere tomar distancia. Es querer y temer la cercanía al mismo tiempo (apego temeroso). Es una forma de protegerte que aprendiste en algún momento. Ponerle nombre ya ayuda.",
    },
    // PROPUESTO: revisar (título y texto). Zona media del test.
    depende: {
      titulo: "Depende del momento",
      texto: "Tus respuestas quedaron en un punto medio: a veces buscas y a veces te alejas, según el día o el tema. Es muy común. Esta semana fíjate qué haces cuando algo te inquieta.",
    },
  },

  // Reto personal: rutina privada (actos que hace por su pareja cada día). No va a Burbuja.
  reto: { rutina: true, tipo: "apego", campoTexto: "accion", vence: venceReto },

  // Check-in en la rutina cuando vence el reto (sin notificaciones). Mismos textos que la Semilla no.5.
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Sí, lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.", // PROPUESTO: revisar
  },

  // Lo que se guarda al terminar. `extra.eleccion` = gesto y cuándo de la pantalla 10.
  resultado: (r, extra = {}) => {
    const calc = calcularApego6(TEST_APEGO, r.respuestasTest);
    const out = {
      respuestasTest: { ...(r.respuestasTest || {}) },
      ansiedad: calc?.ansiedad ?? null,
      evitacion: calc?.evitacion ?? null,
      resultado: calc?.resultado ?? null,
      completadaEn: new Date().toISOString(),
    };
    if (r.baile) out.baile = r.baile;
    if (Array.isArray(r.meAyuda)) out.meAyuda = r.meAyuda;
    if (textoListo(r.conQuienSeguro)) out.conQuienSeguro = r.conQuienSeguro.trim();
    if (extra.eleccion?.accion) out.gesto = extra.eleccion.accion;
    if (extra.eleccion?.cuando) out.cuando = extra.eleccion.cuando;
    return out;
  },
};
