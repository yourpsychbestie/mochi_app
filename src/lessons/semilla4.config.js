// Semilla no.4 de la serie "Los 5 Lenguajes del Amor": "La casita de las ayudas" (actos de servicio).
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla4-todas.png
// PROPUESTO = texto escrito por Claude que no estaba en el diseño, pendiente de su revisión.
// La versión anterior está en semilla4Anterior.config.js (solo para lo que ya estaba en curso).
//
// Base: apoyo que responde a lo que el otro necesita (Reis), carga mental: anticipar, decidir y dar seguimiento
// (Daminger), percepción de justicia en el reparto (Carlson) y planes "cuando pase X, yo hago Y" (Gollwitzer).
import { SERIE_LENGUAJES } from "./leccion1.config";
import { nombreO } from "../logic/jacaranda";
import { elegidas, encargo, encargoListo, cuandoEmpieza, reparto, retomarAnterior } from "../logic/casita";
import { primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;

const CUARTOS = {
  tipo: "cuartos",
  pieza: "cuartos",
  titulo: "¿Qué ayuda te gusta recibir?", // Aprobado por Johana, 24 dic 2026
  subtitulo: "Toca lo que te aligera el día. Cada ayuda prende una luz.",
  campo: "ayudas",
  propias: "ayudasPropias",
  max: 10,
  cuartos: [
    { id: "cocinar", label: "Cocinar" },
    { id: "super", label: "Hacer el súper" },
    { id: "pendiente", label: "Un pendiente" },
    { id: "cuidarme", label: "Cuidarme" },
  ],
  bandeja: "También me ayuda…",
  opciones: [
    { id: "pasar", label: "Pasar por mí" },
    { id: "limpiar", label: "Limpiar" },
    { id: "arreglar", label: "Arreglar algo" },
    { id: "sin_pedir", label: "Ayudarme sin pedirlo" },
  ],
  otro: "+ Escribir otra",
  placeholder: "Me ayuda que…", // PROPUESTO
  agregar: "Prender", // PROPUESTO
  boton: "Continuar",
  lista: r => elegidas(CUARTOS, r).length > 0,
  siguiente: "mochila",
};

const MOCHILA = {
  tipo: "mochila",
  pieza: "mochila",
  titulo: "¿Qué le pesa a {pareja}?", // Aprobado por Johana, 24 dic 2026
  subtitulo: "Ahora piensa en su día y toca lo que crees que trae cargando. Solo lo ves tú.",
  campo: "carga",
  propias: "cargaPropias",
  max: 6,
  bandejaVacia: "¿Qué trae?", // PROPUESTO: mientras no elige nada
  bandeja: "¿Qué más trae?",
  opciones: [
    { id: "trabajo", label: "Mucho trabajo" },
    { id: "sueno", label: "Poco sueño" },
    { id: "trafico", label: "El tráfico" },
    { id: "dinero", label: "Dinero" },
    { id: "escuela", label: "La escuela" },
    { id: "familia", label: "Su familia" },
    { id: "no_se", label: "No sé, le pregunto", sola: true },
  ],
  pregunta: "¿Qué traes hoy?", // PROPUESTO: lo que dice el panda con "No sé, le pregunto"
  otro: "+ Escribir otra",
  placeholder: "Le pesa…", // PROPUESTO
  agregar: "Listo",
  nota: "Si no sabes, preguntar ya es ayudar",
  boton: "Continuar",
  lista: r => elegidas(MOCHILA, r).length > 0,
  siguiente: "tarjetas",
};

const TARJETAS = {
  tipo: "tarjetas",
  pieza: "tarjetas",
  titulo: "Lo que no se ve",
  subtitulo: "Cada tarea tiene una parte que casi nadie nota. Voltea las tarjetas para verla.", // Aprobado por Johana, 24 dic 2026
  voltear: "Toca para voltear",
  tarjetas: [
    { id: "trastes", label: "Lavar los trastes", atras: "Notar que ya no hay jabón", mueble: "fregadero" },
    { id: "cocinar", label: "Cocinar", atras: "Pensar qué se va a comer", mueble: "estufa" }, // PROPUESTO: atrás
    { id: "cita", label: "Ir a una cita", atras: "Agendarla y recordar la hora", mueble: "reloj" }, // PROPUESTO: atrás
    { id: "super", label: "Hacer el súper", atras: "Acordarse de qué falta", mueble: "frutas" },
  ],
  bandeja: "Pensar en todo también cansa",
  pregunta: "¿Quién trae más de esto en la cabeza?",
  opciones: [{ id: "yo", label: "Yo" }, { id: "pareja", label: "{pareja}" }, { id: "turnamos", label: "Nos turnamos" }],
  nota: "No se busca quién tiene la culpa",
  boton: "Continuar",
  lista: r => !!r.enLaCabeza,
  pendiente: () => "Contesta la pregunta", // APROBADO 25 dic 2026
  siguiente: "balanza",
};

const BALANZA = {
  tipo: "balanza",
  pieza: "balanza",
  titulo: "¿Cómo se reparten las tareas?", // Aprobado por Johana, 24 dic 2026
  subtitulo: "Mueve el corazón hacia quien sientes que hace más",
  yo: "Yo",
  escala: ["Hago más", "Parejo", "{pareja} hace más"],
  bandeja: "¿Qué te gustaría?",
  // PROPUESTO: la pista que sale al elegir cada una
  opciones: [
    { id: "asi", label: "Así me gusta", pista: "Díselo hoy. Lo que funciona también se agradece" },
    { id: "soltar", label: "Hacer menos", pista: "Pide una sola cosa y di cuándo la necesitas" },
    { id: "encargarme", label: "Encargarme de algo", pista: "En el siguiente paso eliges de qué" },
    { id: "platicarlo", label: "Platicarlo", pista: "Busquen un rato tranquilo, no a media discusión" },
  ],
  nota: "Es una foto de hoy. Solo la ves tú.",
  boton: "Continuar",
  lista: r => !!r.deseo,
  pendiente: () => "Elige qué te gustaría", // APROBADO 25 dic 2026
  siguiente: "encargo",
};

const ENCARGO = {
  tipo: "encargo",
  pieza: "encargo",
  titulo: "Yo me encargo",
  subtitulo: "Ahora te toca a ti: elige cuándo y de qué te encargas", // Aprobado por Johana, 24 dic 2026
  vacioCuando: "un momento", // PROPUESTO
  vacioAyuda: "una ayuda", // PROPUESTO
  claro: "Si lo dejas claro, es más fácil cumplirlo",
  cuandoTitulo: "¿Cuándo?",
  // `hasta`: hora en que ese momento de hoy ya pasó y empieza mañana
  cuandos: [
    { id: "despertar", label: "Al despertar", frase: "me despierte", hasta: 10 }, // PROPUESTO: frase
    { id: "cenar", label: "Al cenar", frase: "termine de cenar", hasta: 21 },
    { id: "salir", label: "Al salir", frase: "vaya de salida", hasta: 18 }, // PROPUESTO: frase
  ],
  ayudaTitulo: "¿De qué te encargas?",
  // `frase` sigue a "yo…"; `habito` es el nombre en la rutina; `encargo` sigue a "Yo me encargo…"
  // PROPUESTO: todo menos lo de los trastes. El súper y el pendiente son en chiquito porque se repiten 14 días
  opciones: [
    { id: "pedir", label: "Pedir ayuda", frase: "pido ayuda con algo", habito: "Pedir ayuda con algo", encargo: "de pedir ayuda", icon: "manos-juntas", siCarga: true },
    { id: "trastes", label: "Los trastes", frase: "lavo los trastes", habito: "Lavar los trastes", encargo: "de los trastes", icon: "platos", mueble: "fregadero" },
    { id: "pasar", label: "Pasar por {pareja}", frase: "paso por {pareja}", habito: "Pasar por {pareja}", encargo: "de pasar por {pareja}", icon: "caminar", mueble: "reloj" },
    { id: "super", label: "El súper", frase: "reviso qué falta del súper", habito: "Revisar qué falta del súper", encargo: "del súper", icon: "canasta", mueble: "frutas" },
    { id: "pendiente", label: "Un pendiente", frase: "avanzo un pendiente", habito: "Avanzar un pendiente", encargo: "de un pendiente", icon: "estrella", mueble: "comoda" },
  ],
  otro: "+ Escribir otra",
  placeholder: "Sacar la basura", // PROPUESTO
  agregar: "Listo",
  nota: "Escoge algo chiquito que sí puedas hacer",
  boton: "Yo me encargo",
  lista: r => encargoListo(ENCARGO, r),
  pendiente: r => { const x = encargo(ENCARGO, r); return primeraFalta([x.cuando, "Falta elegir cuándo"], [x.ayuda, "Falta elegir la ayuda"]); }, // APROBADO 25 dic 2026
  siguiente: "rutina",
};

const NOSOTROS = { texto: "¿Con qué te ayudo hoy?", detalle: "Pregúntense una vez al día" };

export const SEMILLA_SERVICIO = {
  id: "semilla4",
  serie: SERIE_LENGUAJES.id,
  mundo: "casita",
  caminoTitulo: "Ayudarse en casa", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  retomar: retomarAnterior,

  portada: { etiqueta: "Semilla no.4", titulo: "La casita de las ayudas", boton: "Empezar" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "La casita de las ayudas",
      subtitulo: "Descubre qué ayuda necesita cada quien y elige una para {pareja}", // Aprobado por Johana, 24 dic 2026
      ayuda: "Ayudarse con lo de diario hace que nadie cargue con todo.",
      prender: "Prender la luz de la cocina", // PROPUESTO: solo lo lee el lector de pantalla
      bandeja: "Hoy vas a…",
      pasos: ["Di qué ayuda te gusta recibir", "Piensa qué le pesa a {pareja}", "Elige de qué te encargas tú"],
      duracion: "Unos 5 minutos. Tus respuestas solo las ves tú.",
      boton: "Empezar",
      siguiente: "cuartos",
    },
    cuartos: CUARTOS,
    mochila: MOCHILA,
    tarjetas: TARJETAS,
    balanza: BALANZA,
    encargo: ENCARGO,
    rutina: {
      tipo: "a_la_rutina",
      pieza: "rutina",
      titulo: "Así se verá en tu rutina",
      subtitulo: `Pruébalo ${DIAS} días`,
      dias: DIAS,
      yo: "Yo",
      yoNota: "Solo lo ves tú",
      nosotros: "Nosotros",
      nosotrosNota: "Si quieren",
      // PROPUESTO: el botón para sumarlo. Sin tocarlo, a la pareja no le llega nada
      sumar: "Sumarlo para los dos",
      sumado: "También va a su rutina",
      sinPareja: "Por ahora solo queda en tu rutina", // PROPUESTO: cuando todavía no se vinculan
      despues: `Después de ${DIAS} días eligen`,
      opcionesDespues: ["Se queda", "Ya cumplió"],
      despuesNota: "Las dos opciones están bien",
      boton: "Ponerlo en mi rutina",
      lista: r => encargoListo(ENCARGO, r),
      completa: true, // aquí termina la semilla: guarda, da bambú y pone la ayuda en la rutina
      siguiente: "final",
    },
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla empieza desde la portada
      titulo: "¡Casita encendida!",
      subtitulo: "Así se siente cuando alguien te aligera el día",
      empieza: r => cuandoEmpieza(encargo(ENCARGO, r).cuando || ENCARGO.cuandos[1]),
      nota: "Cuando lo hagas, márcalo en Raíces, en la parte “Yo”. Son 14 días.", // APROBADO 25 dic 2026: antes "Mañana la casita te espera en tu rutina"
      boton: "Ir a mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  // Registro privado de la semilla (progress/{uid}); nada de esto le llega a la pareja
  resultado: (r, { nombrePareja } = {}) => {
    const { cuando, ayuda } = encargo(ENCARGO, r);
    return {
      ayudas: elegidas(CUARTOS, r).map(x => x.label),
      carga: elegidas(MOCHILA, r).map(x => x.label),
      enLaCabeza: r.enLaCabeza || null,
      reparto: reparto(r),
      deseo: r.deseo || null,
      encargo: (ayuda?.habito || "").replace("{pareja}", nombreO(nombrePareja)),
      icono: ayuda?.icon || "casa",
      cuando: cuando ? `Cuando ${cuando.frase}` : "",
      conPareja: !!r.conPareja,
      completadaEn: new Date().toISOString(),
    };
  },

  nosotros: NOSOTROS,
  // Los dos van a la rutina, nunca a acuerdos: al vencer se quedan o se sueltan (`sinAcuerdo`).
  // "Yo": la ayuda que eligió, privada
  habitoYo: res => ({ texto: res.encargo, detalle: res.cuando, icon: res.icono, color: "#f8cfe0", dias: DIAS, sinAcuerdo: true }),
  // "Nosotros", solo si lo sumó: la misma pregunta para los dos, sin nada de lo que contestó
  habito: res => (res.conPareja ? {
    ...NOSOTROS,
    icon: "manos-juntas",
    color: "#cfe8da",
    para: "juntos",
    dias: DIAS,
    sinAcuerdo: true,
    sinToast: true, // la pantalla final ya lo dice
    aviso: "{nombre} sumó a su rutina: ¿Con qué te ayudo hoy?", // PROPUESTO: aviso a la pareja
  } : null),
};
