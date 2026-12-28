// Semilla no.10: "Detectives de ideas" (reestructuración cognitiva, TCC).
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla10-todas.png
// PROPUESTO = texto escrito por Claude que no estaba en el diseño, pendiente de su revisión.
// La versión anterior está en semilla10Anterior.config.js (solo para lo que ya estaba en curso).
//
// Base: registro de pensamientos y búsqueda de evidencia a favor y en contra (Beck), y reestructuración cognitiva
// en terapia cognitivo-conductual de pareja (Baucom y Epstein).
//
// Privacidad: TODA la semilla es privada. Nada se le muestra a la pareja; solo ve en el Camino que la parada se completó.
import { caso, cartas, habitoElegido, retomarAnterior, unirCasos, vistoListo } from "../logic/detective";
import { estadoEscenas, textoListo, primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;
const SOLO_TU = "Solo tú lo ves";
const ESCALA = { niveles: [1, 2, 3, 4, 5], extremos: ["Poquito", "Muchísimo"] };

const VISTO = {
  tipo: "visto",
  pieza: "visto",
  titulo: "El caso del visto",
  subtitulo: "Le escribiste a {pareja}. Ya lo leyó y no te contesta.",
  pasoTitulo: "Lo que pasó",
  mensaje: "¿Cómo te fue?",
  hora: "Visto a las 3:05",
  columnas: ["Piensas", "Sientes", "Haces"],
  bandeja: "¿Qué pensarías tú primero?",
  instruccion: "Toca una idea y mira cómo cambia el tablero",
  opciones: [
    { id: "ignorando", piensa: "Me está ignorando", siente: "Enojo", hace: "Contesto cortante", animo: "enojo" },
    { id: "trabajo", piensa: "Trae mucho trabajo", siente: "Calma", hace: "Le escribo más tarde", animo: "calma" }, // PROPUESTO: siente y hace
    { id: "algo", piensa: "Algo le pasó", siente: "Preocupación", hace: "Pregunto si todo bien", animo: "duda" }, // PROPUESTO: siente y hace
  ],
  otra: "+ Escribir otra",
  placeholder: "Yo pensaría que…", // PROPUESTO
  sentirias: "¿Y cómo te sentirías?", // PROPUESTO
  emociones: [ // PROPUESTO
    { id: "enojo", siente: "Enojo", hace: "Contesto cortante", animo: "enojo" },
    { id: "tristeza", siente: "Tristeza", hace: "Me alejo", animo: "triste" },
    { id: "preocupacion", siente: "Preocupación", hace: "Pregunto si todo bien", animo: "duda" },
    { id: "calma", siente: "Calma", hace: "Espero su respuesta", animo: "calma" },
  ],
  nota: "El mensaje es el mismo. Lo que piensas cambia cómo te sientes y qué haces.",
  boton: "Continuar",
  lista: r => vistoListo(VISTO, r),
  siguiente: "trucos",
};

// PROPUESTO: el ejemplo y la explicación de los últimos cuatro
export const TRUCOS = [
  { id: "adivinar", label: "Adivinar lo que piensa", ejemplo: "Ya sé que no quiere verme", texto: "Nadie puede leer la mente. Es mejor preguntar.", color: "#FFFFFF" },
  { id: "siempre", label: "Siempre o nunca", ejemplo: "Nunca me escucha", texto: "Borra las veces que sí. Casi nada pasa siempre.", color: "#A9D3EE" },
  { id: "por_mi", label: "Todo es por mí", ejemplo: "Está de malas por mi culpa", texto: "Puede haber muchas razones que no tienen que ver contigo.", color: "#B5D6A4" },
  { id: "arreglo", label: "Ya no tiene arreglo", ejemplo: "Peleamos, esto se acabó", texto: "Un mal rato se siente enorme, pero no decide todo.", color: "#F7A58F" },
  { id: "etiquetas", label: "Poner etiquetas", ejemplo: "Es egoísta", texto: "Una palabra no cuenta todo lo que es una persona.", color: "#C9B3EC" },
];

const RUTINA = {
  tipo: "a_la_rutina",
  pieza: "rutina",
  titulo: "Llévalo a tu rutina",
  subtitulo: `Elige un hábito para practicar durante ${DIAS} días. Lo verás en Raíces, tu lista de hábitos diarios.`,
  dias: DIAS,
  // `siTipo`: el que se propone según cómo cerró su caso
  habitos: [
    { id: "pista", texto: "Buscar una pista antes de creerlo", detalle: "Cuando algo te enoje, pregúntate: ¿lo vi o lo imaginé?", icon: "estrella" },
    { id: "preguntar", texto: "Preguntar antes de suponer", detalle: "“Oye, vi que no contestaste, ¿todo bien?”", icon: "burbuja-corazon" },
    { id: "preparar", texto: "Preparar lo que quiero decir", detalle: "Anota qué pasó y qué necesitas antes de hablarlo.", icon: "sobre-corazon", siTipo: "hablar" },
  ],
  bandeja: `Tus ${DIAS} días`,
  nota: `Marca tu hábito cada día que lo practiques. Al terminar los ${DIAS} días te preguntamos si le sigues.`,
  privado: SOLO_TU,
  boton: "Agregar a mi rutina",
  completa: true, // aquí termina la semilla: guarda, da bambú y pone el hábito en la rutina
  siguiente: "final",
};

// Tipo "La técnica del detective" del Diario privado (src/content/diario.js). Aparece cuando la persona termina esta semilla.
export const DIARIO_DETECTIVE = {
  id: "detective",
  label: "🔍 La técnica del detective",
  sub: "Cuando tengas un pensamiento negativo sobre tu pareja, investígalo antes de creerlo",
  soloConSemilla: "semilla10",
  prompts: [
    { key: "pensamiento", label: "Escribe un pensamiento negativo reciente sobre tu pareja.", hint: "Por ejemplo: no le importa lo que siento." },
    { key: "a_favor", label: "¿Qué evidencia tengo a favor?", hint: "" },
    { key: "en_contra", label: "¿Y en contra?", hint: "" },
    { key: "amiga", label: "¿Qué le diría a una amiga en esta situación?", hint: "" },
    { key: "otra", label: "¿Hay otra explicación posible?", hint: "" },
  ],
};

export const SEMILLA_TCC10 = {
  id: "semilla10",
  caminoId: "cognitive_restructuring", // la parada de la semilla TCC anterior
  caminoTitulo: "Revisar lo que piensas", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  mundo: "detective",
  bambu: 20,
  premiarSiYaLeida: true, // quien leyó la lección vieja de esta parada también recibe su bambú al terminar esta
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["visto", "trucos", "ejemplo"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"
  retomar: retomarAnterior,
  unir: unirCasos, // al repetirla se conservan los casos que ya tenía
  // "Investigar otra idea": estas pantallas otra vez, y lo que guarda cada vez
  repetir: ["caso", "pistas", "sobres", "cierre"],
  resultadoRepetir: r => caso(r),

  portada: { etiqueta: "Semilla no.11", titulo: "Detectives de ideas" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "Detectives de ideas",
      subtitulo: "A veces la mente inventa lo que no sabe. Aprende a revisar una idea antes de creértela.",
      bandeja: "¿Qué vas a hacer?",
      pasos: ["Ver un caso: un mensaje sin respuesta", "Descubrir 5 trucos de la mente", "Investigar una idea tuya sobre tu pareja"],
      nota: ["Dura unos 8 minutos.", "Lo que escribas solo lo ves tú."],
      base: "Basado en terapia cognitivo-conductual",
      boton: "Empezar",
      siguiente: "visto",
    },
    visto: VISTO,
    trucos: {
      tipo: "trucos",
      pieza: "trucos",
      titulo: "Los 5 trucos de la mente",
      subtitulo: "Cuando le falta información, la mente la inventa. Toca cada tarjeta para descubrir un truco.",
      trucos: TRUCOS,
      voltear: "Toca para voltear",
      visto: "Ya lo viste", // PROPUESTO
      nota: ["A cualquiera le pasa.", "Darte cuenta ya es un gran paso."],
      cuenta: "Llevas {n} de {total}",
      boton: "Continuar",
      siguiente: "atrapa",
    },
    atrapa: {
      tipo: "escenas",
      pieza: "atrapa",
      titulo: "Atrapa el truco",
      subtitulo: ["Lee la frase de la nube.", "¿Qué truco está usando la mente?"],
      campo: "juego",
      cuenta: "Frase {n} de {total}",
      opciones: ["siempre", "por_mi", "arreglo", "etiquetas", "adivinar"].map(id => ({ id, label: TRUCOS.find(t => t.id === id).label })),
      // PROPUESTO: todas las frases y pistas menos la de "Siempre llega tarde"
      escenas: [
        { id: "exagero", texto: "Seguro piensa que exagero", correcta: "adivinar", pista: "Eso solo lo sabe tu pareja. Puedes preguntarle." },
        { id: "tarde", texto: "Siempre llega tarde", correcta: "siempre", pista: "La palabra “siempre” borra las veces que sí llegó a tiempo." },
        { id: "seria", texto: "Llegó de malas, algo hice", correcta: "por_mi", pista: "Pudo ser el trabajo, el tráfico o el cansancio." },
        { id: "pelea", texto: "Peleamos, esto se acabó", correcta: "arreglo", pista: "Una pelea es un mal rato. No decide todo lo que sigue." },
        { id: "egoista", texto: "Es egoísta", correcta: "etiquetas", pista: "Habla de lo que hizo, no de cómo es." },
      ],
      acierto: "¡Atrapado!",
      casi: "Era otro", // PROPUESTO
      era: "Es “{truco}”.", // PROPUESTO
      boton: r => (estadoEscenas(SEMILLA_TCC10.pantallas.atrapa, r).ultima ? "Continuar" : "Siguiente frase"),
      siguiente: "ejemplo",
    },
    // APROBADO 27 dic 2026: la pantalla completa. El caso del visto ya resuelto, antes de investigar el propio
    ejemplo: {
      tipo: "lectura",
      pieza: "ejemplo",
      titulo: "Así se resuelve un caso",
      subtitulo: "¿Te acuerdas del mensaje en visto? Mira cómo se investiga.",
      tarjetas: [{
        idea: { nombre: "Lo que pensé", texto: "“Me está ignorando”" },
        pista: { nombre: "Pista", texto: "Me dijo que hoy tenía junta" },
        suposicion: { nombre: "Suposición", texto: "No quiere hablar conmigo" },
        otra: { nombre: "¿Qué más pudo pasar?", texto: "Quizá lo leyó en la junta y no pudo contestar" },
        texto: "Antes me la creía muchísimo. Ahora, poquito.",
      }],
      bandeja: "¿Cómo quedó la idea?",
      nota: "No siempre baja. A veces descubres algo que sí hay que hablar.",
      boton: "Ahora, mi caso",
      siguiente: "caso",
    },
    caso: {
      tipo: "caso",
      pieza: "caso",
      titulo: "Ahora, tu caso",
      subtitulo: "Piensa en algo de tu pareja que te hizo sentir mal. Escribe qué pasó y qué pensaste.",
      loQuePaso: "Lo que pasó",
      loQuePasoEj: "Ejemplo: canceló nuestra cena", // PROPUESTO
      loQuePense: "Lo que pensé",
      loQuePenseEj: "Escríbelo o toca una idea", // PROPUESTO
      max: 70,
      bandeja: "¿No sabes qué escribir? Toca una idea",
      ideas: ["No le importo", "Ya no me quiere", "Todo lo hago yo"],
      otra: "+ Escribir la mía",
      fuerza: "¿Qué tanto te la crees?", // APROBADO 27 dic 2026
      ...ESCALA,
      privado: SOLO_TU,
      boton: "Investigar mi idea",
      lista: r => textoListo(r.loQuePaso) && textoListo(r.pensamiento) && !!r.intensidadAntes,
      pendiente: r => primeraFalta([textoListo(r.loQuePaso), "Falta escribir qué pasó"], [textoListo(r.pensamiento), "Falta escribir qué pensaste"], [r.intensidadAntes, "Falta marcar qué tan fuerte"]), // APROBADO 25 dic 2026
      siguiente: "pistas",
    },
    pistas: {
      tipo: "pistas",
      pieza: "pistas",
      titulo: "¿Pista o suposición?",
      subtitulo: ["Pista: algo que viste o te dijeron.", "Suposición: algo que imaginaste."],
      columnas: { pista: "Pistas", suposicion: "Suposiciones" },
      agregar: "+ Agregar",
      mover: "Toca una tarjeta para cambiarla de lado", // PROPUESTO
      bandeja: "Escribe algo que sepas o que creas",
      placeholder: "Ejemplo: dijo que salió tarde", // PROPUESTO
      max: 60,
      lleno: "Ya tienes suficientes tarjetas. Puedes quitar alguna.", // PROPUESTO
      donde: "¿Dónde va?",
      botones: { pista: "Es una pista", suposicion: "La imaginé" },
      nota: ["¿Una cámara lo habría grabado? Es pista.", "Anota también las que apoyan tu idea."],
      privado: SOLO_TU,
      boton: "Continuar",
      lista: r => !textoListo(r.borrador), // lo que escribió no se pierde: primero elige dónde va
      pendiente: () => "Elige dónde va tu tarjeta", // APROBADO 25 dic 2026
      siguiente: "sobres",
    },
    sobres: {
      tipo: "sobres",
      pieza: "sobres",
      titulo: "¿Qué más pudo pasar?",
      subtitulo: ["Un buen detective busca más de una explicación.", "Abre los sobres y responde las preguntas."],
      sobres: [
        { id: "amistad", pregunta: "Si le pasara a tu mejor amistad, ¿qué le dirías?", corto: "¿Qué le dirías a tu amistad?", color: "#FFD97A" }, // PROPUESTO: corto
        { id: "dia", pregunta: "¿Cómo estuvo su día?", corto: "¿Cómo estuvo su día?", color: "#A9D3EE" },
        { id: "razon", pregunta: "¿Hay otra razón?", corto: "¿Hay otra razón?", color: "#F7A58F" },
      ],
      placeholder: "Escribe tu respuesta", // PROPUESTO
      max: 90,
      bandeja: "Mi otra explicación",
      explicacionEj: "Quizá…", // PROPUESTO
      nota: "Si algo te lastima seguido, no tienes que buscarle excusa. Lo que sientes importa.",
      boton: "Continuar",
      // Sin `lista`: buscar otra explicación siempre es opcional
      siguiente: "cierre",
    },
    cierre: {
      tipo: "cierre",
      pieza: "cierre",
      titulo: "Cierra tu caso",
      subtitulo: ["Ya juntaste pistas y otras explicaciones.", "Vuelve a mirar tu primera idea."],
      fuerza: "¿Qué tanto te la crees ahora?", // APROBADO 27 dic 2026
      ...ESCALA,
      antes: "Antes marcaste {n}",
      bandeja: "¿Qué crees que fue?",
      instruccion: "Elige la que más se parezca a tu caso",
      // `ahora`: lo que dice "Ahora veo" en la pantalla final. PROPUESTO: `ahora`
      opciones: [
        { id: "malentendido", label: "Un malentendido", detalle: "Ya lo veo de otra forma", ahora: "Fue un malentendido", color: "#B5D6A4" },
        { id: "hablar", label: "Algo que hay que hablar", detalle: "Me duele y quiero decirlo", ahora: "Hay algo que quiero hablar", color: "#F7A58F" },
        { id: "no_se", label: "Todavía no sé", detalle: "Lo voy a observar unos días", ahora: "Todavía lo estoy observando", color: "#A9D3EE" },
      ],
      nota: "Las tres respuestas están bien.",
      notaIgual: "No tiene que bajar. Lo que sientes también es información.", // PROPUESTO: si no bajó
      privado: SOLO_TU,
      boton: "Cerrar mi caso",
      lista: r => !!r.intensidadDespues && !!r.tipo,
      pendiente: r => primeraFalta([r.intensidadDespues, "Falta marcar qué tan fuerte"], [r.tipo, "Elige qué crees que fue"]), // APROBADO 25 dic 2026
      siguiente: "rutina",
    },
    rutina: RUTINA,
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true,
      titulo: "¡Caso cerrado!",
      subtitulo: ["Revisaste tu idea antes de creértela.", "Eso es justo lo que hace un buen detective."],
      antes: "Antes pensaba",
      ahora: "Ahora veo",
      bandeja: "Ya está en tu rutina",
      premio: "Ganaste {n} de bambú",
      repetir: "Investigar otra idea",
      boton: "Ver mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  // Al volver a abrirla: "Mis casos" (mundos/detective/Casos.jsx). PROPUESTO: todos estos textos
  completada: {
    privada: true,
    lista: "investigaciones",
    titulo: "Mis casos",
    subtitulo: "Las ideas que ya investigaste. Solo tú las ves.",
    vacio: "Aquí van a aparecer las ideas que investigues.",
    detalle: [["loQuePaso", "Lo que pasó"], ["pistas", "Pistas"], ["suposiciones", "Suposiciones"], ["aFavor", "A favor"], ["enContra", "En contra"],
      ["amiga", "Lo que le diría a mi amistad"], ["suDia", "Su día"], ["razon", "Otra razón"], ["otraExplicacion", "Mi otra explicación"]],
    borrar: "Borrar caso",
    seguro: "¿Lo borramos? No se puede recuperar.",
    siBorrar: "Sí, borrar",
    noBorrar: "Mejor no",
    repetir: "Investigar otra idea",
    otraVez: "Hacer la semilla otra vez",
  },

  // Registro privado de la semilla; nada de esto le llega a la pareja
  resultado: (r = {}) => {
    const { id, texto, detalle, icon } = habitoElegido(RUTINA, r);
    return {
      visto: r.visto ?? null,
      quiz: { terminado: r.juego?.terminado === true },
      investigaciones: cartas(r).some(c => c.id === "idea") ? [caso(r)] : [],
      habito: { id, texto, detalle, icon },
      completadaEn: new Date().toISOString(),
    };
  },
  // A la rutina "Yo", privada; al vencer se queda o se suelta, nunca se ofrece como acuerdo
  habitoYo: res => ({ texto: res.habito.texto, detalle: res.habito.detalle, icon: res.habito.icon, color: "#dccdf5", dias: DIAS, sinAcuerdo: true }),
};
