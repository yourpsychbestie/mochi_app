// Preguntas de Conócete por categoría y nivel (Semilla, Brote, Flor).

export const CONOCE_LEVELS = {
  1: { emoji: "🌱", label: "Semilla", sub: "Lo fácil y divertido", color: "#e4f0e0", ring: "#8bc48a" },
  2: { emoji: "🌿", label: "Brote", sub: "Lo emocional", color: "#eee2ff", ring: "#9a7fd9" },
  3: { emoji: "🌸", label: "Flor", sub: "Lo más íntimo", color: "#fce4f4", ring: "#c77fc2" },
};

export const CONOCE_CATS = {
  infancia: {
    emoji: "🧸",
    label: "Tu historia",
    bg: "#f5edda",
    descripcion: "Conocer de dónde venimos nos ayuda a entender cómo amamos hoy. Avancemos poco a poco: desde lo sensorial hasta lo más emocional.",
    levels: [2, 1, 2, 3, 1, 3, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3],
    preguntas: [
      "¿Cuál es tu recuerdo más feliz de cuando eras niño/a?",
      "¿Qué comida te recuerda a tu casa?",
      "¿Qué tradición familiar te gustaría tener con nosotros?",
      "¿Qué gesto de cariño de tu infancia te gustaría tener con nosotros?",
      "¿Qué hacías para divertirte cuando eras pequeño/a?",
      "¿Qué cosa de tu infancia te gustaría recuperar?",
      "¿Cómo eras en la secundaria? ¿Qué usabas y con quién te juntabas?",
      "¿Qué objeto o lugar de tu infancia te gustaría volver a ver?",
      "¿Qué te daba miedo de niño/a que hoy te da ternura?",
      "¿Qué viaje o salida te marcó más?",
      "¿Quién te enseñó algo importante sin proponérselo?",
      "¿Qué costumbre de tu familia o de tu gente te gustaría conservar?",
      "¿Qué amistad cambió tu forma de ver las cosas?",
      "¿Qué logro tuyo te enorgullece aunque casi nadie lo sepa?",
      "¿Qué momento difícil superaste que te hizo sentir más fuerte?",
      "¿Qué pensaría tu yo de hace cinco años si viera tu vida hoy?",
      "¿Qué aprendiste en casa sobre el dinero que todavía notas en ti?"
    ]
  },
  cosasFavoritas: {
    emoji: "⭐",
    label: "Cosas Favoritas",
    bg: "#fff4e0",
    descripcion: "Las cosas que nos gustan dicen mucho de quiénes somos. Empecemos por lo simple y terminemos con lo que realmente nos conmueve.",
    levels: [1, 1, 2, 2, 3, 3, 1, 1, 1, 1, 2],
    preguntas: [
      "¿Cuál es tu comida favorita?",
      "¿Qué película podrías ver mil veces?",
      "¿Qué música te pone de buen humor?",
      "¿Cuál es tu lugar favorito del mundo?",
      "¿Qué harías si tuvieras un día libre sin compromisos?",
      "¿Qué regalo te ha hecho más ilusión?",
      "¿Qué detalle pequeño te mejora el día de golpe?",
      "¿De qué podrías platicar horas sin cansarte?",
      "¿Qué cumplido es el que más te llega?",
      "¿Qué te recarga después de una semana intensa?",
      "¿En qué momentos sientes que eres más tú?"
    ]
  },
  sueños: {
    emoji: "🌙",
    label: "Sueños",
    bg: "#f2ecd8",
    descripcion: "Compartir lo que soñamos nos acerca. Desde deseos personales hasta lo que queremos construir juntos.",
    levels: [1, 2, 3, 1, 3, 2, 1, 3, 3, 3, 3, 3],
    preguntas: [
      "¿Qué te gustaría aprender a hacer este año?",
      "¿A dónde te gustaría viajar conmigo?",
      "¿Qué te gustaría que hiciéramos más juntos?",
      "¿Qué trabajo harías si el dinero no importara?",
      "¿Qué te gustaría lograr en los próximos 5 años?",
      "¿Qué aventura te gustaría vivir?",
      "¿Qué plan te gustaría que hiciéramos juntos este año?",
      "¿Cómo te imaginas un martes cualquiera dentro de diez años?",
      "¿Qué valor quieres que siempre se note en cómo vives?",
      "¿Qué sueño tienes guardado que casi nadie conoce?",
      "¿Qué te gustaría aprender de mí?",
      "¿Qué tradición te gustaría inventar solo para nosotros?"
    ]
  },
  miedos: {
    emoji: "🫂",
    label: "Apoyo & Cuidado",
    bg: "#e4f0e0",
    descripcion: "Descubrir cómo cuidarnos mutuamente fortalece la confianza. Estas preguntas van desde lo cotidiano hasta lo más íntimo, siempre enfocadas en lo que nos hace sentir bien.",
    levels: [1, 1, 2, 3, 2, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3],
    preguntas: [
      "¿Qué actividad te ayuda a relajarte cuando el día estuvo pesado?",
      "¿Cómo puedo darte ánimos cuando estás bajito/a?",
      "¿Qué necesitas cuando tienes un día difícil?",
      "¿Qué necesitas de mí para sentirte seguro/a pidiendo apoyo?",
      "¿Qué te hace sentir más querido/a?",
      "¿Qué pequeña acción me dice 'estoy aquí contigo' para ti?",
      "En un día pesado, ¿qué te ayuda más: que te abracen, que te escuchen o que te distraigan?",
      "¿Cuál es tu señal de que algo te preocupa, aunque digas que todo bien?",
      "¿Qué te pone de malas más rápido de lo que te gustaría?",
      "¿Qué te cuesta pedir aunque lo necesites?",
      "¿Qué te tiene ocupando la cabeza en esta temporada de tu vida?",
      "Cuando estás en una racha pesada, ¿qué puedo hacer para que se sienta más ligera?",
      "Después de una discusión, ¿qué te ayuda a sentirte cerca de mí otra vez?",
      "¿Qué estás intentando mejorar de ti y cómo te gustaría que te apoyara?",
      "¿Hay algo de tu historia que te gustaría que yo entendiera mejor? Solo si te nace contarlo.",
      "¿Qué tiene que pasar para que te sientas en confianza con alguien?",
      "¿Cómo sabes que alguien te quiere de verdad?"
    ]
  },
  nosotros: {
    emoji: "💞",
    label: "Nosotros",
    bg: "#fce4f4",
    descripcion: "Lo que vemos el uno en el otro y lo que hemos construido juntos.",
    levels: [1, 1, 1, 1, 2, 2, 3],
    preguntas: [
      "¿Qué pensaste de mí la primera vez que nos vimos?",
      "¿Cuál es tu chiste interno favorito de los nuestros?",
      "Adivina mi comida de consuelo… y cuéntame cuál es la tuya.",
      "¿Qué momento juntos te gustaría volver a vivir tal cual?",
      "¿Qué hago que te hace sentir en casa?",
      "¿Qué cualidad mía admiras aunque no me lo digas seguido?",
      "¿Qué es lo que más te gusta de quiénes somos cuando estamos juntos?"
    ]
  },
};

// Respuestas rápidas (tocar > escribir) para las preguntas sencillas de Semilla
export const CONOCE_QUICK = {
  "infancia-1": ["Sopa de fideo", "Tamales", "Pozole", "Chilaquiles", "Arroz con leche", "Lo que hacía mi abuela"],
  "infancia-4": ["Jugar en la calle", "Videojuegos", "Dibujar", "Andar en bici", "Leer", "Inventar juegos"],
  "cosasFavoritas-0": ["Tacos", "Pizza", "Sushi", "Pasta", "Hamburguesa", "Mole"],
  "sueños-0": ["Cocinar", "Un idioma", "Un instrumento", "Bailar", "Nadar", "Programar"],
  "sueños-3": ["Viajar por el mundo", "Algo con animales", "Arte o música", "Cocinar", "Enseñar", "Ayudar a otros"],
  "miedos-0": ["Escuchar música", "Caminar", "Ver una serie", "Bañarme", "Dormir", "Hacer ejercicio"],
  "miedos-1": ["Un abrazo", "Escucharme sin consejos", "Un mensajito", "Hacerme reír", "Traerme algo rico", "Darme espacio"],
  "cosasFavoritas-6": ["Un café rico", "Un mensaje bonito", "Un día soleado", "Una canción", "Un abrazo", "Que me hagan reír"],
  "cosasFavoritas-7": ["Series y pelis", "Música", "Comida", "Viajes", "Chismecito", "Videojuegos"],
  "cosasFavoritas-8": ["Te ves increíble", "Qué inteligente eres", "Eres muy buena persona", "Me haces reír", "Qué orgullo verte", "Lo hiciste increíble"],
  "cosasFavoritas-9": ["Dormir mucho", "Ver a mis amigos", "Quedarme en casa", "Salir a la naturaleza", "Hacer ejercicio", "Una buena comida"],
  "sueños-6": ["Un viaje", "Un concierto", "Aprender algo juntos", "Acampar", "Cocinar algo nuevo", "Un fin de semana fuera"],
  "sueños-8": ["Honestidad", "Generosidad", "Libertad", "Lealtad", "Alegría", "Respeto"],
  "miedos-6": ["Que me abracen", "Que me escuchen", "Que me distraigan"],
  "miedos-9": ["Ayuda", "Espacio", "Un abrazo", "Que me escuchen", "Tiempo juntos", "Perdón"],
  "miedos-12": ["Un abrazo", "Hablarlo con calma", "Un ratito de espacio", "Que me pidas perdón", "Hacer algo juntos", "Reírnos"],
  "miedos-14": ["Hoy prefiero no contarlo"],
};

// Íconos de línea del camino (sin emojis): mismo trazo y paleta que la app
export const CONOCE_CAT_ICON = { infancia: "bear", cosasFavoritas: "star", sueños: "moon", miedos: "umbrella", nosotros: "heart" };

export const CONOCE_LEVEL_ICON = { 1: "seed", 2: "sprout", 3: "tulip" };
