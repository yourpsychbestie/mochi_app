// Semilla no.3 de la serie "Los 5 Lenguajes del Amor": "La cómoda de los detalles" (regalos).
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla3-todas.png
// PROPUESTO = texto escrito por Claude que no estaba en el diseño, pendiente de su revisión.
// Las `ayuda` son instrucciones para quien llega en ceros (pedidas y aprobadas por Johana el 24 dic 2026).
// La versión anterior está en semilla3Anterior.config.js (misiones que ya estaban en curso y la libreta de Perfil).
//
// Base: los "lenguajes del amor" tienen poco respaldo (Impett, Park y Muise, 2024), así que la lección no los usa como
// diagnóstico. Se apoya en sentir que tu pareja te entiende y te cuida (Reis), en que quien recibe un regalo no lo aprecia
// más solo por ser más caro (Flynn y Adams, 2009) y en planes con día concreto (Gollwitzer y Sheeran, 2006).
import { SERIE_LENGUAJES } from "./leccion1.config";
import { REGALOS_ANTERIOR } from "./semilla3Anterior.config";
import { pistasGuardadas, regaloElegido, textosRegalo, fraseTarjeta, fechaDeDia, cuandoEs, hoyClave, crearDetalle, moverDetalle } from "../logic/comoda";

const DIAS = 14;

// `mision`: cómo se lee en la rutina; `para`: cómo se lee en el final (si falta: "Una concha para Dani")
// PROPUESTO: las opciones de los cajones, menos las de "Lo que mencionó", y todas las `mision` menos "Darle su concha"
const PISTAS = {
  tipo: "pistas",
  pieza: "cajones",
  titulo: "¿Qué le gusta a {pareja}?",
  subtitulo: "Tus pistas solo las ves tú",
  abierto: "menciono",
  cajones: [
    { id: "antojos", label: "Sus antojos", pregunta: "¿Qué se le antoja?", idea: "sus antojos", opciones: [
      { id: "esquites", label: "Unos esquites", dibujo: "vaso", mision: "Invitarle unos esquites" },
      { id: "helado", label: "Un helado", dibujo: "helado", mision: "Invitarle un helado" },
      { id: "papitas", label: "Unas papitas", dibujo: "bolsa", mision: "Darle sus papitas" },
    ] },
    { id: "acabo", label: "Se le acabó", pregunta: "¿Qué se le acabó?", idea: "lo que se le acaba", opciones: [
      { id: "shampoo", label: "Su shampoo", dibujo: "frasco", mision: "Darle un shampoo nuevo" },
      { id: "crema", label: "Su crema", dibujo: "frasco", mision: "Darle una crema nueva" },
      { id: "cafe_casa", label: "Su café", dibujo: "taza", mision: "Darle más de su café" },
    ] },
    { id: "menciono", label: "Lo que mencionó", pregunta: "¿Qué ha mencionado?", idea: "lo que menciona", opciones: [
      { id: "concha", label: "Una concha", dibujo: "concha", mision: "Darle su concha" },
      { id: "cafe", label: "Café de olla", dibujo: "taza", mision: "Invitarle un café de olla" },
      { id: "libro", label: "Ese libro", dibujo: "libro", mision: "Darle ese libro" },
      { id: "tacos", label: "Ir por tacos", dibujo: "taco", mision: "Ir por tacos", para: "Unos tacos con {pareja}" },
    ] },
    { id: "gustos", label: "Sus gustos", pregunta: "¿Qué le gusta?", idea: "lo que le gusta", opciones: [
      { id: "flor", label: "Una flor", dibujo: "flor", mision: "Darle una flor" },
      { id: "playlist", label: "Una playlist", dibujo: "disco", mision: "Armarle una playlist" },
      { id: "dulce", label: "Un dulce", dibujo: "bolsa", mision: "Darle un dulce" },
    ] },
    // Los recuerdos no se regalan: llenan la tarjetita
    { id: "recuerdos", label: "Recuerdos", pregunta: "¿Qué recuerdan juntos?", idea: "lo que recuerdan juntos", recuerdos: true, opciones: [
      { id: "primer_cafe", label: "Nuestro primer café", dibujo: "taza" },
      { id: "viaje", label: "Ese viaje", dibujo: "foto" },
      { id: "cancion", label: "Nuestra canción", dibujo: "disco" },
    ] },
  ],
  ayuda: "Toca un cajón y guarda lo que recuerdes. Caben 3 en cada uno.",
  otro: "+ Escribir otra",
  placeholder: "Le gusta…", // PROPUESTO
  agregar: "Guardar", // PROPUESTO
  boton: "Guardar mis pistas",
  lista: r => (r.pistas || []).length > 0,
  siguiente: "juego",
};

const ENVUELVE = {
  tipo: "envuelve",
  pieza: "envuelve",
  titulo: "Envuelve tu detalle",
  subtitulo: "Es para planearlo. Tu pareja no ve nada.", // APROBADO 27 dic 2026
  queTitulo: "¿Qué le das?",
  ayuda: "Elige una de tus pistas o algo que no cuesta.",
  siempre: [
    { id: "notita", label: "Una notita", dibujo: "nota", mision: "Darle una notita" },
    { id: "a_mano", label: "Algo hecho a mano", dibujo: "corazon", mision: "Hacerle algo a mano" }, // PROPUESTO
  ],
  papelTitulo: "Elige el papel",
  papeles: [
    { id: "amarillo", label: "Amarillo con corazones", color: "#FBE08A", patron: "corazones" },
    { id: "azul", label: "Azul con bolitas", color: "#A9D3EE", patron: "bolitas" },
    { id: "lila", label: "Lila con rayas", color: "#C9B3EC", patron: "rayas" },
    { id: "verde", label: "Verde con corazones", color: "#B5D6A4", patron: "corazones" },
    { id: "naranja", label: "Naranja con bolitas", color: "#F9B27C", patron: "bolitas" },
  ],
  tarjetaTitulo: "Tu tarjetita",
  tarjetaAyuda: "Escribe por qué lo elegiste. Tú se lo dices o se lo copias en un papelito.",
  tarjetaInicio: "Lo vi y me acordé de…",
  tarjetaPlaceholder: "nuestro primer café",
  para: "Para {pareja}",
  boton: "Ya está envuelto",
  lista: r => !!regaloElegido(PISTAS, ENVUELVE, r),
  pendiente: () => "Falta elegir qué le das", // APROBADO 25 dic 2026
  siguiente: "frenos",
};

const CUANDO = {
  tipo: "cuando",
  pieza: "cuando",
  titulo: "¿Cuándo se lo das?",
  subtitulo: "Toca un día de tu semana",
  semana: "Esta semana",
  proxima: "La próxima semana", // PROPUESTO: si ese día de esta semana ya pasó
  dias: [["L", "Lunes"], ["M", "Martes"], ["M", "Miércoles"], ["J", "Jueves"], ["V", "Viernes"], ["S", "Sábado"], ["D", "Domingo"]],
  presupuestoTitulo: "¿Con cuánto?",
  presupuestos: [{ id: "nada", label: "Sin gastar" }, { id: "poquito", label: "Poquito" }, { id: "especial", label: "Algo especial" }],
  bandeja: "Así se verá en tu rutina",
  ayuda: "Cada noche guardas una pista. El día que elegiste le das su detalle.",
  nota: "Solo tú lo ves. Será sorpresa.",
  boton: "Ponerlo en mi rutina",
  lista: r => typeof r.dia === "number",
  pendiente: () => "Falta elegir el día", // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, da bambú y pone las dos misiones en la rutina
  siguiente: "final",
};

const fechaElegida = r => fechaDeDia(r.dia ?? 0, hoyClave());

export const SEMILLA_REGALOS = {
  id: "semilla3",
  serie: SERIE_LENGUAJES.id,
  mundo: "comoda",
  caminoTitulo: "Dar detalles", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["pistas", "envuelve", "frenos"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 3"

  portada: { etiqueta: "Semilla no.3", titulo: "La cómoda de los detalles", boton: "Empezar" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "La cómoda de los detalles",
      subtitulo: "Un buen detalle empieza por escuchar",
      ayuda: "Guarda lo que le gusta a {pareja} y prepárale una sorpresa. No tienes que gastar.",
      bandeja: "Hoy vas a…",
      pasos: ["Guardar pistas de lo que le gusta", "Preparar un detalle", "Elegir qué día dárselo"], // APROBADO 27 dic 2026
      duracion: "Unos 5 minutos. Después guardas una pista cada noche, por 14 días. Solo tú lo ves.", // APROBADO 27 dic 2026
      boton: "Empezar",
      siguiente: "pistas",
    },
    pistas: PISTAS,

    // No hay respuesta mala: `otra` es lo que se dice cuando prefiere la que no es `correcta`
    juego: {
      tipo: "escenas",
      pieza: "juego",
      campo: "juego",
      titulo: "¿Cuál llega más?",
      subtitulo: "Toca el detalle que más te gustaría recibir",
      escenas: [
        { id: "atencion", correcta: "b", opciones: [{ id: "a", dibujo: "perfume", label: "Un perfume caro comprado de prisa" }, { id: "b", dibujo: "concha", label: "La concha que se le antojó" }],
          clave: "Se nota que pusiste atención", porque: "Eso suele pesar más que el precio",
          otra: { clave: "También se vale", porque: "Llega más si viste que lo quería" } }, // PROPUESTO
        // PROPUESTO: rondas 2 y 3
        { id: "gustos", correcta: "a", opciones: [{ id: "a", dibujo: "taza", label: "Un café como le gusta" }, { id: "b", dibujo: "flor", label: "Flores porque tocaba" }],
          clave: "Conoces sus gustos", porque: "Saber cómo lo toma ya es un detalle",
          otra: { clave: "Las flores también lucen", porque: "Llegan más si son sus favoritas" } },
        { id: "palabras", correcta: "b", opciones: [{ id: "a", dibujo: "tarjeta", label: "Una tarjeta ya escrita" }, { id: "b", dibujo: "nota", label: "Dos líneas de tu letra" }],
          clave: "Tiene algo tuyo", porque: "Dos líneas bastan para decir por qué",
          otra: { clave: "También cuenta", porque: "Agrégale una línea tuya y llega más" } },
      ],
      boton: "Siguiente",
      siguiente: "envuelve",
    },
    envuelve: ENVUELVE,

    frenos: {
      tipo: "frenos",
      pieza: "frenos",
      titulo: "¿Qué te frena?",
      subtitulo: "Abre un cajón y mira qué hay adentro",
      ayuda: "Toca lo que te detiene para dar un detalle. Puedes abrir varios.",
      // PROPUESTO: los consejos, menos el de "No tengo dinero"
      opciones: [
        { id: "dinero", label: "No tengo dinero", tip: "Una notita hecha por ti también cuenta", presupuesto: "nada" },
        { id: "olvido", label: "Se me olvida", tip: "Ahorita eliges un día y queda en tu rutina" },
        { id: "gusto", label: "¿Y si no le gusta?", tip: "Empieza por algo que ya mencionó" },
        { id: "ideas", label: "No sé qué darle", tip: "Guarda una pista cada noche y ahí sale la idea" },
        { id: "otra", label: "Otra cosa", tip: "Empieza chiquito. No tiene que salir perfecto" },
      ],
      panda: "Lo pequeño también se siente",
      boton: "Continuar",
      saltar: "Nada, me sale fácil", // PROPUESTO
      saltarSoloAntes: true,
      campo: "frenos",
      valorSaltar: [],
      lista: r => (r.frenos || []).length > 0,
      siguiente: "cuando",
    },
    cuando: CUANDO,

    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla empieza desde la portada
      titulo: "¡Tu cómoda está llena!",
      subtitulo: r => `${cuandoEs(fechaElegida(r), hoyClave()).replace("Este ", "El ")} toca darle su detalle`,
      nota: "{pareja} no sabrá nada hasta que se lo des",
      ayuda: "Tu misión y tu hábito están en Raíces, en la parte “Nosotros”. Solo salen en tu teléfono.", // APROBADO 27 dic 2026: el detalle es de una vez y las pistas son cada noche
      boton: "Ir a mi rutina",
      irA: "rutina",
      siguiente: null,
    },
  },

  // Registro privado de la semilla (progress/{uid}); nada de esto llega a la pareja
  resultado: r => {
    const regalo = regaloElegido(PISTAS, ENVUELVE, r);
    return {
      pistas: pistasGuardadas(PISTAS, r).map(x => ({ cajon: x.cajon, texto: x.label })),
      detalle: regalo?.label || null,
      mision: regalo && textosRegalo(regalo).mision,
      papel: r.papel || ENVUELVE.papeles[0].id,
      tarjeta: fraseTarjeta(PISTAS, r),
      frenos: r.frenos || [],
      presupuesto: r.presupuesto || null,
      dia: fechaElegida(r),
      completadaEn: new Date().toISOString(),
    };
  },
  // Se suman a "Mi libreta de regalos" (Perfil), privada; se lee y se edita ahí con su pantalla de siempre
  libretaDePistas: REGALOS_ANTERIOR.libreta,

  // 1) Hábito de 14 días en la rutina "Nosotros", solo en el teléfono de quien la hizo. Al tocarlo se abre la cómoda
  reto: {
    rutina: true,
    diario: true,
    tipo: "pistas",
    texto: "Guardar una pista de {pareja}",
    dias: DIAS,
    desdeManana: true,
    datos: () => ({ ideas: PISTAS.cajones.map(c => c.idea), ideasDesde: new Date().toISOString() }),
    detalles: () => ["Cada noche", `${DIAS} días`],
    idea: "Hoy fíjate en", // PROPUESTO
    // La cómoda de cada noche (PROPUESTO)
    pista: { ...PISTAS, titulo: "¿Qué notaste hoy?", ayuda: "Guarda algo que mencionó, se le antojó o le gustó.", boton: "Guardar mi pista", saltar: "Hoy no noté nada" },
  },
  // Al terminar los 14 días (PROPUESTO)
  checkinRutina: { titulo: "¡14 días guardando pistas!", pregunta: "¿Le sigues?", seguir: "Sí, 14 días más", boton: "Ya me sale solo" },

  // 2) El detalle, para el día que eligió. También privado
  mision: {
    tipo: "detalle",
    crear: (res, ahora) => crearDetalle({ tipo: "detalle", texto: res.mision, tarjeta: res.tarjeta, presupuesto: res.presupuesto, fecha: res.dia, ahora }),
    detalles: (r, hoy) => [cuandoEs(r.dia, hoy), "tu misión", CUANDO.presupuestos.find(x => x.id === r.presupuesto)?.label.toLowerCase()],
    tarjeta: "Tarjetita", // PROPUESTO
    mover: moverDetalle,
    // PROPUESTO
    checkin: {
      titulo: "¿Ya le diste su detalle?",
      si: "Sí, se lo di",
      no: "Todavía no",
      noPude: "Está bien, hay semanas así.",
      reprogramar: { titulo: "¿Lo pasamos a otro día?", opciones: [{ id: "hoy", label: "Hoy" }, { id: "manana", label: "Mañana" }, { id: "este_fin", label: "Este fin" }] },
    },
  },
};
