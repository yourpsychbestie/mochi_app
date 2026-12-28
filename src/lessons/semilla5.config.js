// Semilla no.5 de la serie "Los 5 Lenguajes del Amor": "Nuestra cobija" (contacto físico).
// Diseño aprobado por Johana el 24 dic 2026: prototipos/semillas/semilla5-todas.png
// La gente llega en ceros: cada pantalla dice de qué va y qué hay que hacer (pedido de Johana, 24 dic 2026).
// PROPUESTO = texto escrito por Claude que no estaba en el diseño, pendiente de su revisión.
// La versión anterior está en semilla5Anterior.config.js (solo para misiones que ya estaban en curso).
//
// Enfoque: preferencias y consentimiento. Ninguna respuesta es "mejor" que otra y el gesto siempre es ofrecer o
// preguntar. Sin contadores, rachas ni metas de "más contacto".
// Base: contacto afectuoso y bienestar en la pareja (Jakubiak y Feeney), sentir que el otro responde a lo que
// necesitas (Reis) y planes "cuando pase X, hago Y" (Gollwitzer).
//
// Caminos según "Tu chimenea" (privada):
//   Me gusta así                  → gesto → final
//   Quisiera más / Quisiera menos → consejo → gesto → final
//   Es complicado                 → cierre con cuidado → fin (sin gesto en la rutina)
import { SERIE_LENGUAJES } from "./leccion1.config";
import { momentosCon, gestoElegido, detalleGesto, retomarAnterior, primerMomento } from "../logic/cobija";
import { primeraFalta } from "../logic/leccionFlow";

const DIAS = 14;

const caminoSegun = r =>
  r.comoSeSiente === "es_complicado" ? "cierre"
    : r.comoSeSiente === "me_gusta_asi" ? "gesto"
      : "consejo";

const PARCHES = {
  tipo: "parches",
  pieza: "parches",
  titulo: "¿Qué contacto te gusta?",
  subtitulo: "Cada parche es una forma de contacto. {pareja} verá los tuyos cuando terminen los dos.", // PROPUESTO: introducción e instrucciones
  bandeja: "Toca lo que te gusta, hasta 5",
  lleno: "¡Ya son 5! Toca uno en la cobija para quitarlo", // PROPUESTO
  campo: "contactoFavorito",
  modo: "checkbox",
  max: 5,
  // `corto`: cómo se parte en dos renglones dentro del parche
  opciones: [
    { id: "abrazos", label: "Abrazos" },
    { id: "mano", label: "Tomarnos de la mano", corto: "Tomarnos\nde la mano" },
    { id: "acurrucarnos", label: "Acurrucarnos" },
    { id: "besos", label: "Besos" },
    { id: "masajes", label: "Masajes" },
    { id: "cerca", label: "Sentarnos cerca", corto: "Sentarnos\ncerca" },
    { id: "pelo", label: "Caricias en el pelo", corto: "Caricias\nen el pelo" },
    // Excluyente: al marcarla se desmarcan las demás, y al marcar otra se desmarca ella
    { id: "poco_contacto", label: "Prefiero poco contacto", corto: "Prefiero\npoco contacto", excluyente: true },
  ],
  boton: "Continuar",
  lista: r => (r.contactoFavorito || []).length > 0,
  siguiente: "momentos",
};

const MOMENTOS = {
  tipo: "escenas",
  pieza: "momentos",
  campo: "momentos",
  titulo: "¿Una o dos cobijas?",
  subtitulo: "Imagina este momento con {pareja}. ¿Qué se te antoja?", // PROPUESTO: introducción e instrucciones
  // APROBADO 27 dic 2026: de 8 momentos quedaron estos 4. Los que se quitaron están en `momentosAntes`
  escenas: [
    { id: "publico", label: "En público", dibujo: "arbol" },
    { id: "dia_pesado", label: "Después de un día pesado", dibujo: "nube" },
    { id: "enojo", label: "Cuando me enojo", dibujo: "rayo" },
    { id: "antes_dormir", label: "Antes de dormir", dibujo: "luna" },
  ],
  una: "Una para los dos",
  unaQuiere: "Quiero cercanía", // PROPUESTO
  dos: "Cada quien la suya",
  dosQuiere: "Quiero mi espacio", // PROPUESTO
  bandeja: "Las dos son cariño",
  nota: "Pedir espacio no es querer menos",
  depende: "Depende del día",
  saltarEste: "Saltar este",
  cuenta: "Momento {n} de {total}",
  privacidad: "{pareja} lo verá cuando terminen los dos", // PROPUESTO: estas respuestas también se comparten
  boton: "Siguiente",
  siguiente: "pregunta",
};

// Tres pantallas de práctica con globos: ofrecer, decir "ahorita no" y recibirlo. Ninguna respuesta está mal.
const PREGUNTA = {
  tipo: "dialogo",
  pieza: "dialogo",
  titulo: "Primero, pregunta",
  subtitulo: "{pareja} llegó de un día pesado. Antes de dar un abrazo, pregunta qué necesita.", // PROPUESTO: introducción e instrucciones
  bandeja: "Toca la frase que más te quede",
  campo: "frasePregunta",
  antes: { suya: "Uf, qué día…" }, // PROPUESTO: antes de elegir
  opciones: [
    { id: "abrazo_escuche", label: "¿Quieres un abrazo o que te escuche?", respuesta: "Escúchame tantito" },
    { id: "cerquita", label: "¿Me siento cerquita de ti?", respuesta: "Sí, ven" }, // PROPUESTO: respuesta
    { id: "aqui_estoy", label: "Aquí estoy, tú me dices", respuesta: "Gracias, dame un ratito" }, // PROPUESTO: respuesta
  ],
  nota: "Un “ahorita no” también se vale. No es rechazo.",
  boton: "Practicar el “ahorita no”",
  lista: r => !!r.frasePregunta,
  siguiente: "decir_no",
};
// PROPUESTO: las dos pantallas siguientes completas
const DECIR_NO = {
  tipo: "dialogo",
  pieza: "dialogo",
  titulo: "Te toca decirlo",
  subtitulo: "{pareja} te ofrece un abrazo y hoy no se te antoja. Practica decirlo con cariño.",
  bandeja: "Toca la frase que más te quede",
  campo: "fraseNo",
  antes: { suya: "¿Un abrazo?" },
  opciones: [
    { id: "gracias", label: "Ahorita no, gracias", respuesta: "Va, aquí ando" },
    { id: "al_rato", label: "Ahorita no, ¿al rato?", respuesta: "Al rato está bien" },
    { id: "otra_cosa", label: "Ahorita no, ¿mejor platicamos?", respuesta: "Sí, cuéntame" },
  ],
  nota: "No tienes que dar explicaciones.",
  boton: "Ahora, recibirlo",
  lista: r => !!r.fraseNo,
  siguiente: "recibir_no",
};
const RECIBIR_NO = {
  tipo: "dialogo",
  pieza: "dialogo",
  titulo: "Te toca recibirlo",
  subtitulo: "Le ofreciste un abrazo a {pareja} y te dijo “ahorita no”. Practica responder con calma.",
  bandeja: "Toca la frase que más te quede",
  campo: "fraseRecibir",
  antes: { suya: "Ahorita no" },
  opciones: [
    { id: "gracias_decirme", label: "Va, gracias por decirme", respuesta: "Gracias por entender" },
    { id: "aqui_ando", label: "Está bien, aquí ando", respuesta: "Qué bonito, gracias" },
    { id: "espacio", label: "¿Te dejo un ratito a solas?", respuesta: "Sí, un ratito" },
  ],
  nota: "Si un “no” se respeta, el próximo “sí” es de verdad.",
  boton: "Continuar",
  lista: r => !!r.fraseRecibir,
  siguiente: "chimenea",
};

const GESTO = {
  tipo: "gesto",
  pieza: "gesto",
  titulo: "Elige tu hábito", // APROBADO 27 dic 2026
  subtitulo: "Es algo chiquito para practicar 14 días. Siempre se ofrece, nunca se impone.", // PROPUESTO: introducción e instrucciones
  // Siempre ofrecer, preguntar o respetar; nunca imponer
  gestos: [
    { id: "preguntar_abrazo", label: "Preguntarle si quiere un abrazo", icon: "abrazo", color: "#f8cfe0" },
    // PROPUESTO: al caminar no quedan "Al despertar" ni "Al llegar"
    { id: "mano_caminar", label: "Ofrecerle la mano al caminar", icon: "manos-juntas", color: "#fbdcc0",
      momentos: { despertar: { label: "Al salir", detalle: "Al salir de casa" }, llegar: { label: "De regreso", detalle: "De regreso a casa" } } },
    { id: "respetar_espacio", label: "Respetar su ratito de espacio", icon: "luna", color: "#dccdf5" },
  ],
  momentosTitulo: "¿En qué momento?",
  momentos: [
    { id: "despertar", label: "Al despertar" },
    { id: "llegar", label: "Al llegar", detalle: "Al llegar a casa" },
    { id: "noche", label: "En la noche" },
  ],
  bandeja: "Así se verá en tu rutina",
  vacio: "Tu hábito", // APROBADO 27 dic 2026: antes de elegir
  dias: `${DIAS} días`,
  nota: "Solo tú lo ves, en Raíces, en la parte “Yo”", // APROBADO 25 dic 2026
  boton: "Ponerlo en mi rutina",
  lista: r => { const x = gestoElegido(GESTO, r); return !!x.gesto && !!x.momento; },
  pendiente: r => { const x = gestoElegido(GESTO, r); return primeraFalta([x.gesto, "Falta elegir el hábito"], [x.momento, "Falta elegir cuándo"]); }, // APROBADO 25 dic 2026
  completa: true, // aquí termina la semilla: guarda, comparte la cobija, da bambú y pone el gesto en la rutina
  siguiente: "final",
};

export const SEMILLA_CONTACTO = {
  id: "semilla5",
  serie: SERIE_LENGUAJES.id,
  mundo: "cobija",
  caminoTitulo: "Contacto y espacio", // APROBADO 25 dic 2026: en el Camino se lee de qué trata, no el nombre del mundo
  sinPortada: true, // la portada es la primera pantalla del mundo
  atras: true,
  inicio: "portada",
  partes: ["parches", "momentos", "pregunta", "chimenea"], // en qué pantalla empieza cada renglón de la portada: así cuenta "Parte 1 de 4"
  retomar: guardado => primerMomento(MOMENTOS, retomarAnterior(guardado)),

  // Campos que se comparten con la pareja: se ven cuando los dos terminan.
  // comoSeSiente, el camino, las frases practicadas y el gesto son PRIVADOS y nunca van aquí.
  compartir: ["contactoFavorito", "momentosDisfruta", "momentosEspacio", "momentosDepende"],

  // Al abrirla ya terminada: las dos cobijas. PROPUESTO: todos los textos
  mochi: {
    titulo: "Sus dos cobijas",
    tituloEspera: "Tu cobija está lista",
    esperando: "Se abre para los dos cuando {pareja} termine",
    falta: "Falta la cobija de {pareja}",
    abierto: "Lo que le gusta a cada quien",
    tuya: "Tu cobija",
    suya: "La cobija de {pareja}",
    enComun: "Les gusta a los dos",
    sinComun: "Tienen gustos distintos, y se vale. Pregúntense qué se les antoja hoy.",
    una: "Una para los dos",
    dos: "Cada quien la suya",
    depende: "Depende del día",
    nota: "Aunque ya lo sepan, pregunten cada vez.",
    boton: "Volver al camino",
  },
  // Nombres de momentos que ya no se preguntan: alguien pudo haberla terminado antes
  momentosAntes: { reencontrarnos: "Al reencontrarnos", despertar: "Al despertar", viendo_algo: "Viendo una peli", triste: "En un día triste", despedirnos: "Al despedirnos", abruma: "Cuando algo me abruma" },

  portada: { etiqueta: "Semilla no.5", titulo: "Nuestra cobija", boton: "Empezar" },

  pantallas: {
    portada: {
      tipo: "inicio",
      pieza: "portada",
      titulo: "Nuestra cobija",
      subtitulo: "El contacto con cariño puede dar calma y acercarlos. Descubre cuál te gusta y cuándo.", // PROPUESTO: introducción e instrucciones
      bandeja: "Hoy vas a…",
      pasos: ["Coser en tu cobija el contacto que te gusta", "Jugar: ¿cercanía o espacio?", "Practicar cómo preguntar y decir “ahorita no”", "Elegir un hábito para tu rutina"],
      duracion: "Unos 5 minutos. Tu pareja verá el contacto que te gusta y cuándo, cuando los dos terminen.", // APROBADO 25 dic 2026
      boton: "Empezar",
      siguiente: "parches",
    },
    parches: PARCHES,
    momentos: MOMENTOS,
    pregunta: PREGUNTA,
    decir_no: DECIR_NO,
    recibir_no: RECIBIR_NO,

    // Privada: nunca se le muestra a la pareja
    chimenea: {
      tipo: "chimenea",
      pieza: "chimenea",
      titulo: "Tu chimenea",
      subtitulo: "Una pausa para ti: ¿cómo te sientes con el contacto que tienen?",
      privado: "Solo tú lo ves",
      bandeja: "Toca el leño que diga cómo te sientes",
      campo: "comoSeSiente",
      opciones: [
        { id: "me_gusta_asi", label: "Me gusta así" },
        { id: "quisiera_mas", label: "Quisiera más" },
        { id: "quisiera_menos", label: "Quisiera menos" },
        { id: "es_complicado", label: "Es complicado" },
      ],
      boton: "Continuar",
      lista: r => !!r.comoSeSiente,
      siguiente: caminoSegun,
    },

    // "Quisiera más" / "Quisiera menos": los textos de la versión anterior, repartidos en la pantalla
    consejo: {
      tipo: "consejo",
      pieza: "consejo",
      privado: "Solo tú lo ves",
      bandeja: "Puedes decirlo así", // PROPUESTO
      textos: {
        quisiera_mas: {
          titulo: "Pedir más contacto es válido",
          subtitulo: "Ayuda decir qué te gustaría en concreto",
          frase: "¿Me abrazas un ratito cuando llegues?",
          porque: "Es más fácil de cumplir que “Ya nunca me abrazas”.",
          nota: "Si tu pareja dice “ahorita no”, puede ser cansancio o su momento del día. Intenten en otro rato.",
        },
        quisiera_menos: {
          titulo: "También es válido querer menos",
          subtitulo: "Ayuda decirlo con cariño y proponer otra forma de estar juntos",
          frase: "Hoy no tengo ganas de abrazos, ¿vemos una peli juntos?",
          porque: "Así tu pareja sabe que la quieres cerca.",
        },
      },
      boton: "Continuar",
      siguiente: "gesto",
    },

    // Es complicado: cierre sin gesto, no se agrega nada a la rutina
    cierre: {
      tipo: "cierre",
      pieza: "cierre",
      titulo: "Está bien que sea complicado",
      privado: "Solo tú lo ves",
      // El tercer párrafo deja a propósito un camino hacia la terapia.
      parrafos: [
        "El contacto físico puede traer muchas cosas: el cansancio, el estrés, cómo te sientes con tu cuerpo o experiencias que dejaron huella.",
        "Puedes ir a tu ritmo. Decir qué te gusta y qué no también es una forma de cuidarse.",
        "Si el contacto te trae recuerdos difíciles o te hace sentir mal, hablarlo con una psicóloga o un psicólogo puede ayudarte mucho.",
      ],
      boton: "Terminar",
      fin: true,
      siguiente: null,
    },

    gesto: GESTO,
    final: {
      tipo: "listo_reto",
      pieza: "final",
      sinAtras: true, // la semilla ya quedó terminada
      noGuardar: true, // al volver a abrirla se ven las dos cobijas
      titulo: "¡Tu cobija está lista!",
      subtitulo: "Se abre para los dos cuando {pareja} termine",
      yaTermino: "{pareja} ya terminó la suya. Ábranlas desde el camino", // PROPUESTO
      yaEsta: "Ya está en tu rutina",
      nota: `Cuando lo hagas, márcalo en Raíces. Son ${DIAS} días, a tu ritmo.`, // PROPUESTO
      boton: "Ir a mi rutina",
      irA: "rutina_yo",
      siguiente: null,
    },
  },

  resultado: r => {
    const { gesto, momento } = gestoElegido(GESTO, r);
    return {
      contactoFavorito: r.contactoFavorito || [],
      momentosDisfruta: momentosCon(MOMENTOS, r, "una"),
      momentosEspacio: momentosCon(MOMENTOS, r, "dos"),
      momentosDepende: momentosCon(MOMENTOS, r, "depende"),
      comoSeSiente: r.comoSeSiente || null,
      // Con "Es complicado" no se pone nada en la rutina, aunque antes haya elegido un gesto y regresado
      gesto: r.comoSeSiente !== "es_complicado" && gesto && momento ? { id: gesto.id, texto: gesto.label, detalle: detalleGesto(momento) } : null,
      completadaEn: new Date().toISOString(),
    };
  },

  // Al terminar, el gesto va a la rutina privada "Yo" por 14 días. No se le avisa a la pareja y no va a acuerdos.
  habitoYo: res => {
    const g = GESTO.gestos.find(x => x.id === res.gesto?.id);
    return g ? { texto: res.gesto.texto, detalle: res.gesto.detalle, icon: g.icon, color: g.color, para: "yo", dias: DIAS, sinAcuerdo: true } : null;
  },
};
