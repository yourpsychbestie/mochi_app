// Semilla no.13: Comunicación No Violenta (Marshall Rosenberg).
// Objetivo: practicar los cuatro pasos de Rosenberg y armar un mensaje real.
//
// Textos: copiados del encargo de la Semilla 13. Lo marcado // PROPUESTO lo escribió Claude; necesita el visto
// bueno de la autora antes de publicar. Decisiones de Claude (16 dic 2026), a petición de la autora:
//   - Ocupa la parada vieja "couples_communication" del Camino (etapa 2, Brote). La lección vieja sigue en lecciones.js.
//   - El paso 5 muestra como pista el pensamiento de la Semilla 10 marcado como "necesitamos hablar" (solo a esa persona).
//   - "REFLEXIONEN JUNTOS" también aparece en la semilla completada.
//   - Los mensajes se guardan en la cuenta de la persona (privados), como lo demás privado.
//   - Textos cambiados (CAMBIO): "¿Podrías lavar los trastes…?" (antes "¿Te toca…?", que suena a preguntar de quién es
//     el turno), "Eres un desastre" (antes "Eres un desordenado", con género), "tiempo para los dos" (antes "tiempo
//     juntos"), "Otro" en sentimientos y necesidades, y una salida en el aviso del "?".
//   - "Saltar" en cualquier pantalla del constructor lleva directo al paso 6.
//
// Privacidad:
//   - COMPARTIBLE (mochi, cuando los dos terminan): solo meCuesta (paso 6).
//   - PRIVADO (solo su cuenta): juegos, necesidades, mensajes y el reto.
//   - Los tableros de los juegos no se guardan en la cuenta (soloLocal).
import { GUIA_REFLEXIONEN, AYUDA_MISION } from "./textos";
import { venceReto } from "../logic/fechas";
import { tieneAbsolutos, esPregunta, armarFrase, textoOpcion, pensamientoParaHablar, cambiarMensaje, nuevoMensaje, guardarMensaje } from "../logic/semilla13";
import { nuevoId, primeraFalta } from "../logic/leccionFlow";

// Ilustraciones de la autora: van en public/lessons/semilla13/ con estos nombres.
// Mientras falte el archivo, la pantalla deja el espacio con su nombre.
const img = (nombre, w = 300, h = 200) => ({ src: `/lessons/semilla13/${nombre}.png`, w, h });

const PRIVADO = "Esto solo lo verás tú";
const COMPARTIDO = "Tu pareja lo verá cuando los dos contesten.";
const TITULO = "Comunicación No Violenta";
const AUTOR = "Marshall Rosenberg · Comunicación No Violenta";

const CUANDO_13 = [
  { id: "hoy", label: "Hoy" },
  { id: "este_fin", label: "Este finde" },
  { id: "esta_semana", label: "Esta semana" },
];

// ── Texto de la lección (no cambiar nada) ──
const PETICION_ESPACIO = "Una petición deja espacio para que el otro diga que sí, que no o que propongan otra cosa juntos.";
export const TODO_JUNTO = {
  titulo: "✨ Todo junto",
  texto: '"Esta semana los platos se quedaron en el fregadero tres noches. Me siento sin energía, porque necesito sentir que somos equipo en la casa. ¿Podríamos hacer un plan para repartirnos las tareas?"',
};
export const REFLEXIONEN = {
  titulo: "🤔 REFLEXIONEN JUNTOS",
  preguntas: [
    "Piensa en algo que te molesta de tu pareja.",
    "¿Puedes decirlo usando los cuatro pasos?",
    "¿Cómo se siente escucharlo así?",
  ],
};

// Paso 5 · listas del constructor (sustantivos: no dependen del género de quien escribe)
export const SENTIMIENTOS = ["tristeza", "soledad", "cansancio", "frustración", "preocupación", "miedo", "enojo", "confusión"];
export const NECESIDADES = ["conexión", "apoyo", "descanso", "sentir que somos equipo", "reconocimiento", "tiempo para los dos", "espacio", "tranquilidad", "respeto", "diversión"];
const OTRO = { id: "otro", label: "Otro", abreCampo: true }; // PROPUESTO

const conOtro = lista => [...lista.map(t => ({ id: t, label: t })), OTRO];

// Paso 5 · constructor: 4 pantallas + la frase. Se reusa en "Armar otro mensaje" de la semilla completada.
const SALTAR_CONSTRUCTOR = "cuesta";
const constructor = {
  c_paso: {
    tipo: "escribir",
    pieza: "escribir",
    hojita: "paso",
    paso: 5,
    arriba: "Piensa en algo que te molesta de tu pareja.",
    ayuda: "Vas a armar tu mensaje en cuatro partes. Empieza por contar solo los hechos.", // APROBADO 25 dic 2026
    // Semilla no.10: la pista del detective, en chiquito arriba (solo si marcó "necesitamos hablar")
    deOtras: otras => (otras?.pensamientoHablar ? `En el detective escribiste: ${otras.pensamientoHablar}` : null),
    titulo: "Lo que pasó",
    campo: "cPaso",
    pistas: [],
    placeholder: "Como lo grabaría una cámara: esta semana…",
    aviso: r => (tieneAbsolutos(r.cPaso?.texto) ? "¿Puedes decirlo con lo que pasó, sin “siempre” ni “nunca”?" : null),
    privado: PRIVADO,
    boton: "Continuar",
    saltar: "Saltar",
    saltarA: SALTAR_CONSTRUCTOR,
    siguiente: "c_siento",
  },
  c_siento: {
    tipo: "elegir_una",
    pieza: "tazas",
    hojita: "sentimiento",
    paso: 5,
    titulo: "Cómo me siento",
    ayuda: "Cuando pasa eso que escribiste, ¿qué sientes? Elige una taza.", // APROBADO 25 dic 2026
    campo: "cSiento",
    campoOtro: "cSientoOtro",
    maxOtro: 30,
    opciones: conOtro(SENTIMIENTOS),
    privado: PRIVADO,
    boton: "Continuar",
    saltar: "Saltar",
    saltarA: SALTAR_CONSTRUCTOR,
    siguiente: "c_necesito",
  },
  c_necesito: {
    tipo: "elegir_una",
    pieza: "frascos",
    hojita: "necesidad",
    paso: 5,
    titulo: "Lo que necesito",
    ayuda: "¿Qué te hace falta cuando te sientes así? Elige un frasco.", // APROBADO 25 dic 2026
    campo: "cNecesito",
    campoOtro: "cNecesitoOtro",
    maxOtro: 40,
    opciones: conOtro(NECESIDADES),
    privado: PRIVADO,
    boton: "Continuar",
    saltar: "Saltar",
    saltarA: SALTAR_CONSTRUCTOR,
    siguiente: "c_pido",
  },
  c_pido: {
    tipo: "escribir",
    pieza: "escribir",
    hojita: "pido",
    paso: 5,
    titulo: "Lo que pido",
    ayuda: "Pide algo que tu pareja pueda hacer esta semana. También puede proponerte otra cosa.", // APROBADO 25 dic 2026
    campo: "cPido",
    pistas: [{ label: "¿Podríamos…?", inserta: "¿Podríamos " }],
    placeholder: "¿Podríamos…?",
    aviso: r => (textoListoPido(r) && !esPregunta(r.cPido.texto)
      ? `${PETICION_ESPACIO} Prueba empezar con "¿Podríamos…?".` : null), // "Prueba empezar…": PROPUESTO
    privado: PRIVADO,
    boton: "Continuar",
    saltar: "Saltar",
    saltarA: SALTAR_CONSTRUCTOR,
    siguiente: "c_frase",
  },
  c_frase: {
    tipo: "frase_final",
    pieza: "mensaje",
    paso: 5,
    titulo: "Arma tu mensaje",
    ayuda: "Así quedó. Cámbiale lo que quieras para que suene a ti. No se envía: se guarda para que se lo digas en persona.", // APROBADO 25 dic 2026
    imagen: img("06_mensaje"),
    campo: "cFrase",
    armar: r => fraseDe(r),
    // "Guardar para decírselo": el mensaje va a la lista (si regresa y vuelve a guardar, reemplaza el mismo)
    guardar: (r, frase) => {
      const id = r.cMensajeId || nuevoId();
      return { mensajes: guardarMensaje(r.mensajes, nuevoMensaje({ id, ...partesMensaje(r), frase })), cMensajeId: id };
    },
    ejemplo: TODO_JUNTO,
    privado: PRIVADO,
    boton: "Guardar para decírselo",
    saltar: "Saltar",
    saltarA: SALTAR_CONSTRUCTOR,
    siguiente: SALTAR_CONSTRUCTOR,
  },
};
const textoListoPido = r => typeof r.cPido?.texto === "string" && r.cPido.texto.trim() !== "";
const SIENTO = constructor.c_siento;
const NECESITO = constructor.c_necesito;
// Las partes del mensaje a partir de las respuestas del constructor
export const partesMensaje = r => ({
  paso: r.cPaso?.texto || "",
  sentimiento: textoOpcion(SIENTO, r) || null,
  necesidad: textoOpcion(NECESITO, r) || null,
  pido: r.cPido?.texto || "",
});
export const fraseDe = r => armarFrase(partesMensaje(r));

// Misiones: "Decir el mensaje que armé" si guardó uno en el paso 5 (el último); si no, "Usar los cuatro pasos…"
export function misionesCnv(r = {}) {
  const ultimo = (r.mensajes || []).slice(-1)[0];
  return [
    ultimo
      ? { id: "decir", label: "Decir el mensaje que armé", detalle: ultimo.frase, mensajeId: ultimo.id }
      : { id: "cuatro_pasos", label: "Usar los cuatro pasos en una conversación", detalle: '"Observar, sentir, necesitar, pedir."' },
    { id: "siempre_nunca", label: 'Cambiar un "siempre" o "nunca" por lo que pasó', detalle: `"'Ayer…' en vez de 'Siempre…'"` },
    { id: "peticion", label: "Hacer una petición concreta", detalle: '"¿Podríamos…?"' },
  ];
}

const juego = (paso, id, extra) => ({ tipo: "clasificar", pieza: "juego", paso, campo: id, campoTablero: `tablero_${id}`, boton: "Continuar", ...extra });

export const SEMILLA_13 = {
  id: "semilla13",
  caminoId: "couples_communication", // ocupa la parada vieja "La comunicación no violenta" (etapa 2)
  caminoTitulo: "Hablar sin pelear", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  totalPasos: 6,
  mundo: "cocina", // "El cafecito para platicar" (src/lessons/mundos/cocina)
  hojita: r => partesMensaje(r),
  puntos: true,
  bambu: 20,
  premiarSiYaLeida: true,
  atras: true,
  sinPortada: true,
  inicio: "portada",

  compartir: ["meCuesta"],
  soloLocal: ["tablero_observacion", "tablero_sentimiento", "tablero_peticion"],
  // Datos de otras semillas que lee (Semilla no.10). Solo de la misma persona y nunca se comparten.
  deOtras: lecciones => ({ pensamientoHablar: pensamientoParaHablar(lecciones) }),

  portada: { etiqueta: "Semilla no.10", titulo: TITULO },

  pantallas: {
    // APROBADO 25 dic 2026 · Portada: de qué trata, qué se hace hoy, cuánto dura y qué verá la pareja
    portada: {
      tipo: "inicio",
      pieza: "portada",
      etiqueta: "Semilla no.10",
      titulo: "Di lo que te molesta sin pelear",
      subtitulo: "Aprende cuatro pasos para decirle a tu pareja lo que te molesta sin atacar ni culpar.",
      bandeja: "Hoy vas a…",
      pasos: ["Conocer los cuatro pasos", "Practicarlos con juegos cortos", "Armar un mensaje para algo que te pasa de verdad"],
      duracion: "Unos 12 minutos. Tu mensaje es privado: tu pareja solo verá qué paso te cuesta más, cuando los dos terminen.",
      boton: "Empezar",
      siguiente: "lectura",
    },
    // 01 · Lectura
    lectura: {
      tipo: "lectura",
      pieza: "lectura",
      // `partes`: lo mismo que `texto`, en pedacitos y con los ejemplos para voltear. Si cambia uno, cambia el otro.
      botonSiguiente: "Siguiente",
      boton: "A practicar", // APROBADO 25 dic 2026: "Empezar" ya está en la portada
      saltar: "Saltar la lectura", // APROBADO 25 dic 2026: va directo al primer ejercicio
      tarjetas: [
        {
          etiqueta: "Semilla no.10",
          titulo: `💬 ${TITULO}`,
          autor: AUTOR,
          imagen: img("01_lectura_intro"),
          texto: "Marshall Rosenberg creó un método para expresar lo que necesitamos sin atacar ni culpar. Son cuatro pasos sencillos que pueden cambiar mucho la forma en que tienen conversaciones difíciles.",
          dibujo: "tazas",
          partes: ["Marshall Rosenberg creó un método para expresar lo que necesitamos sin atacar ni culpar.", "Son cuatro pasos sencillos que pueden cambiar mucho la forma en que tienen conversaciones difíciles."],
        },
        {
          numero: "1",
          titulo: "👁️ Observar sin evaluar",
          imagen: img("01_lectura_observar"),
          texto: 'Describe lo que pasó como lo grabaría una cámara, sin juicios. En lugar de "Nunca me ayudas", prueba con "Esta semana los platos se quedaron en el fregadero tres noches". Los juicios ponen al otro a la defensiva, y los hechos abren espacio para escuchar.',
          dibujo: "camara",
          partes: ["Describe lo que pasó como lo grabaría una cámara, sin juicios.",
            { antes: '"Nunca me ayudas"', despues: '"Esta semana los platos se quedaron en el fregadero tres noches"' },
            "Los juicios ponen al otro a la defensiva, y los hechos abren espacio para escuchar."],
        },
        {
          numero: "2",
          titulo: "💙 Identificar sentimientos",
          imagen: img("01_lectura_sentir"),
          texto: 'Di cómo te sientes. Rosenberg llamaba "falsos sentimientos" a palabras como "ignorado", "rechazado" o "manipulado", porque hablan de lo que el otro hizo más que de lo que sentimos. En lugar de "Siento que me ignoras", prueba con "Me siento triste" o "Me da miedo".',
          dibujo: "taza",
          partes: ["Di cómo te sientes.", 'Rosenberg llamaba "falsos sentimientos" a palabras como "ignorado", "rechazado" o "manipulado", porque hablan de lo que el otro hizo más que de lo que sentimos.',
            { antes: '"Siento que me ignoras"', despues: '"Me siento triste" o "Me da miedo"' }],
        },
        {
          numero: "3",
          titulo: "🌱 Reconocer necesidades",
          imagen: img("01_lectura_necesitar"),
          texto: 'Detrás de cada emoción hay una necesidad. "Me siento sola" puede significar que necesitas conexión. "Me siento frustrado" puede significar que necesitas apoyo o descanso. Nombrar la necesidad ayuda a que el otro entienda qué hay detrás de tu emoción.',
          dibujo: "frasco",
          partes: ["Detrás de cada emoción hay una necesidad.",
            { de: "Cuando dices", antes: '"Me siento sola"', a: "Puede significar que", despues: "necesitas conexión" },
            { de: "Cuando dices", antes: '"Me siento frustrado"', a: "Puede significar que", despues: "necesitas apoyo o descanso" },
            "Nombrar la necesidad ayuda a que el otro entienda qué hay detrás de tu emoción."],
        },
        {
          numero: "4",
          titulo: "🙏 Pedir algo concreto",
          imagen: img("01_lectura_pedir"),
          texto: `Pide algo específico, posible y negociable. En lugar de "Quiero que me quieras más", prueba con "¿Podríamos platicar 20 minutos sin teléfonos esta noche?". ${PETICION_ESPACIO}`,
          dibujo: "receta",
          partes: ["Pide algo específico, posible y negociable.",
            { antes: '"Quiero que me quieras más"', despues: '"¿Podríamos platicar 20 minutos sin teléfonos esta noche?"' },
            PETICION_ESPACIO],
        },
        { titulo: TODO_JUNTO.titulo, imagen: img("01_lectura_todo"), texto: TODO_JUNTO.texto,
          partes: [
            { paso: "Lo que pasó", t: "Esta semana los platos se quedaron en el fregadero tres noches." },
            { paso: "Cómo me siento", t: "Me siento sin energía," },
            { paso: "Lo que necesito", t: "porque necesito sentir que somos equipo en la casa." },
            { paso: "Lo que pido", t: "¿Podríamos hacer un plan para repartirnos las tareas?" },
          ] },
        { titulo: REFLEXIONEN.titulo, texto: REFLEXIONEN.preguntas.join("\n"), dibujo: "tazas", partes: REFLEXIONEN.preguntas, guia: GUIA_REFLEXIONEN },
      ],
      siguiente: "observacion",
    },

    // 02 · Paso 1 · PRIVADO
    observacion: juego(1, "observacion", {
      titulo: "¿Observación o juicio?",
      ayuda: "Observación: lo que se vería en un video. Juicio: una crítica. Toca una frase y luego el dibujo donde va.", // APROBADO 25 dic 2026
      cajas: [
        { id: "observacion", label: "Observación", dibujo: "camara" },
        { id: "juicio", label: "Juicio", dibujo: "etiqueta" },
      ],
      tarjetas: [
        { id: "nunca", texto: '"Nunca me ayudas"', caja: "juicio", retro: "El 'nunca' pone al otro a la defensiva.", equivocada: "El 'nunca' pone al otro a la defensiva." },
        { id: "platos", texto: '"Esta semana los platos se quedaron en el fregadero tres noches"', caja: "observacion", retro: "Así lo grabaría una cámara.", equivocada: "Así lo grabaría una cámara." },
        { id: "desastre", texto: '"Eres un desastre"', caja: "juicio", retro: "Le pone una etiqueta a la persona.", equivocada: "Le pone una etiqueta a la persona." }, // CAMBIO
        { id: "minutos", texto: '"Llegaste 40 minutos después de la hora que quedamos"', caja: "observacion", retro: "Un hecho, sin adjetivos.", equivocada: "Un hecho, sin adjetivos." },
      ],
      final: { texto: "Piénsalo como lo grabaría una cámara." },
      siguiente: "sentimiento",
    }),

    // 03 · Paso 2 · PRIVADO
    sentimiento: juego(2, "sentimiento", {
      titulo: "¿Sentimiento o falso sentimiento?",
      ayuda: "El falso sentimiento suena a emoción, pero habla de lo que te hizo la otra persona. Toca una palabra y luego su taza.", // APROBADO 25 dic 2026
      cajas: [
        { id: "sentimiento", label: "Sentimiento", dibujo: "tazaMia" },
        { id: "falso", label: "Falso sentimiento", dibujo: "tazaOtro" },
      ],
      tarjetas: [
        ["ignorada", "Ignorada", "falso"], ["triste", "Triste", "sentimiento"], ["manipulado", "Manipulado", "falso"],
        ["sola", "Sola", "sentimiento"], ["rechazado", "Rechazado", "falso"], ["cansada", "Cansada", "sentimiento"],
      ].map(([id, texto, caja]) => {
        const retro = caja === "falso" ? "Habla de lo que el otro hizo." : "Habla de lo que sientes tú.";
        return { id, texto, caja, retro, equivocada: retro };
      }),
      siguiente: "necesidad_1",
    }),

    // 04 · Paso 3 · PRIVADO · 3 rondas, sin respuesta equivocada
    ...Object.fromEntries([
      ["necesidad_1", "r1", '"Me siento sola"', [["conexion", "Conexión"], ["orden", "Orden"], ["aventura", "Aventura"]], "La lección dice: conexión", "necesidad_2"],
      ["necesidad_2", "r2", '"Me siento frustrado"', [["apoyo", "Apoyo"], ["descanso", "Descanso"], ["diversion", "Diversión"]], "La lección dice: apoyo o descanso", "necesidad_3"],
      ["necesidad_3", "r3", '"Me siento cansada"', [["equipo", "Sentir que somos equipo en la casa"], ["aventura", "Aventura"], ["reconocimiento", "Reconocimiento"]], "La lección dice: sentir que somos equipo en la casa", "peticion"],
    ].map(([id, ronda, frase, opciones, leccion, siguiente]) => [id, {
      tipo: "elegir_una",
      pieza: "frascos",
      paso: 3,
      imagen: img("04_necesidad"),
      titulo: "¿Qué necesidad hay detrás?",
      ayuda: `Frase ${ronda[1]} de 3. Imagina que alguien te dice esto. ¿Qué crees que le hace falta?`, // APROBADO 25 dic 2026
      frase,
      campo: `necesidad_${ronda}`,
      opciones: opciones.map(([oid, label]) => ({ id: oid, label })),
      retro: { texto: "Puede ser. Cada quien conoce su necesidad. Lo importante es nombrarla.", cita: leccion },
      privado: PRIVADO,
      boton: "Continuar",
      siguiente,
    }])),

    // 05 · Paso 4 · PRIVADO
    peticion: juego(4, "peticion", {
      titulo: "¿Petición concreta o vaga?",
      ayuda: "Concreta: queda claro qué hacer. Vaga: no se sabe qué hacer. Toca una frase y luego el dibujo donde va.", // APROBADO 25 dic 2026
      cajas: [
        { id: "concreta", label: "Concreta", dibujo: "receta" },
        { id: "vaga", label: "Vaga", dibujo: "recetaHuecos" },
      ],
      tarjetas: [
        { id: "quieras", texto: '"Quiero que me quieras más"', caja: "vaga", retro: "¿Qué tendría que hacer exactamente?", equivocada: "¿Qué tendría que hacer exactamente?" },
        { id: "platicar", texto: '"¿Podríamos platicar 20 minutos sin teléfonos esta noche?"', caja: "concreta", retro: "Específica, posible y negociable.", equivocada: "Específica, posible y negociable." },
        { id: "cambia", texto: '"Ya cambia"', caja: "vaga", retro: "¿Qué tendría que hacer exactamente?", equivocada: "¿Qué tendría que hacer exactamente?" },
        { id: "trastes", texto: '"¿Podrías lavar los trastes los martes y jueves?"', caja: "concreta", retro: "Específica, posible y negociable.", equivocada: "Específica, posible y negociable." }, // CAMBIO
      ],
      siguiente: "c_paso",
    }),

    // 06 · Paso 5 · PRIVADO · el constructor
    ...constructor,

    // 07 · Paso 6 · COMPARTIBLE (mochi)
    cuesta: {
      tipo: "elegir_una",
      pieza: "ollitas",
      paso: 6,
      titulo: "¿Qué paso te cuesta más?",
      ayuda: "Piensa en sus pláticas de verdad y elige uno de los cuatro pasos.", // APROBADO 25 dic 2026
      imagen: img("07_cuesta"),
      campo: "meCuesta",
      opciones: [
        { id: "observar", label: "Observar sin juzgar" },
        { id: "sentir", label: "Decir lo que siento" },
        { id: "necesitar", label: "Saber qué necesito" },
        { id: "pedir", label: "Pedir algo concreto" },
      ],
      mochi: { titulo: "A {pareja} le cuesta más…", retroTexto: "Ténganse paciencia en ese paso." },
      nota: COMPARTIDO,
      boton: "Continuar",
      saltar: "Saltar",
      siguiente: "mision",
    },

    // 08 · Misión
    mision: {
      tipo: "elegir_plan",
      pendiente: (_, e) => primeraFalta([e.accion, "Falta elegir la misión"], [e.cuando, "Falta elegir cuándo"]), // APROBADO 25 dic 2026
      pieza: "refri",
      titulo: "Elige tu misión",
      ayuda: AYUDA_MISION,
      imagen: img("08_mision"),
      campo: "accion",
      opciones: misionesCnv,
      grupos: [{ campo: "cuando", titulo: "¿Cuándo?", opciones: CUANDO_13 }],
      boton: "Agregar a mi rutina",
      siguiente: "sembrada",
    },

    // 09
    sembrada: {
      tipo: "sembrada",
      pieza: "sembrada",
      mochiBrote: true, // el mochi amarillo con brote del Camino, en lugar de 09_sembrada.png
      sinAtras: true,
      titulo: "¡Semilla sembrada!",
      premio: "+20 bambú",
      texto: "Tu misión ya está en tu rutina de Raíces 🌱",
      planTitulo: "Misión de la semana",
      boton: "Terminar",
      siguiente: null,
    },
  },

  mochi: { esperando: "Esperando a {pareja}", boton: "Volver al camino" },

  // Al volver a abrirla
  completada: {
    mensajes: {
      titulo: "Mis mensajes",
      dicho: "Ya lo dije",
      editar: "Editar", // PROPUESTO
      borrar: "Borrar", // PROPUESTO
      guardar: "Guardar", // PROPUESTO
      cancelar: "Cancelar", // PROPUESTO
      vacio: null,
      armar: { boton: "Armar otro mensaje", inicio: "c_paso", pantallas: constructor },
    },
    bloques: [{ pantalla: "cuesta", titulo: "A {pareja} le cuesta más…" }],
    platicar: { titulo: REFLEXIONEN.titulo, preguntas: REFLEXIONEN.preguntas },
    propias: ["cuesta"],
    notaPrivada: PRIVADO,
  },

  // Reto personal: rutina privada de quien hizo la semilla. No va a Burbuja.
  reto: {
    rutina: true, tipo: "cnv", campoTexto: "accion", vence: venceReto,
    extra: op => (op.mensajeId ? { mensajeId: op.mensajeId } : {}),
    // "Lo hice" en "Decir el mensaje que armé": ese mensaje queda como dicho
    alHecho: (mias = {}, reto) => (reto.mensajeId && Array.isArray(mias.mensajes)
      ? { ...mias, mensajes: cambiarMensaje(mias.mensajes, reto.mensajeId, { dicho: true }) } : mias),
  },

  // Check-in en la rutina cuando vence: mismos textos de las Semillas no.7 a no.12
  checkinRutina: {
    titulo: "¿Pudiste hacer tu misión de esta semana?",
    si: "Lo hice",
    no: "No pude",
    noPude: "Está bien. Esta semana pasaron cosas. Puedes intentarlo cuando quieras.",
    reprogramar: { titulo: "¿Cuándo?", opciones: CUANDO_13 },
  },

  // Lo que se guarda en la cuenta al terminar (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => ({
    juegos: {
      observacion: r.observacion?.terminado === true,
      sentimiento: r.sentimiento?.terminado === true,
      peticion: r.peticion?.terminado === true,
    },
    necesidades: { r1: r.necesidad_r1 ?? null, r2: r.necesidad_r2 ?? null, r3: r.necesidad_r3 ?? null },
    mensajes: Array.isArray(r.mensajes) ? r.mensajes : [],
    meCuesta: r.meCuesta ?? null,
    completadaEn: new Date().toISOString(),
  }),
};
