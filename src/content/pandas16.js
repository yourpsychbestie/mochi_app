// Los 16 pandas: perfiles propios de Mochi a partir de 4 de los 5 grandes rasgos.
//
// Preguntas: marcadores Big Five del IPIP (Goldberg, 1992), 10 por rasgo. Dominio público, también para uso
// comercial: ipip.ori.org/newPermission.htm. Clave: ipip.ori.org/newBigFive5broadKey.htm. Traducción de Mochi.
// Los perfiles NO son un instrumento validado: agrupar en 16 es para platicar. Por eso el resultado siempre
// enseña dónde quedó cada rasgo y avisa cuando está a la mitad.
// La estabilidad emocional se deja fuera a propósito: nadie debe recibir un "tipo" por sentir más.
// No usar letras, nombres ni textos del MBTI ni de 16personalities (tienen dueño).
import { MINI_IPIP } from "./tests";

const mini = (i) => ({ ...MINI_IPIP[i], mini: i }); // ya se pregunta en "Tu personalidad": si la contestó, no se repite
const mas = (domain, text) => ({ text, domain, key: "direct" });
const menos = (domain, text) => ({ text, domain, key: "reverse" });

// Aprobadas por la autora el 25 dic 2026; falta que una psicóloga revise las traducciones
export const PREGUNTAS_PANDAS = [
  mini(0), mas("A", "Me interesa la gente."), mas("C", "Siempre voy con todo listo."), mini(4),
  mas("E", "Me siento a gusto con la gente."), mini(6), mini(7), mas("O", "Tengo un vocabulario amplio."),
  mas("E", "Yo empiezo las conversaciones."), mini(1), mas("C", "Me fijo en los detalles."), mini(9),
  mini(5), mas("A", "Tengo el corazón blandito."), menos("C", "Dejo mis cosas por todos lados."), mas("O", "Se me ocurren muy buenas ideas."),
  mini(10), mini(16), mini(2), mas("O", "Entiendo las cosas rápido."),
  mini(15), mas("A", "Me hago tiempo para los demás."), mini(17), mini(14),
  menos("E", "Casi no tengo qué decir."), menos("A", "Insulto a la gente."), mini(12), mas("O", "Uso palabras difíciles."),
  mas("E", "No me molesta ser el centro de atención."), mini(11), menos("C", "Les saco la vuelta a mis obligaciones."), mini(19),
  menos("E", "No me gusta llamar la atención."), mas("A", "Hago que la gente se sienta a gusto."), mas("C", "Sigo un horario."), mas("O", "Paso tiempo pensando a fondo las cosas."),
  menos("E", "Con gente que no conozco, me quedo en silencio."), menos("A", "Casi no me preocupan los demás."), mas("C", "Me exijo mucho en lo que hago."), mas("O", "Tengo muchísimas ideas."),
];

// Aprobado el 25 dic 2026. Orden E, O, A, C. `iguales` = [los dos abajo, los dos arriba]; {alto} y {bajo} son los nombres.
export const EJES = [
  {
    id: "E", color: "#e8925a", bajo: "Calma",
    pregunta: "¿Con quién te sientes más a gusto y con quién te cansas?", // para cuando la adivinanza quedó lejos
    alto: "Fiesta",
    iguales: ["Los dos recargan en lo tranquilo. Agenden de vez en cuando un plan con más gente.", "A los dos les gusta el ambiente. Aparten también una noche solo para ustedes."],
    distintos: "{alto} se recarga con gente y {bajo} con calma. Antes de una fiesta, acuerden a qué hora se van.",
  },
  {
    id: "O", color: "#8b6fc9", bajo: "Pies en la tierra",
    pregunta: "¿Qué idea traes en la cabeza que no me has contado?", // para cuando la adivinanza quedó lejos
    alto: "Imaginación",
    iguales: ["Los dos van a lo práctico. Una vez al mes, sueñen algo sin pensar en cuánto cuesta.", "A los dos les sobran ideas. Elijan una y pónganle fecha."],
    distintos: "{alto} trae la idea y {bajo} pregunta cómo se hace. Primero escuchen la idea completa y luego hagan cuentas.",
  },
  {
    id: "A", color: "#dd6f95", bajo: "Cabeza fría",
    pregunta: "Cuando alguien te cuenta un problema, ¿qué sientes por dentro?", // para cuando la adivinanza quedó lejos
    alto: "Corazón",
    iguales: ["Los dos guardan distancia cuando algo se pone intenso. Pregúntense “¿cómo te sentiste?” aunque ya esté resuelto.", "Los dos cuidan mucho a los demás. Digan también lo que necesitan, no solo lo que pueden dar."],
    distintos: "{alto} siente primero y {bajo} piensa primero. Cuando algo duela, pregunten: “¿quieres que te escuche o que busquemos una solución?”.",
  },
  {
    id: "C", color: "#5f9e74", bajo: "Sobre la marcha",
    pregunta: "¿Qué cosa te da paz tener bajo control y cuál te da igual?", // para cuando la adivinanza quedó lejos
    alto: "Plan",
    iguales: ["A los dos se les da improvisar. Elijan un pendiente de la casa que sí tenga día fijo.", "A los dos les gusta el orden. Dejen una tarde libre, sin plan."],
    distintos: "A {alto} le da paz tener plan y a {bajo} tener espacio. Decidan juntos el día y dejen abierto el resto.",
  },
];

// Aprobados el 25 dic 2026. Clave: E O A C, 1 = polo alto. `ropa` son prendas que ya existen en public/jardin/ropa.
export const PANDAS = {
  1111: { nombre: "Panda Festival", ropa: ["sueter", "corona_flores"], fondo: "#fbdfe6", lema: "Junta a todos y se acuerda del pastel.",
    aporta: "Haces que los demás se sientan parte. Imaginas el plan, invitas y te fijas en que nadie se quede fuera.",
    cuida: "Por atender a todo el mundo, a veces llegas sin energía a tu relación.",
    prueba: "Esta semana, aparta una hora con tu pareja antes de decirle que sí a otro plan." },
  1110: { nombre: "Panda Abeja", ropa: ["traje_abeja"], fondo: "#fdf0bf", lema: "Va de flor en flor con mil ideas.",
    aporta: "Traes entusiasmo y cariño. Contigo un martes cualquiera se vuelve anécdota.",
    cuida: "Te emociona empezar cosas y algunas promesas se quedan a medias.",
    prueba: "Elige una sola cosa que le prometiste a tu pareja y ponle día." },
  1101: { nombre: "Panda Pirata", ropa: ["traje_pirata"], fondo: "#cfe6f3", lema: "Ya tiene el mapa y la tripulación.",
    aporta: "Propones, organizas y avanzas. Cuando hay un reto, no se te cierra el mundo.",
    cuida: "Puedes ir tan rápido que decides por los dos sin darte cuenta.",
    prueba: "Antes de decidir algo de los dos, pregunta: “¿tú cómo lo ves?”. Y espera la respuesta." },
  1100: { nombre: "Panda Safari", ropa: ["traje_explorador"], fondo: "#e3ecc8", lema: "¿Y si nos vamos por la otra calle?",
    aporta: "Le pones novedad a la relación. Contigo siempre hay algo que descubrir.",
    cuida: "Cuando algo se vuelve rutina o se pone sensible, te dan ganas de cambiar de tema.",
    prueba: "La próxima plática difícil, quédate cinco minutos más de lo que te pide el cuerpo." },
  1011: { nombre: "Panda Chef", ropa: ["traje_chef"], fondo: "#fde3cf", lema: "¿Ya comiste?",
    aporta: "Demuestras tu cariño con hechos. Se nota en lo que resuelves y en lo que recuerdas.",
    cuida: "Das tanto que a veces esperas que adivinen lo que te hace falta.",
    prueba: "Pide una cosa concreta esta semana: “me ayudaría que tú…”." },
  1010: { nombre: "Panda Domingo", ropa: ["delantal", "panoleta"], fondo: "#ffe9d6", lema: "Donde comen dos, comen todos.",
    aporta: "Traes calidez sin complicaciones. La gente se siente en casa contigo.",
    cuida: "Por llevar la fiesta en paz, dejas para después lo que te molestó.",
    prueba: "Di algo chiquito que te incomodó el mismo día, con calma: “cuando pasó esto, me sentí así”." },
  1001: { nombre: "Panda Rescate", ropa: ["traje_bombero"], fondo: "#f9d5cd", lema: "Tranquilidad, ya lo estoy resolviendo.",
    aporta: "Eres de quien se puede echar mano. En una emergencia sabes qué hacer.",
    cuida: "A veces tu pareja quiere que le escuches y tú ya vas en la solución.",
    prueba: "Cuando te cuente algo, pregunta primero: “¿te escucho o te ayudo?”." },
  1000: { nombre: "Panda Rodeo", ropa: ["traje_vaquero"], fondo: "#f0dcc3", lema: "Se sube y ya luego averigua.",
    aporta: "Traes acción y buen humor. No te enredas: si se puede hoy, es hoy.",
    cuida: "Lo que para ti fue un detalle, a tu pareja le pudo doler.",
    prueba: "Al final del día pregunta: “¿hubo algo hoy que te cayera pesado?”." },
  "0111": { nombre: "Panda Miel", ropa: ["traje_apicultor"], fondo: "#f8ecc9", lema: "Cuida despacito y a largo plazo.",
    aporta: "Piensas en el futuro de los dos y lo construyes con paciencia.",
    cuida: "Le das muchas vueltas a algo antes de decirlo, y tu pareja ni se entera.",
    prueba: "Comparte una preocupación cuando todavía es chiquita, sin tenerla resuelta." },
  "0110": { nombre: "Panda Luna", ropa: ["traje_pijama_luna"], fondo: "#dcd3f4", lema: "Sueña bonito y siente hondo.",
    aporta: "Notas lo que otros no ven. Tus palabras suelen llegar en el momento justo.",
    cuida: "Te guardas en tu mundo y desde afuera puede parecer que te alejaste.",
    prueba: "Cuando necesites silencio, avisa: “voy a estar un rato conmigo y regreso”." },
  "0101": { nombre: "Panda Astronauta", ropa: ["traje_astronauta"], fondo: "#cdd6f0", lema: "Está en la luna, pero con itinerario.",
    aporta: "Ves lejos y piensas las cosas a fondo. Ayudas a tomar decisiones con calma.",
    cuida: "Puedes explicar muy bien un problema sin decir cómo te hizo sentir.",
    prueba: "En la próxima plática, empieza con una emoción antes de dar tus razones." },
  "0100": { nombre: "Panda Artista", ropa: ["traje_rayas", "boina"], fondo: "#d8e9ee", lema: "No va tarde: está inspirándose.",
    aporta: "Miras distinto. Con tu curiosidad hasta lo cotidiano se vuelve interesante.",
    cuida: "Te clavas en lo tuyo y se te pasa la hora, el mensaje o la cita.",
    prueba: "Escoge un momento del día que sea de los dos, sin celular y sin proyectos." },
  "0011": { nombre: "Panda Jardín", ropa: ["overol", "sombrero_paja"], fondo: "#d7ebcf", lema: "Riega un poquito todos los días.",
    aporta: "Traes constancia y ternura. Tu cariño se siente seguro porque siempre está.",
    cuida: "Cargas con pendientes en silencio hasta que te cansas.",
    prueba: "Hagan juntos la lista de lo que haces en la casa y repartan dos cosas." },
  "0010": { nombre: "Panda Nube", ropa: ["traje_pijama_nube"], fondo: "#d3e8f8", lema: "Cinco minutitos más y un abrazo.",
    aporta: "Das paz. A tu lado se puede bajar la guardia.",
    cuida: "Dices “lo que tú quieras” tantas veces que ya no se sabe qué quieres tú.",
    prueba: "Hoy elige tú: la cena, la serie o el plan." },
  "0001": { nombre: "Panda Cosecha", ropa: ["traje_granjero"], fondo: "#f3e2b8", lema: "Dijo que lo hacía y lo hizo.",
    aporta: "Cumples. Tu forma de querer es que las cosas funcionen y no falte nada.",
    cuida: "Das por hecho que tu cariño ya se nota, y a tu pareja le gustaría escucharlo.",
    prueba: "Dile en voz alta algo que admiras. Una frase basta." },
  "0000": { nombre: "Panda Sudadera", ropa: ["traje_sudadera", "lentes"], fondo: "#d5ebe0", lema: "Todo tranquilo por acá.",
    aporta: "No haces drama de lo chiquito y respetas el espacio de tu pareja.",
    cuida: "Tanta calma puede sentirse como falta de interés.",
    prueba: "Manda un mensaje a media tarde solo para preguntar cómo va su día." },
};

export const PANDAS16_CAT = "quizPandas16";
// Para el Camino: se guarda un solo dato por persona (dónde quedó cada rasgo), nunca sus 40 respuestas.
export const PANDAS16_QUIZ = { id: "pandas16", title: "¿Qué panda eres?", emoji: "🐼", catKey: PANDAS16_CAT, questions: [{ text: "resultado" }] };

// ─── ¿Qué tanto me conoces? ───
// Las mismas 16 frases del Mini-IPIP que ya usa el test, dichas de la pareja. Su lugar en la lista es el del Mini-IPIP.
// Aprobado el 25 dic 2026: redacción en tercera persona, sin género.
const DE_TU_PAREJA = {
  0: "Es el alma de la fiesta.", 1: "Le conmueve lo que sienten los demás.", 2: "Hace sus pendientes en cuanto puede.", 4: "Tiene una imaginación muy viva.",
  5: "No habla mucho.", 6: "No le interesan los problemas de otras personas.", 7: "Seguido olvida regresar las cosas a su lugar.", 9: "No le interesan las ideas abstractas.",
  10: "En las fiestas platica con mucha gente distinta.", 11: "Siente las emociones de los demás.", 12: "Le gusta el orden.", 14: "Le cuesta entender las ideas abstractas.",
  15: "Prefiere quedarse en segundo plano.", 16: "En realidad no le interesan mucho los demás.", 17: "Suele hacer un desorden con sus cosas.", 19: "No tiene mucha imaginación.",
};
export const FRASES_ADIVINA = Object.entries(DE_TU_PAREJA).map(([i, text]) => ({ ...MINI_IPIP[i], mini: Number(i), text }));
export const ESCALA_ADIVINA = ["Nada que ver", "Poco", "Más o menos", "Bastante", "Así es"].map((label, i) => ({ id: String(i + 1), label }));
export const ADIVINA_CAT = "quizPandas16Adivina";
