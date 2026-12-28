// Semilla no.2 de la serie "Los 5 Lenguajes del Amor": "El fuerte de cobijas" (tiempo de calidad).
// Diseño aprobado por Johana el 23 dic 2026: prototipos/semillas/semilla2-todas.png
// PROPUESTO = texto escrito por Claude que no estaba en el diseño, pendiente de su revisión.
// La versión anterior está en semilla2Anterior.config.js (solo para planes que ya estaban en curso).
//
// Base: atención compartida y respuesta a lo que el otro cuenta (Reis; Gottman), interrupciones por el celular
// en la pareja (McDaniel y Coyne; Roberts y David) y planes "si pasa X, entonces Y" (Gollwitzer).
import { SERIE_LENGUAJES } from "./leccion1.config";
import { cojinesElegidos, celsDormidos, lugarElegido, planRescate, ratito, ratitoListo, detalleRatito, cuandoEstrenan, retomarAnterior } from "../logic/fuerte";
import { primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;

const COJINES = {
  tipo: "cojines",
  pieza: "cojines",
  titulo: "¿Qué te gusta hacer en pareja?", // Aprobado por Johana, 24 dic 2026
  subtitulo: "Cada cosa que elijas es un cojín para su fuerte",
  bandeja: "Toca un cojín para meterlo",
  lleno: "Su fuerte ya está lleno", // PROPUESTO
  opciones: [
    { id: "platicar", label: "Platicar" },
    { id: "bailar", label: "Bailar" },
    { id: "caminar", label: "Caminar" },
    // En el ratito solo puede ser "Al cenar" (PROPUESTO: "Cenar juntos")
    { id: "cenar", label: "Cenar", soloCuando: "cenar", enPlan: "Cenar juntos" },
    { id: "juego", label: "Un juego" },
    { id: "serie", label: "Ver una serie" },
    { id: "musica", label: "Oír música" },
  ],
  otro: "+ Escribir otro",
  placeholder: "Un ratito para…", // PROPUESTO
  agregar: "Meter", // PROPUESTO
  boton: "Continuar",
  lista: r => cojinesElegidos(COJINES, r).length > 0,
  siguiente: "juego",
};

const CELULARES = {
  tipo: "celulares",
  pieza: "celulares",
  titulo: "A dormir, celulares",
  subtitulo: "Su ratito es sin celular. Toca cada uno para guardarlo.", // Aprobado por Johana, 24 dic 2026
  cels: [{ id: "rosa", label: "Arropar el cel rosa" }, { id: "azul", label: "Arropar el cel azul" }],
  bandeja: "¿Dónde los van a guardar?",
  lugares: [{ id: "canasta", label: "En la canasta" }, { id: "cuarto", label: "Otro cuarto" }],
  otro: "+ Otro lugar",
  placeholder: "En el cajón", // PROPUESTO
  agregar: "Listo",
  nota: "¿Viven lejos? Dejen solo la videollamada",
  boton: "Buenas noches, cel",
  lista: r => celsDormidos(CELULARES, r),
  pendiente: () => "Guarda los dos celulares", // APROBADO 25 dic 2026
  siguiente: "frenos",
};

const FRENOS = {
  tipo: "frenos",
  pieza: "frenos",
  titulo: "¿Qué les quita tiempo juntos?", // Aprobado por Johana, 24 dic 2026
  subtitulo: "Toca lo que más les pasa y te damos un plan",
  bandeja: "Su plan para ese día",
  vacio: "Elige arriba qué les pasa y aquí sale su plan", // PROPUESTO
  // PROPUESTO: los planes, menos el de Cansancio
  opciones: [
    { id: "cansancio", label: "Cansancio", si: "Si llegan sin energía…", entonces: "entonces se acuestan a oír 3 canciones" },
    { id: "horarios", label: "Horarios", si: "Si hoy no coinciden…", entonces: "entonces se mandan un audio contándose el día" },
    { id: "dinero", label: "Dinero", si: "Si no hay para salir…", entonces: "entonces caminan 10 minutos y platican" },
    { id: "familia", label: "La familia", si: "Si hay gente en casa…", entonces: "entonces salen un ratito a tomar aire" },
    { id: "celular", label: "El celular", si: "Si suena el cel…", entonces: "entonces lo ven hasta que acabe su ratito" },
    { id: "ideas", label: "Sin ideas", si: "Si no saben qué hacer…", entonces: "entonces eligen un cojín de su fuerte" },
  ],
  planOtro: { si: "Si se atraviesa “{freno}”…", entonces: "entonces lo hacen de 5 minutos" },
  nota: "Un plan chiquito es más fácil de cumplir",
  otro: "+ Otra cosa",
  placeholder: "Nos quita tiempo…", // PROPUESTO
  agregar: "Listo",
  boton: "Continuar",
  saltar: "Nada, nos sale fácil", // PROPUESTO
  saltarSoloAntes: true,
  campo: "freno",
  lista: r => !!planRescate(FRENOS, r),
  siguiente: "ratito",
};

const RATITO = {
  tipo: "ratito",
  pieza: "ratito",
  titulo: "Arma su ratito",
  subtitulo: "Elige una opción de cada fila. Lo van a probar 14 días.", // Aprobado por Johana, 24 dic 2026
  queTitulo: "¿Qué?",
  cuandoTitulo: "¿Cuándo?",
  cuantoTitulo: "¿Cuánto?",
  // `hasta`: hora en que ese momento de hoy ya pasó y se estrena mañana
  cuandos: [
    { id: "manana", label: "En la mañana", hasta: 10, manana: "temprano" },
    { id: "cenar", label: "Al cenar", hasta: 21 },
    { id: "noche", label: "En la noche", hasta: 24 },
  ],
  cuantos: [{ id: "10", label: "10 min" }, { id: "20", label: "20 min" }, { id: "30", label: "30 min" }],
  bandeja: "Así se verá en su rutina",
  dias: `${DIAS} días`,
  nota: "También la verá tu pareja, en Nosotros",
  notaSinPareja: "Por ahora solo queda en tu rutina", // PROPUESTO: cuando todavía no se vinculan
  boton: "Ponerlo en la rutina",
  lista: r => ratitoListo(COJINES, RATITO, r),
  pendiente: r => { const x = ratito(COJINES, RATITO, r); return primeraFalta([x.que, "Falta elegir qué"], [x.cuando, "Falta elegir cuándo"]); }, // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, da bambú y pone el hábito en la rutina
  siguiente: "final",
};

const elRatito = r => ratito(COJINES, RATITO, r);

export const SEMILLA_TIEMPO = {
  id: "semilla2",
  serie: SERIE_LENGUAJES.id,
  mundo: "fuerte",
  caminoTitulo: "Tiempo sin celular", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["cojines", "celulares", "ratito"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"
  retomar: retomarAnterior,

  portada: { etiqueta: "Semilla no.2", titulo: "El fuerte de cobijas", boton: "Empezar" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "El fuerte de cobijas",
      subtitulo: "Planea mínimo 10 minutos al día con {pareja}, sin celular", // Aprobado por Johana, 24 dic 2026
      ayuda: "Van a armar un refugio para estar sin celular y ponerse atención.", // APROBADO 27 dic 2026
      bandeja: "Hoy vas a…",
      pasos: ["Elegir qué te gusta hacer en pareja", "Decidir dónde guardar los celulares", "Armar su ratito: qué, cuándo y cuánto"], // APROBADO 27 dic 2026
      duracion: "Unos 5 minutos. {pareja} solo verá el plan.",
      boton: "Empezar",
      siguiente: "cojines",
    },
    cojines: COJINES,
    juego: {
      tipo: "escenas",
      pieza: "juego",
      campo: "juego",
      titulo: "¿Juntos o solo cerca?",
      subtitulo: "Toca la escena donde sí se ponen atención",
      escenas: [
        { id: "cel", correcta: "b", opciones: [{ id: "a", dibujo: "cel", label: "Cada quien en su cel" }, { id: "b", dibujo: "platica", label: "Se cuentan su día" }],
          clave: "Estar presente es mirarse", porque: "No hacen falta horas. Diez minutos con toda tu atención cuentan mucho." },
        // PROPUESTO: rondas 2 y 3
        { id: "serie", correcta: "a", opciones: [{ id: "a", dibujo: "tele_platica", label: "Comentan la serie" }, { id: "b", dibujo: "tele_cel", label: "La serie de fondo" }],
          clave: "Compartir es comentarlo", porque: "Ver algo juntos une más cuando se ríen o lo platican." },
        { id: "lejos", correcta: "b", opciones: [{ id: "a", dibujo: "llamada_cel", label: "En llamada, viendo otra cosa" }, { id: "b", dibujo: "llamada", label: "Diez minutos de pura llamada" }],
          clave: "De lejos también se puede", porque: "Lo que acerca es la atención, no la distancia." },
      ],
      boton: "Siguiente",
      siguiente: "celulares",
    },
    celulares: CELULARES,
    frenos: FRENOS,
    ratito: RATITO,
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla empieza desde la portada
      titulo: "¡Su fuerte está listo!",
      subtitulo: r => cuandoEstrenan(elRatito(r).cuando || RATITO.cuandos[1]),
      cojines: r => { const x = elRatito(r); return [x.que?.label, x.cuanto?.label, x.cuando?.label].filter(Boolean); },
      yaEsta: "Ya está en Raíces, en la parte “Nosotros”", // APROBADO 25 dic 2026: antes "en su rutina de Nosotros", igual que la pestaña del menú
      nota: `${DIAS} días para probarlo, a su ritmo`,
      boton: "Ir a la rutina",
      irA: "rutina",
      siguiente: null,
    },
  },

  // Registro privado de la semilla (progress/{uid}): los cojines y lo que los frena no le llegan a la pareja
  resultado: r => ({
    cojines: cojinesElegidos(COJINES, r).map(x => x.label),
    lugarCels: lugarElegido(CELULARES, r) === "otro" ? r.lugarOtro : CELULARES.lugares.find(x => x.id === lugarElegido(CELULARES, r))?.label,
    freno: r.freno === "otro" ? r.frenoOtro : r.freno || null,
    rescate: planRescate(FRENOS, r),
    ratito: detalleRatito(elRatito(r)),
    completadaEn: new Date().toISOString(),
  }),

  textoHabito: "Nuestro ratito sin cel",
  // Al terminar va a la rutina "Nosotros" de los dos por 14 días. Solo viaja el ratito (qué, cuándo y cuánto).
  habito: res => ({
    texto: SEMILLA_TIEMPO.textoHabito,
    detalle: res.ratito,
    icon: "celular-tachado",
    color: "#f8cfe0",
    para: "juntos",
    dias: DIAS,
    sinToast: true, // la pantalla final ya lo dice
    sinAcuerdo: true, // al vencer se queda o se suelta; no se ofrece volverlo acuerdo
    aviso: "{nombre} armó un ratito sin cel para los dos", // PROPUESTO: aviso a la pareja
  }),
};
