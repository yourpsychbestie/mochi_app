// Semilla no.6 "Apego y calma": el puente (Bowlby · Main · EFT).
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla6-todas.png
// La gente llega en ceros: cada pantalla dice de qué va y qué hay que hacer (pedido de Johana, 24 dic 2026).
// Los textos que no estaban en el diseño los aprobó Johana el 24 dic 2026 ("Me gustan así").
// La versión anterior está en semilla6Anterior.config.js (solo para misiones que ya estaban en curso).
//
// Privacidad:
//   - PRIVADO (solo su cuenta): las 10 respuestas, el resultado y el gesto. La alarma y el juego ni siquiera se guardan al terminar.
//   - COMPARTIDO cuando terminan los dos: solo las tablas del puente (meAyuda).
//
// Recorrido: portada → la alarma → cruza el río (test de 10) → tu forma de cruzar → ¿qué necesita? → ¿qué te da calma?
//            → elige tu gesto (rutina "Yo", 14 días) → puente completo
import { calcularApego6 } from "../logic/apego";
import { respuestasRio, gestoPuente, textoGesto, retomarAnterior } from "../logic/puente";
import { primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;

// ── Test (04) ── editable: frases, orden, escala y umbral
export const TEST_APEGO = {
  id: "apego6",
  frases: {
    // ANSIEDAD
    a1: "Si mi pareja tarda en contestarme, pienso que algo pasa.", // revisar (antes: "Si tarda en contestarme, empiezo a pensar que algo pasa.")
    a2: "Necesito escuchar seguido que me quiere para sentirme en calma.",
    a3: "Me preocupa que un día deje de quererme.",
    a4: "Cuando siento distante a mi pareja, no me calmo hasta que lo hablamos.", // revisar (antes: "Si siento distancia, insisto hasta que mi pareja me responda.")
    a5: "Me cuesta calmarme si siento que hay enojo conmigo.",
    // EVITACIÓN
    e1: "Cuando discutimos, prefiero alejarme y pensarlo a solas.",
    e2: "Me cuesta pedirle ayuda aunque la necesite.",
    e3: "Me incomoda cuando mi pareja quiere hablar de sentimientos.", // revisar (antes: "Me incomoda cuando quiere hablar de sentimientos.")
    e4: "Si algo me pesa, prefiero no contárselo a mi pareja.", // revisar (antes: "Cuando algo me duele, prefiero no contárselo a mi pareja.")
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


const ALARMA = {
  tipo: "alarma",
  pieza: "alarma",
  titulo: "La alarma",
  subtitulo: "Imagina esto: le escribiste a {pareja} hace horas y no te ha contestado.",
  mensajes: [{ texto: "¿Ya saliste?", hora: "2:10 p. m." }, { texto: "¿Todo bien?", hora: "5:40 p. m." }],
  sinRespuesta: "Sin respuesta",
  bandeja: "¿Qué te pasa a ti?",
  instruccion: "Toca todo lo que sientas. No hay respuestas malas.",
  campo: "alarma",
  modo: "checkbox",
  opciones: [
    { id: "preocupo", label: "Me preocupo" },
    { id: "enojo", label: "Me enojo" },
    { id: "escribo", label: "Escribo otra vez" },
    { id: "reviso", label: "Reviso el celular" },
    { id: "alejo", label: "Me alejo" },
    { id: "sigo", label: "Sigo con lo mío" },
  ],
  explica: "Es tu alarma: el cuerpo quiere sentir cerca a {pareja}. Le pasa a mucha gente.",
  explicaSigo: "Tu alarma casi no sonó. También se vale: a cada quien le suena distinto.", // si solo toca "Sigo con lo mío"
  boton: "Continuar",
  lista: r => (r.alarma || []).length > 0,
  siguiente: "rio",
};

// Las 10 frases del test, una por piedra. Tocar una respuesta avanza sola; la flecha regresa a la piedra anterior.
const RIO = {
  tipo: "escenas",
  pieza: "rio",
  campo: "rio",
  titulo: "Cruza el río",
  subtitulo: "Lee cada frase y di qué tanto se parece a ti. Cada respuesta te hace avanzar una piedra.",
  escenas: TEST_APEGO.orden.map(id => ({ id, label: TEST_APEGO.frases[id] })),
  escala: TEST_APEGO.escala,
  cuenta: "Frase {n} de {total}",
  privado: "Solo tú ves tus respuestas",
  sinBoton: true,
  boton: "Continuar",
  siguiente: "resultado",
};

const JUEGO = {
  tipo: "escenas",
  pieza: "juego",
  campo: "juego",
  titulo: "¿Qué necesita?",
  subtitulo: "A veces decimos una cosa y necesitamos otra. Adivina qué hay detrás de lo que dice {pareja}.",
  bandeja: "¿Qué crees que quiere decir?",
  instruccion: "Toca una respuesta.",
  cuenta: "Ronda {n} de {total}",
  acierto: "¡Eso puede ser!",
  otra: "También podría ser:", // con cualquier otra respuesta; ninguna está mal
  escenas: [
    {
      id: "haz", dice: "Haz lo que quieras", correcta: "importo",
      opciones: [{ id: "igual", label: "“Me da igual”" }, { id: "pelear", label: "“Quiero pelear”" }, { id: "importo", label: "“Quiero saber que te importo”" }],
      porque: "Detrás de un enojo a veces hay ganas de cercanía. Para saberlo, pregunta: “¿Qué necesitas?”",
    },
    {
      id: "ahorita", dice: "Ahorita no quiero hablar", correcta: "calmarme",
      opciones: [{ id: "calmarme", label: "“Necesito un rato para calmarme”" }, { id: "no_importas", label: "“No me importas”" }, { id: "castigo", label: "“Es tu castigo”" }],
      porque: "Alejarse un rato a veces ayuda a calmarse. Para no quedarte con la duda, pregunta: “¿A qué hora lo hablamos?”",
    },
    {
      id: "contestas", dice: "Nunca me contestas", correcta: "asuste",
      opciones: [{ id: "culpa", label: "“Todo es tu culpa”" }, { id: "asuste", label: "“Me asusté y quería saber de ti”" }, { id: "pelear", label: "“Quiero pelear”" }],
      porque: "Detrás de un reclamo a veces hay miedo. Para saberlo, pregunta: “¿Te preocupaste?”",
    },
  ],
  boton: r => ((r.juego?.idx || 0) < 2 ? "Siguiente ronda" : "Continuar"),
  siguiente: "calma",
};

// Compartido. Los ids son los de la versión anterior: quien ya la terminó conserva sus tablas.
const CALMA = {
  tipo: "calma",
  pieza: "calma",
  titulo: "¿Qué te da calma?",
  subtitulo: "Cuando sientes a {pareja} lejos, hay cosas que te calman. Con ellas vas a armar un puente entre ustedes.",
  falta: "+ Falta una tabla",
  bandeja: "Me da calma…",
  instruccion: "Toca hasta 3. Cada una se vuelve una tabla.",
  lleno: "¡Ya son 3! Toca una para cambiarla.",
  campo: "meAyuda",
  modo: "checkbox",
  max: 3,
  opciones: [
    { id: "abrace", label: "Un abrazo" },
    { id: "estamos_bien", label: "Oír “estamos bien”" },
    { id: "escuche", label: "Que me escuche" },
    { id: "pregunte", label: "Oír “¿qué necesitas?”" },
    { id: "rato_solas", label: "Un rato a solas" },
    { id: "volvemos_hablar", label: "Saber cuándo hablamos" },
  ],
  nota: "{pareja} verá tu puente cuando terminen los dos",
  boton: "Continuar",
  lista: r => (r.meAyuda || []).length > 0,
  siguiente: "gesto",
};

const GESTO = {
  tipo: "gesto",
  pieza: "gesto",
  titulo: "Elige tu hábito", // APROBADO 27 dic 2026
  subtitulo: `Un hábito es algo pequeño que repites. Lo vas a practicar durante ${DIAS} días.`,
  gestosTitulo: "1. ¿Qué vas a hacer?",
  // Ids de la versión anterior. `rutina`: cómo sigue después del momento ("Al llegar a casa, …")
  gestos: [
    { id: "nombrar", label: "Decir lo que siento", ejemplo: "“Me dio miedo no saber de ti”", rutina: "le digo cómo me siento", icon: "burbuja-corazon", color: "#f8cfe0" },
    { id: "pedir_directo", label: "Pedir lo que necesito", ejemplo: "“¿Me abrazas un ratito?”", rutina: "le pido lo que necesito", icon: "abrazo", color: "#fbe6a6" },
    // con este gesto los momentos son partes del día, porque depende de cuándo te busque
    { id: "lugar_seguro", label: "Responder cuando me busca", ejemplo: "“Ahorita no puedo, en un rato te marco”", rutina: "le respondo cuando me busca", icon: "manos-juntas", color: "#cfe3f5",
      momentos: { despertar: { label: "En la mañana", detalle: "En la mañana" }, llegar: { label: "En la tarde", detalle: "En la tarde" }, noche: { label: "En la noche", detalle: "En la noche" } } },
  ],
  // Etiqueta según el resultado; no se preselecciona. "depende" no lleva etiqueta.
  sugerido: { busca: "nombrar", se_aleja: "lugar_seguro", busca_y_se_aleja: "pedir_directo", seguro: "lugar_seguro" },
  etiquetaSugerido: "Sugerido para ti",
  momentosTitulo: "2. ¿En qué momento?",
  momentos: [
    { id: "despertar", label: "Al despertar" },
    { id: "llegar", label: "Al llegar a casa" },
    { id: "noche", label: "Al acostarme" },
  ],
  vistaTitulo: "Así se verá en tu rutina",
  vacio: "Elige qué y cuándo",
  privado: `Solo tú lo ves · ${DIAS} días`,
  boton: "Agregar a mi rutina",
  lista: r => { const x = gestoPuente(GESTO, r); return !!x.gesto && !!x.momento; },
  pendiente: r => { const x = gestoPuente(GESTO, r); return primeraFalta([x.gesto, "Falta elegir el hábito"], [x.momento, "Falta elegir cuándo"]); }, // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, comparte las tablas, da bambú y pone el gesto en la rutina
  siguiente: "final",
};

export const SEMILLA_APEGO = {
  id: "semilla6",
  caminoId: "attachment_styles", // conserva la parada vieja del Camino ("Estilos de Apego")
  caminoTitulo: "Buscar calma", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  mundo: "puente",
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["alarma", "juego", "gesto"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"
  retomar: retomarAnterior,

  // Se comparte con la pareja. Las respuestas del test, el resultado y el gesto NUNCA van aquí.
  compartir: ["meAyuda"],

  // Al abrirla ya terminada: los dos puentes.
  mochi: {
    tituloEspera: "Tu puente está listo",
    esperando: "Se abre para los dos cuando {pareja} termine",
    falta: "Falta el puente de {pareja}",
    titulo: "Sus dos puentes",
    abierto: "Esto le da calma a cada quien. Úsenlo cuando algo les preocupe.",
    suya: "A {pareja} le da calma",
    tuya: "A ti te da calma",
    nota: "Aunque ya lo sepan, pregunten: “¿Qué necesitas?”",
    boton: "Volver al camino",
  },

  portada: { etiqueta: "Semilla no.9", titulo: "¿Qué te da calma?", boton: "Empezar" }, // APROBADO 27 dic 2026

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "¿Qué te da calma?", // APROBADO 27 dic 2026
      subtitulo: "Hoy vas a armar un puente para llegar a {pareja} cuando algo te preocupe.",
      vacio: "Todavía no hay puente",
      bandeja: "¿De qué se trata?", // APROBADO 27 dic 2026
      explica: "Cuando algo te asusta o te duele, buscas a alguien que te dé calma. Cada quien lo hace a su manera.", // APROBADO 27 dic 2026
      pasos: ["Contesta 10 preguntas sobre cómo buscas calma", "Arma un puente con lo que te ayuda", "Elige un hábito para tu rutina"], // APROBADO 27 dic 2026
      duracion: "Unos 6 minutos. Tu pareja solo verá lo que te da calma, cuando los dos terminen.", // APROBADO 25 dic 2026
      boton: "Empezar",
      siguiente: "alarma",
    },
    alarma: ALARMA,
    rio: RIO,

    // PRIVADO: no se comparte ni hay botón de compartir. Los textos están en `resultados`.
    resultado: {
      tipo: "resultado_puente",
      pieza: "resultado",
      titulo: "¡Cruzaste el río!",
      subtitulo: "Así cruzas tú cuando sientes lejos a {pareja}. Hoy es así y puede cambiar con el tiempo.",
      etiqueta: "Lo que hoy más se parece a ti",
      partes: { pasa: "Qué te pasa", porque: "Por qué", ayuda: "Qué te puede ayudar" },
      privado: "Solo tú ves este resultado",
      boton: "Continuar",
      siguiente: "juego",
    },
    juego: JUEGO,
    calma: CALMA,
    gesto: GESTO,

    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla se ven los dos puentes
      titulo: "¡Tu puente está listo!",
      // {cosas}: "Estas 3 cosas te ayudan" o "Esto te ayuda", según cuántas tablas eligió
      subtitulo: "{cosas} a volver a la calma cuando sientes lejos a {pareja}.",
      bandeja: "Tu hábito ya está en tu rutina",
      nota: "Cuando lo hagas, márcalo en Raíces, en la parte “Yo”. Si un día se te pasa, no pierdes nada.",
      comparte: "Cuando terminen los dos, {pareja} verá tu puente. Tus respuestas y tu hábito se quedan contigo.",
      yaTermino: "{pareja} ya terminó. Abran sus puentes desde el camino. Tus respuestas y tu hábito se quedan contigo.",
      boton: "Ver mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  // Es autoconocimiento, no un diagnóstico: nunca se muestran números.
  resultados: {
    busca: {
      titulo: "Tiendes a buscar cercanía", // APROBADO 27 dic 2026
      pasa: "Buscas más: preguntas, escribes y quieres oír “aquí estoy”.",
      porque: "No es por molestar. Es la forma en que aprendiste a protegerte.",
      ayuda: "Decir lo que sientes sin reclamo: “Me dio miedo no saber de ti”.",
    },
    se_aleja: {
      titulo: "Tiendes a alejarte",
      pasa: "Te guardas lo que sientes y prefieres pensarlo a solas.",
      porque: "No es falta de cariño. Es la forma en que aprendiste a protegerte.",
      ayuda: "Avisar antes de tomar tu espacio: “Necesito un rato, en la noche lo hablamos”.",
    },
    busca_y_se_aleja: {
      titulo: "Tiendes a buscar cercanía y a alejarte", // APROBADO 27 dic 2026
      pasa: "Quieres mucha cercanía y, cuando llega, algo en ti pide distancia.",
      porque: "Se puede querer y temer la cercanía a la vez. Así aprendiste a protegerte.",
      ayuda: "Pedir algo pequeño y claro: “¿Me abrazas un ratito?”.",
    },
    seguro: {
      titulo: "Tiendes a confiar",
      pasa: "Cuando algo les preocupa, sueles confiar en que pueden hablarlo.",
      porque: "Sabes que pueden volver a estar bien, aunque a veces también dudes.",
      ayuda: "Responder cuando {pareja} te busca: “Ahorita no puedo, en un rato te marco”.",
    },
    depende: {
      titulo: "Depende del momento",
      pasa: "A veces buscas y a veces te alejas, según el día o el tema.",
      porque: "Es muy común: no todos los días necesitas lo mismo.",
      ayuda: "Fijarte en qué necesitas y decirlo: “Hoy quiero un ratito contigo”.",
    },
  },

  resultado: r => {
    const respuestasTest = respuestasRio(r);
    const calc = calcularApego6(TEST_APEGO, respuestasTest);
    const { gesto, momento } = gestoPuente(GESTO, r);
    return {
      respuestasTest,
      ansiedad: calc?.ansiedad ?? null,
      evitacion: calc?.evitacion ?? null,
      resultado: calc?.resultado ?? null,
      meAyuda: r.meAyuda || [],
      gesto: gesto?.id || null,
      cuando: momento?.id || null,
      completadaEn: new Date().toISOString(),
    };
  },

  // Al terminar, el gesto va a la rutina privada "Yo" por 14 días. No se le avisa a la pareja y no va a acuerdos.
  habitoYo: res => {
    const { gesto, momento } = gestoPuente(GESTO, { gesto: res.gesto, momentoGesto: res.cuando });
    return gesto && momento ? { texto: textoGesto(gesto, momento), icon: gesto.icon, color: gesto.color, para: "yo", dias: DIAS, sinAcuerdo: true } : null;
  },
};
