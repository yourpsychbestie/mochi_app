// Semilla que se ve como no.8: "Gestos de diario", su día de sol a luna.
// 27 dic 2026: se quitaron la nube (repetía el cochinito) y el juego (repetía las golondrinas). Sus piezas siguen en mundos/cielo.
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla9-todas.png
// La gente llega en ceros: cada pantalla dice de qué va y qué hay que hacer.
// Los textos que no estaban en el diseño también los aprobó, el 24 dic 2026.
// La versión anterior está en semilla9Anterior.config.js (solo para misiones que ya estaban en curso).
//
// Base: rituales diarios de conexión y "las cosas pequeñas, seguido" (Gottman); planes
// "cuando pase X, hago Y" (Gollwitzer). Sin besos, abrazos ni caricias.
//
// Privacidad:
//   - PRIVADO (solo su cuenta): el gesto que se lleva a su rutina.
//   - COMPARTIBLE (cuando los dos terminan): estrellas y el gesto que más le llena.
import { estrellasDe, favoritoListo, gestoElegido, momentoSugerido, retomarAnterior } from "../logic/cielo";
import { primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;
const RESPUESTAS = [{ id: "siempre", label: "Casi siempre" }, { id: "a_veces", label: "A veces" }, { id: "todavia_no", label: "Todavía no" }];

const DIA = {
  tipo: "escenas",
  pieza: "dia",
  campo: "dia",
  titulo: "Su día, de sol a luna",
  subtitulo: "Los gestos chiquitos de diario también cuidan su relación. Cada uno que ya tienen prende una estrella.",
  escenas: [
    { id: "salir", label: "Al salir", momento: "Al despedirse", pregunta: "¿Saben qué le espera hoy a cada quien?", ejemplo: "Por ejemplo: antes de salir, preguntar “¿qué tienes hoy?”" },
    { id: "dia", label: "De día", momento: "Durante el día", pregunta: "¿Se dicen algo bonito?", ejemplo: "Por ejemplo: un “gracias por…” o un mensaje de “pienso en ti”" },
    { id: "volver", label: "Al volver", momento: "Al volver a verse", pregunta: "¿Platican de cómo les fue?", ejemplo: "Por ejemplo: dejar el celular y preguntar “¿cómo te fue hoy?”" },
    { id: "dormir", label: "Al dormir", momento: "Antes de dormir", pregunta: "¿Cierran el día con cariño?", ejemplo: "Por ejemplo: contarse algo bueno del día, juntos o por mensaje" },
  ],
  opciones: RESPUESTAS,
  cuenta: "Momento {n} de {total} · {momento}",
  nota: "No hay respuestas malas. {pareja} verá las tuyas cuando terminen los dos.",
  boton: "Siguiente",
  siguiente: "semana",
};

const SEMANA = {
  tipo: "semana",
  pieza: "semana",
  campo: "semana",
  titulo: "Dos ratos a la semana",
  subtitulo: "Hay gestos que no son de diario. Cuéntanos si ya tienen estos dos.",
  ratos: [
    { id: "cita", label: "Su cita", pregunta: "¿Tienen una cita semanal?", texto: "Un par de horas solo para ustedes: por unos tacos, al cine o en su casa.", dibujo: "taco" },
    { id: "platica", label: "Su plática", pregunta: "¿Platican de cómo van?", texto: "Un rato tranquilo para decir qué salió bien y qué necesita cada quien.", dibujo: "globos" },
  ],
  opciones: RESPUESTAS,
  nota: "Si todavía no, está bien: es una idea para probar. {pareja} verá tus respuestas cuando terminen los dos.",
  boton: "Continuar",
  lista: r => SEMANA.ratos.every(x => !!r.semana?.[x.id]),
  pendiente: r => (SEMANA.ratos.some(x => r.semana?.[x.id]) ? "Te falta 1 pregunta" : "Contesta las 2 preguntas"), // APROBADO 25 dic 2026
  siguiente: "favorito",
};

export const FAVORITO = {
  tipo: "favorito",
  pieza: "favorito",
  titulo: "¿Qué gesto te llena más?",
  subtitulo: "Elige el que más te gusta recibir. {pareja} lo verá cuando terminen los dos, y tú verás el suyo.",
  // Los mismos ids de la versión anterior: alguien de la pareja pudo haberla terminado antes
  opciones: [
    { id: "mi_dia", label: "Que me pregunten cómo me fue", color: "amarillo", dibujo: "globo" },
    { id: "te_pienso", label: "Un mensaje de “pienso en ti”", color: "azul", dibujo: "celular" },
    { id: "reirnos", label: "Que nos riamos a gusto", color: "durazno", dibujo: "pandas" },
    { id: "gracias", label: "Que me den las gracias", color: "lila", dibujo: "corazon" },
  ],
  bandeja: "Así lo verá {pareja}",
  frase: "Me llena {gesto}",
  vacio: "Toca el que más te guste", // Antes de elegir
  escribir: "+ Escribir otro",
  cambiar: "Cambiar lo que escribí",
  placeholder: "Ej. que me canten",
  agregar: "Listo",
  max: 50,
  boton: "Continuar",
  lista: favoritoListo,
  siguiente: "gesto",
};

const GESTO = {
  tipo: "gesto",
  pieza: "gesto",
  titulo: "Elige tu hábito", // APROBADO 27 dic 2026
  subtitulos: {
    salir: "Uno solo y que sí puedas hacer. Marcamos la salida porque ahí les falta una estrella.",
    dia: "Uno solo y que sí puedas hacer. Marcamos el día porque ahí les falta una estrella.",
    volver: "Uno solo y que sí puedas hacer. Marcamos el regreso porque ahí les falta una estrella.",
    dormir: "Uno solo y que sí puedas hacer. Marcamos la noche porque ahí les falta una estrella.",
    ninguno: "Uno solo y que sí puedas hacer. Ya tienen las 4 estrellas del día: elige el momento que quieras cuidar.",
  },
  // `segun`: cómo queda el gesto en los momentos donde el de siempre no tendría sentido
  gestos: [
    { id: "contar", label: "Contarnos algo bueno del día", icon: "luna", color: "#dccdf5", dibujo: "luna",
      segun: { salir: "Preguntarle qué tiene hoy", dia: "Preguntarle cómo va su día", volver: "Preguntarle cómo le fue" } },
    { id: "pienso", label: "Mandarle un “pienso en ti”", icon: "sobre-corazon", color: "#f8cfe0", dibujo: "corazon", segun: { volver: "Decirle “qué gusto verte”" } },
    { id: "gracias", label: "Darle las gracias por algo", icon: "burbuja-corazon", color: "#fbdcc0", dibujo: "globo" },
  ],
  momentosTitulo: "¿En qué momento del día?",
  momentos: DIA.escenas.map(({ id, label }) => ({ id, label })),
  bandeja: "Así se verá en tu rutina",
  vacio: "Tu hábito", // Antes de elegir
  dias: `${DIAS} días`,
  nota: "Raíces es donde viven tus hábitos. Este solo lo ves tú. Si un día se te pasa, sigues al otro.",
  boton: "Ponerlo en mi rutina",
  lista: r => { const x = gestoElegido(GESTO, r); return !!x.gesto && !!x.momento; },
  pendiente: r => { const x = gestoElegido(GESTO, r); return primeraFalta([x.gesto, "Falta elegir el hábito"], [x.momento, "Falta elegir cuándo"]); }, // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, comparte las estrellas, da bambú y pone el gesto en la rutina
  siguiente: "final",
};
export const subtituloGesto = r => GESTO.subtitulos[momentoSugerido(r) || "ninguno"];

export const SEMILLA_REGLA = {
  id: "semilla9",
  caminoId: "lesson8", // conserva la parada vieja del Camino ("La regla de los 5 gestos al día")
  mundo: "cielo",
  bambu: 20,
  premiarSiYaLeida: true,
  caminoTitulo: "Gestos de diario", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["dia", "favorito", "gesto"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"
  retomar: retomarAnterior,

  // Se ven cuando los dos terminan. El gesto de su rutina es PRIVADO y nunca va aquí.
  compartir: ["estrellas", "gesto", "gestoPropio"],

  // Al abrirla ya terminada: el cielo de los dos.
  mochi: {
    titulo: "El cielo de los dos",
    tituloEspera: "Tu cielo está listo",
    esperando: "Verán el de los dos cuando {pareja} termine",
    falta: "Falta el cielo de {pareja}",
    abierto: "Así ve cada quien sus gestos de diario",
    llenaSuyo: "Lo que le llena a {pareja}",
    llenaTuyo: "Lo que te llena a ti",
    tu: "Tú",
    momentos: "Sus estrellas",
    distinto: "Donde no coincidan nadie está mal: platiquen cómo lo vive cada quien.",
    sinContestar: "Sin contestar",
    boton: "Volver al camino",
  },

  portada: { etiqueta: "Semilla no.8", titulo: "Gestos de diario", boton: "Empezar" }, // APROBADO 27 dic 2026

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "Gestos de diario", // APROBADO 27 dic 2026
      subtitulo: "Cosas pequeñas, todos los días: así también se cuida una relación.",
      bandeja: "¿De qué se trata?",
      texto: "Un “que te vaya bien” o un “¿cómo te fue?” parecen poca cosa. Repetidos, hacen que se sientan cerca.",
      pasosTitulo: "Hoy vas a…",
      pasos: ["Repasar su día", "Decir qué te llena", "Elegir un hábito diario"], // APROBADO 27 dic 2026
      duracion: "Unos 4 minutos. Tu pareja verá los momentos y el gesto que marques, cuando los dos terminen.", // APROBADO 25 dic 2026
      boton: "Empezar",
      siguiente: "dia",
    },
    dia: DIA,
    semana: SEMANA,
    favorito: FAVORITO,
    gesto: GESTO,
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla se ve el cielo de los dos
      titulo: "¡Mira su cielo!",
      subtitulo: "Las estrellas prendidas son gestos que ya tienen. La rosa es el que tú vas a empezar.",
      subtituloSinLuz: "Cada estrella es un gesto que pueden probar. La rosa es el que tú vas a empezar.", // Si todavía no hay ninguna prendida
      nuevo: "Tu hábito nuevo", // APROBADO 27 dic 2026
      yaEsta: "Ya está en tu rutina",
      nota: "Márcalo en Raíces, en la parte “Yo”. Cuando {pareja} termine su semilla, verán juntos el cielo de los dos.", // APROBADO 25 dic 2026: la primera frase
      yaTermino: "Hoy mismo puedes empezar. {pareja} ya terminó: abran su cielo desde el camino.",
      boton: "Ir a mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  // Lo que se guarda al terminar (sin undefined: Firestore no los acepta)
  resultado: (r = {}) => {
    const { gesto, momento } = gestoElegido(GESTO, r);
    return {
      estrellas: estrellasDe(r),
      gesto: r.favorito || null,
      gestoPropio: r.favorito === "propio" ? String(r.favoritoPropio || "").trim() : null,
      miGesto: gesto && momento ? { id: gesto.id, texto: gesto.label, detalle: momento.label, momento: momento.id } : null,
      completadaEn: new Date().toISOString(),
    };
  },

  // Al terminar, el gesto va a la rutina privada "Yo" por 14 días. No se le avisa a la pareja y no va a acuerdos.
  habitoYo: res => {
    const g = GESTO.gestos.find(x => x.id === res.miGesto?.id);
    return g ? { texto: res.miGesto.texto, detalle: res.miGesto.detalle, icon: g.icon, color: g.color, para: "yo", dias: DIAS, sinAcuerdo: true } : null;
  },
};
