// Versión anterior de la Semilla no.7 (hasta el 24 dic 2026). Ya no se abre: se queda para que las misiones que alguien
// ya tenía en su rutina y su check-in sigan funcionando. La nueva: semilla7.config.js.
//
// Semilla no.7: Las "Ofertas" de Conexión (John Gottman).
// Objetivo: reconocer las ofertas pequeñas de conexión y practicar girar hacia ellas.
//
// Textos: copiados EXACTOS del encargo (Semilla7_para_Claude_Code.md) o de semillas anteriores ("Continuar", candado, check-in).
// TODO_TEXTO = texto que falta escribir.
//
// Privacidad:
//   - PRIVADO (solo su cuenta): clasificar, meVoltea, cuandoNoPuedo, el reto y `escuchado` mientras no lo comparta.
//   - COMPARTIBLE (mochi, se abre cuando los dos terminan): comoHagoOfertas, otraOferta y `escuchado` si encendió el interruptor.
import { TODO_TEXTO } from "./textos";
import { venceReto } from "../logic/fechas";
import { textoListo } from "../logic/leccionFlow";

// Ilustraciones de la autora: van en public/lessons/semilla7/ con estos nombres.
// Mientras falte el archivo, la pantalla deja el espacio con su nombre.
const img = (nombre, w = 300, h = 200) => ({ src: `/lessons/semilla7/${nombre}.png`, w, h });

const PRIVADO = "Esto solo lo verás tú";
const COMPARTIDO = "Tu pareja lo verá cuando los dos contesten.";
const TITULO = 'Las "Ofertas" de Conexión';

const CUANDO_7 = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

export const OFERTAS_ANTERIOR = {
  id: "semilla7",
  caminoId: "bids_connection", // conserva la parada vieja del Camino ("Las ofertas de conexión")
  totalPasos: 5,
  puntos: true, // progreso con puntos, uno por paso (la lectura y la misión no cuentan)
  bambu: 20,
  premiarSiYaLeida: true, // también da el bambú si ya había leído la lección vieja
  atras: true,
  sinPortada: true, // empieza directo en las tarjetas de la lección
  inicio: "lectura",

  compartir: r => ["comoHagoOfertas", "otraOferta", ...(r?.escuchado?.compartido ? ["escuchado"] : [])],
  soloLocal: ["tablero"], // el juego a medias no se guarda, solo si lo terminó

  portada: { etiqueta: "Semilla no.6", titulo: TITULO },

  pantallas: {
    // 01 · Lectura
    lectura: {
      tipo: "lectura",
      botonSiguiente: "Siguiente",
      boton: "Empezar",
      tarjetas: [
        {
          etiqueta: "Semilla no.6",
          titulo: TITULO,
          autor: "John Gottman",
          imagen: img("01_lectura_portada"),
          texto: "Gottman observó a muchas parejas y encontró algo sorprendente: lo que más distingue a las felices son los momentos pequeños de todos los días. Cómo responden cuando el otro busca su atención dice mucho del futuro de la relación.",
        },
        {
          titulo: "🌱 ¿Qué es una oferta?",
          imagen: img("01_lectura_oferta"),
          texto: 'Es cualquier intento de conectar con el otro: "Mira este meme", "Hoy fue un día difícil", "¿Ya viste qué bonito está el cielo?", "Tengo hambre". Muchas veces son tan pequeñas que casi no las notamos, pero detrás de cada una hay una pregunta escondida: "¿Estás ahí para mí?".',
        },
        {
          titulo: "✅ Girar hacia",
          imagen: img("01_lectura_hacia"),
          texto: 'Es responder a la oferta: voltear, preguntar, escuchar, reírse juntos. No hace falta un gran gesto. Un "¿en serio? cuéntame" o una sonrisa son suficientes. En los estudios de Gottman, las parejas que seguían juntas seis años después giraban hacia las ofertas del otro el 86% de las veces. Las que se divorciaron lo hacían apenas el 33%.',
        },
        {
          titulo: "❌ Girar en contra",
          imagen: img("01_lectura_encontra"),
          texto: 'Es responder con crítica, enojo o burla: "Ay, siempre me interrumpes", "¿Otra vez con eso?". Una vez puede parecer poca cosa, pero con el tiempo la otra persona aprende que buscarte duele, y deja de intentarlo.',
        },
        {
          titulo: "😶 Girar lejos",
          imagen: img("01_lectura_lejos"),
          texto: "Es ignorar la oferta, no responder o seguir en el celular como si nada. Muchas veces ni siquiera nos damos cuenta de que lo hacemos. Por eso es tan dañino: poco a poco el otro se siente invisible y la distancia crece sin que haya una pelea de por medio.",
        },
        {
          titulo: "💛 Cómo empezar a girar hacia",
          imagen: img("01_lectura_empezar"),
          texto: 'Pon atención a las pequeñas invitaciones de tu pareja durante el día. Cuando te hable, deja el teléfono un momento y mírale a los ojos. Si en ese momento no puedes, díselo con cariño: "Ahorita estoy terminando algo, pero en cinco minutos me cuentas". Cada respuesta cuenta, como pequeños ahorros en una alcancía emocional.',
        },
      ],
      siguiente: "clasificar",
    },

    // 02 · Paso 1 · PRIVADO
    clasificar: {
      tipo: "clasificar",
      paso: 1,
      titulo: "¿Cómo respondió?",
      imagen: img("02_clasificar"),
      campo: "clasificar",
      globo: "Hoy fue un día difícil",
      cajas: [
        { id: "hacia", label: "Girar hacia" },
        { id: "contra", label: "Girar en contra" },
        { id: "lejos", label: "Girar lejos" },
      ],
      // equivocada: lo que se explica si la suelta en otra caja
      tarjetas: [
        { id: "cuentame", texto: '"¿Qué pasó? Cuéntame"', caja: "hacia", retro: "¡Eso! Con poquito basta.", equivocada: TODO_TEXTO },
        { id: "te_quejas", texto: '"Ay, siempre te quejas"', caja: "contra", retro: "Duele, y con el tiempo enseña que buscarte duele.", equivocada: TODO_TEXTO },
        { id: "celular", texto: "Sigue en el celular sin voltear", caja: "lejos", retro: "Es la más silenciosa, y por eso la más difícil de notar.", equivocada: TODO_TEXTO },
      ],
      boton: "Continuar",
      siguiente: "ofertas",
    },

    // 03 · Paso 2 · COMPARTIBLE (mochi)
    ofertas: {
      tipo: "elegir_varias",
      paso: 2,
      modo: "checkbox",
      max: 3,
      contador: "{n} de {max}",
      titulo: "¿Cómo haces ofertas tú?",
      imagen: img("03_ofertas"),
      campo: "comoHagoOfertas",
      campoOtro: "otraOferta",
      otroRequiereTexto: true,
      maxOtro: 60,
      opciones: [
        { id: "memes", label: "Mando memes o reels" },
        { id: "cuento_dia", label: "Cuento mi día" },
        { id: "bromas", label: "Hago bromas" },
        { id: "abrazo", label: "Abrazo o toco" },
        { id: "pregunto", label: "Pregunto cosas" },
        { id: "suspiro", label: "Suspiro o me quejo" },
        { id: "pido_ayuda", label: "Pido ayuda" },
        { id: "otra", label: "Otra", abreCampo: true },
      ],
      nota: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "voltea",
    },

    // 04 · Paso 3 · PRIVADO
    voltea: {
      tipo: "escala",
      paso: 3,
      titulo: "¿Qué tan seguido sientes que tu pareja voltea cuando la buscas?",
      imagen: img("04_escala"),
      campo: "meVoltea",
      niveles: ["😞", "🙁", "😐", "🙂", "😊"],
      extremos: ["Casi nunca", "Casi siempre"],
      privado: PRIVADO,
      retro: { texto: "Lo que sientes cuenta. En los estudios de los Gottman, las parejas que seguían juntas giraban hacia el otro 86% de las veces, no el 100%." },
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "no_puedo",
    },

    // 05 · Paso 4 · PRIVADO
    no_puedo: {
      tipo: "elegir_una",
      paso: 4,
      titulo: "Cuando no puedes atender en ese momento, ¿qué sueles hacer?",
      imagen: img("05_noPuedo"),
      campo: "cuandoNoPuedo",
      opciones: [
        { id: "no_me_doy_cuenta", label: "No me doy cuenta de que me habló" },
        { id: "aja", label: 'Contesto con un "ajá" sin voltear' },
        { id: "cinco_minutos", label: 'Le digo "en cinco minutos me cuentas"' },
        { id: "dejo_todo", label: "Dejo lo que estoy haciendo" },
      ],
      privado: PRIVADO,
      retro: {
        texto: "Avisar con cariño también cuenta como girar hacia.",
        cita: '"Ahorita estoy terminando algo, pero en cinco minutos me cuentas".',
      },
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "escuchado",
    },

    // 06 · Paso 5 · PRIVADO salvo que encienda el interruptor
    escuchado: {
      tipo: "escribir",
      paso: 5,
      titulo: "¿Cuándo fue la última vez que sentiste que te escuchó en un momento pequeño?",
      imagen: img("06_escuchado"),
      campo: "escuchado",
      pistas: [
        { label: "cuando le enseñé…", inserta: "cuando le enseñé " },
        { label: "cuando le conté…", inserta: "cuando le conté " },
      ],
      placeholder: "Escribe aquí…",
      compartir: "Compartir con mi pareja",
      privado: PRIVADO,
      notaCompartido: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "mision",
    },

    // 07 · Misión
    mision: {
      tipo: "elegir_plan",
      titulo: "Elige tu misión",
      imagen: img("07_mision"),
      campo: "accion",
      opciones: [
        { id: "tres_ofertas", label: "Girar hacia 3 ofertas hoy", detalle: "Voltear, preguntar, reírte. Cuenta cada una." },
        { id: "boca_abajo", label: "Celular boca abajo cuando me hable", detalle: "Aunque sea un minuto, mírale a los ojos." },
        { id: "oferta_clara", label: "Hacer una oferta clara", detalle: "¿Me cuentas qué fue lo mejor de tu día?" },
      ],
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO_7 }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 08
    sembrada: {
      tipo: "sembrada",
      mochiBrote: true, // el mochi amarillo con brote del Camino, en lugar de 08_sembrada.png
      sinAtras: true, // la misión ya está en la rutina: regresar la duplicaría
      titulo: "¡Semilla sembrada!",
      premio: "+20 bambú",
      texto: "Tu misión ya está en tu rutina de Raíces 🌱",
      planTitulo: "Misión de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  // Textos del mochi (se ve en la semilla completada)
  mochi: { esperando: "Esperando a {pareja}", boton: "Volver a mis semillas" },

  // Al volver a abrirla
  completada: {
    bloques: [
      { pantalla: "ofertas", titulo: "Así te busca {pareja}" },
      { pantalla: "escuchado", titulo: "Esto me hizo sentir que me escuchas" },
    ],
    platicar: {
      titulo: "Para platicar",
      preguntas: [
        "¿Cómo suele cada uno hacer ofertas de conexión?",
        "¿Están girando hacia las ofertas del otro?",
        "¿Cuándo fue la última vez que se sintieron realmente escuchados en un momento pequeño?",
      ],
    },
    propias: ["ofertas", "voltea", "no_puedo", "escuchado"],
    notaPrivada: PRIVADO,
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: { rutina: true, tipo: "ofertas", campoTexto: "accion", vence: venceReto },

  // Check-in en la rutina cuando vence (sin notificaciones). Título y mensaje: los mismos de las Semillas no.5 y no.6.
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    // Después de "No pude": elegir otra fecha lo vuelve a dejar pendiente
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO_7 },
  },

  // Lo que se guarda al terminar (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => {
    const otra = textoListo(r.otraOferta) ? r.otraOferta.trim() : null;
    const ofertas = (r.comoHagoOfertas || []).filter(id => id !== "otra" || otra);
    const texto = textoListo(r.escuchado?.texto) ? r.escuchado.texto.trim() : null;
    return {
      clasificar: { terminado: r.clasificar?.terminado === true },
      comoHagoOfertas: ofertas,
      ...(ofertas.includes("otra") ? { otraOferta: otra } : {}),
      meVoltea: r.meVoltea ?? null,
      cuandoNoPuedo: r.cuandoNoPuedo ?? null,
      escuchado: { texto, compartido: !!(texto && r.escuchado.compartido) },
      completadaEn: new Date().toISOString(),
    };
  },
};
