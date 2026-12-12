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

// ── Test (04) ── editable: frases, orden, escala y umbral
export const TEST_APEGO = {
  id: "apego6",
  frases: {
    // ANSIEDAD
    a1: "Si mi pareja tarda en contestarme, pienso que algo pasa.", // PROPUESTO: revisar (antes: "Si tarda en contestarme, empiezo a pensar que algo pasa.")
    a2: "Necesito escuchar seguido que me quiere para sentirme en calma.",
    a3: "Me preocupa que un día deje de quererme.",
    a4: "Cuando siento distante a mi pareja, no me calmo hasta que lo hablamos.", // PROPUESTO: revisar (antes: "Si siento distancia, insisto hasta que mi pareja me responda.")
    a5: "Me cuesta calmarme si siento que hay enojo conmigo.",
    // EVITACIÓN
    e1: "Cuando discutimos, prefiero alejarme y pensarlo a solas.",
    e2: "Me cuesta pedirle ayuda aunque la necesite.",
    e3: "Me incomoda cuando mi pareja quiere hablar de sentimientos.", // PROPUESTO: revisar (antes: "Me incomoda cuando quiere hablar de sentimientos.")
    e4: "Si algo me pesa, prefiero no contárselo a mi pareja.", // PROPUESTO: revisar (antes: "Cuando algo me duele, prefiero no contárselo a mi pareja.")
    e5: "Cuando nos sentimos muy cerca, a veces necesito tomar distancia.",
  },
  // Orden intercalado en que se muestran
  orden: ["a1", "e1", "a2", "e2", "a3", "e3", "a4", "e4", "a5", "e5"],
  dimensiones: {
    ansiedad: ["a1", "a2", "a3", "a4", "a5"],
    evitacion: ["e1", "e2", "e3", "e4", "e5"],
  },
  escala: [
    { valor: 1, label: "Nada como yo" },
    { valor: 2, label: "Poco" },
    { valor: 3, label: "Más o menos" },
    { valor: 4, label: "Bastante" },
    { valor: 5, label: "Muy como yo" },
  ],
  // "Alta" si el promedio es MAYOR que el umbral (el 3 es la respuesta neutra)
  umbral: 3,
  // Zona media: si las DOS dimensiones están a esta distancia o menos del umbral → "depende"
  margenMedio: 0.25,
  contador: "{n} de {total}",
  pausaAvance: 250, // ms para que se vea la selección
  pausaFinal: 600, // ms de transición antes del resultado
};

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

export const SEMILLA_APEGO = {
  id: "semilla6",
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
    etiqueta: "Semilla no.6",
    titulo: "El Apego: Cómo Nos Calmamos Juntos",
    subtitulo: "Bowlby · Main · EFT",
    texto: "El apego es el lazo emocional que nos hace buscar a alguien cuando tenemos miedo, estamos tristes o nos sentimos solos. No es solo cosa de la infancia. Toda la vida seguimos necesitando personas que nos hagan sentir seguros. La buena noticia es que nuestra forma de apegarnos no está escrita en piedra.",
    imagen: IMG.abrazo,
    boton: "Empezar",
  },

  pantallas: {
    // 02
    regularnos: {
      tipo: "texto",
      titulo: "El apego es una forma de regularnos",
      texto: "Cuando éramos bebés no sabíamos calmarnos solos: alguien nos cargaba, nos hablaba bonito y poco a poco nuestro cuerpo se tranquilizaba. A eso se le llama co-regulación. De adultos sigue pasando: un abrazo, una voz tranquila o tomarse de la mano le avisan a nuestro sistema nervioso que no estamos solos. Por eso, cuando nuestra pareja no responde, a veces sentimos algo mucho más grande que un simple enojo: el cuerpo lo vive como una alarma.",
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
      texto: "Durante mucho tiempo se pensó que cada persona tenía “un” estilo de apego para toda la vida. Hoy sabemos que podemos sentirnos muy seguros con una amiga, ansiosos con la pareja y distantes con papá o mamá. Cada relación tiene su propia historia y su propio nivel de confianza. Así que no eres “una persona ansiosa” o “una persona evitativa”: quizás en esta relación en particular te cuesta sentirte segura.",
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
      nota: "Esto no es una etiqueta: cambia con el tiempo y con cada relación.", // PROPUESTO: revisar
      imagen: IMG.abrazo,
      boton: "Continuar",
      siguiente: "seguro_se_construye",
    },

    // 06
    seguro_se_construye: {
      tipo: "texto",
      titulo: "El apego seguro también se construye",
      texto: "Las investigaciones muestran que muchas personas que tuvieron infancias difíciles llegan a tener un apego seguro de adultos. A esto se le llama “apego seguro ganado”. Lo que marca la diferencia no es haber tenido una infancia perfecta, sino poder mirar nuestra historia con claridad y compasión: reconocer lo que dolió, entender cómo nos marcó y decidir qué queremos hacer distinto.",
      imagen: IMG.corazon,
      boton: "Continuar",
      siguiente: "con_quien",
    },

    // 07 · PRIVADO. Escribir es opcional.
    con_quien: {
      tipo: "texto_libre",
      titulo: "¿Con quién te sientes más seguro o segura y por qué?",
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
      titulo: "Elige un gesto para esta semana",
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
      planTitulo: "Reto de la semana",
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
      texto: "A veces necesitas mucho a tu pareja y, cuando se acerca, algo en ti quiere tomar distancia. Es querer y temer la cercanía al mismo tiempo (apego temeroso). No es una falla: es otra forma de protegerse. Ponerle nombre ya ayuda.",
    },
    // PROPUESTO: revisar (título y texto). Zona media del test.
    depende: {
      titulo: "Depende del momento",
      texto: "Tus respuestas quedaron en un punto medio: a veces buscas y a veces te alejas, según el día o el tema. Es muy común. Esta semana fíjate qué haces cuando algo te inquieta.",
    },
  },

  // Tarjeta de cuidado (borde rosa): SIEMPRE visible en 05, en todos los resultados.
  // recurso.href: "tel:…" o "https://…" para que se pueda tocar.
  cuidado: {
    // PROPUESTO: revisar. Número de la Red Nacional de Refugios (México): VERIFICAR antes de publicar.
    texto: "Si alguna vez sientes miedo de tu pareja, eso ya no es un tema de apego: mereces estar a salvo. Puedes pedir ayuda confidencial en la Red Nacional de Refugios:",
    recurso: { label: "800 822 4460", href: "tel:8008224460" },
  },

  // Reto personal: rutina privada (actos que hace por su pareja cada día). No va a Burbuja.
  reto: { rutina: true, tipo: "apego", campoTexto: "accion", vence: venceReto },

  // Check-in en la rutina cuando vence el reto (sin notificaciones). Mismos textos que la Semilla no.5.
  checkinRutina: {
    titulo: "¿Pudiste hacer tu reto de esta semana?",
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
