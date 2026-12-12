// Tests validados de libre acceso. Traducciones de Mochi al español.
//
// Fuentes y licencias:
// - Mini-IPIP (Donnellan, Oswald, Baird y Lucas, 2006). Dominio público: ipip.ori.org
// - ECR-RS, versión pareja (Fraley, Heffernan, Vicary y Brumbaugh, 2011).
//   ⚠️ Sin licencia publicada: pedir permiso a R. Chris Fraley antes de publicar la app.
//   labs.psychology.illinois.edu/~rcfraley/measures/relstructures.htm
// - IPIP-VIA (Peterson y Seligman; versión IPIP en ipip.ori.org/newVIAKey.htm). Dominio público.
//   Usamos 2 preguntas por fortaleza (versión corta de Mochi, no validada como tal).
// - Autocompasión, forma corta SCS-SF (Raes, Pommier, Neff y Van Gucht, 2011).
//   Neff permite usarla "para cualquier propósito": self-compassion.org
// - CSI-4 (Funk y Rogge, 2007). Libre para investigación y uso clínico.
//   ⚠️ Confirmar con los autores su uso dentro de una app.

// ─── Tests que esperan permiso de sus autores ───
// Están ocultos en la app hasta recibir respuesta (ver docs/investigacion/correos-permisos.md).
// Para activarlos, quítalos de esta lista.
export const ESPERAN_PERMISO = ["attachment", "csi"];
export const disponible = (id) => !ESPERAN_PERMISO.includes(id);

// ─── Escalas de respuesta ───
const opts = (labels, start = 1) => labels.map((label, i) => ({ id: String(i + start), label }));

export const ESCALA_ME_DESCRIBE = opts(["Nada que ver conmigo", "Poco", "Más o menos", "Bastante", "Totalmente yo"]);
export const ESCALA_ACUERDO = opts(["Muy en desacuerdo", "En desacuerdo", "Ni sí ni no", "De acuerdo", "Muy de acuerdo"]);
export const ESCALA_FRECUENCIA = opts(["Casi nunca", "Pocas veces", "A veces", "Seguido", "Casi siempre"]);

// ─── Mini-IPIP: 5 grandes rasgos (20 preguntas) ───
// domain: E extraversión, A amabilidad, C responsabilidad, N sensibilidad emocional, O imaginación
export const MINI_IPIP = [
  { text: "Soy el alma de la fiesta.", domain: "E", key: "direct" },
  { text: "Me conmueve lo que sienten los demás.", domain: "A", key: "direct" },
  { text: "Hago mis pendientes en cuanto puedo.", domain: "C", key: "direct" },
  { text: "Mi estado de ánimo cambia seguido.", domain: "N", key: "direct" },
  { text: "Tengo una imaginación muy viva.", domain: "O", key: "direct" },
  { text: "No hablo mucho.", domain: "E", key: "reverse" },
  { text: "No me interesan los problemas de otras personas.", domain: "A", key: "reverse" },
  { text: "Seguido olvido regresar las cosas a su lugar.", domain: "C", key: "reverse" },
  { text: "Estoy en calma casi todo el tiempo.", domain: "N", key: "reverse" },
  { text: "No me interesan las ideas abstractas.", domain: "O", key: "reverse" },
  { text: "En las fiestas platico con mucha gente distinta.", domain: "E", key: "direct" },
  { text: "Siento las emociones de los demás.", domain: "A", key: "direct" },
  { text: "Me gusta el orden.", domain: "C", key: "direct" },
  { text: "Me altero con facilidad.", domain: "N", key: "direct" },
  { text: "Me cuesta entender las ideas abstractas.", domain: "O", key: "reverse" },
  { text: "Prefiero quedarme en segundo plano.", domain: "E", key: "reverse" },
  { text: "En realidad no me interesan mucho los demás.", domain: "A", key: "reverse" },
  { text: "Suelo hacer un desorden con mis cosas.", domain: "C", key: "reverse" },
  { text: "Rara vez me siento triste.", domain: "N", key: "reverse" },
  { text: "No tengo mucha imaginación.", domain: "O", key: "reverse" },
];

export const BIGFIVE_LABELS = {
  E: "Energía social",
  A: "Amabilidad",
  C: "Organización",
  N: "Sensibilidad emocional",
  O: "Imaginación",
};

// ─── ECR-RS: apego con la pareja (9 preguntas) ───
export const ECR_RS = [
  { text: "Me ayuda acudir a mi pareja cuando lo necesito.", dim: "avoidance", key: "reverse" },
  { text: "Suelo hablar con mi pareja de mis problemas y preocupaciones.", dim: "avoidance", key: "reverse" },
  { text: "Platico las cosas con mi pareja.", dim: "avoidance", key: "reverse" },
  { text: "Me resulta fácil apoyarme en mi pareja.", dim: "avoidance", key: "reverse" },
  { text: "No me siento a gusto abriéndome con mi pareja.", dim: "avoidance", key: "direct" },
  { text: "Prefiero no mostrarle a mi pareja lo que siento en el fondo.", dim: "avoidance", key: "direct" },
  { text: "Seguido me preocupa no importarle de verdad a mi pareja.", dim: "anxiety", key: "direct" },
  { text: "Me da miedo que mi pareja me deje.", dim: "anxiety", key: "direct" },
  { text: "Me preocupa importarle a mi pareja menos de lo que mi pareja me importa a mí.", dim: "anxiety", key: "direct" },
];

// ─── IPIP-VIA: 12 fortalezas, 2 preguntas cada una ───
export const STRENGTHS = {
  humor: { label: "Humor", desc: "Haces reír y le quitas peso a los días difíciles." },
  gratitud: { label: "Gratitud", desc: "Notas lo bueno y lo agradeces." },
  curiosidad: { label: "Curiosidad", desc: "El mundo te parece interesante y siempre quieres saber más." },
  amor: { label: "Amor", desc: "Te sale natural dar y recibir cariño." },
  bondad: { label: "Bondad", desc: "Te nace ayudar y alegrarte por los demás." },
  perdon: { label: "Perdón", desc: "Sabes soltar y dar otra oportunidad." },
  valentia: { label: "Valentía", desc: "Enfrentas tus miedos y dices lo que piensas." },
  constancia: { label: "Constancia", desc: "No sueltas lo que te importa aunque cueste." },
  honestidad: { label: "Honestidad", desc: "Cumples tu palabra y eres fiel a tus valores." },
  optimismo: { label: "Optimismo", desc: "Ves el lado bueno y mantienes la esperanza." },
  prudencia: { label: "Prudencia", desc: "Piensas antes de hablar y eliges con cuidado." },
  empatia: { label: "Inteligencia social", desc: "Captas cómo se sienten los demás y sabes qué decir." },
};

export const IPIP_VIA = [
  { text: "Uso la risa para alegrarle el día a los demás.", strength: "humor" },
  { text: "Conservo el sentido del humor incluso en momentos tristes.", strength: "humor" },
  { text: "Le doy las gracias a quien se preocupa por mí.", strength: "gratitud" },
  { text: "Me siento agradecido/a por lo que he recibido en la vida.", strength: "gratitud" },
  { text: "El mundo me parece un lugar muy interesante.", strength: "curiosidad" },
  { text: "Encuentro algo interesante en cualquier situación.", strength: "curiosidad" },
  { text: "Puedo expresarle amor a otra persona.", strength: "amor" },
  { text: "Sé que hay personas que aceptan mis defectos.", strength: "amor" },
  { text: "Nunca estoy demasiado ocupado/a para ayudar a un amigo o amiga.", strength: "bondad" },
  { text: "Me encanta hacer feliz a otras personas.", strength: "bondad" },
  { text: "Dejo que lo pasado quede en el pasado.", strength: "perdon" },
  { text: "Dejo que los demás empiecen de nuevo.", strength: "perdon" },
  { text: "Puedo enfrentar mis miedos.", strength: "valentia" },
  { text: "No dudo en decir una opinión aunque no sea popular.", strength: "valentia" },
  { text: "No dejo una tarea antes de terminarla.", strength: "constancia" },
  { text: "Termino las cosas aunque haya obstáculos.", strength: "constancia" },
  { text: "Cumplo mis promesas.", strength: "honestidad" },
  { text: "Soy fiel a mis propios valores.", strength: "honestidad" },
  { text: "Veo el lado bueno de las cosas.", strength: "optimismo" },
  { text: "Mantengo la esperanza aunque haya retos.", strength: "optimismo" },
  { text: "Pienso antes de hablar.", strength: "prudencia" },
  { text: "Tomo mis decisiones con cuidado.", strength: "prudencia" },
  { text: "Me doy cuenta de lo que sienten los demás.", strength: "empatia" },
  { text: "Sé qué decir para que la gente se sienta bien.", strength: "empatia" },
];

// ─── Autocompasión, forma corta (12 preguntas, privada) ───
export const SCS_SF = [
  { text: "Cuando fallo en algo importante para mí, me invade la sensación de no ser suficiente.", key: "reverse" },
  { text: "Intento ser comprensivo/a y paciente con las partes de mi personalidad que no me gustan.", key: "direct" },
  { text: "Cuando pasa algo doloroso, intento ver la situación con equilibrio.", key: "direct" },
  { text: "Cuando me siento mal, tiendo a pensar que casi todos son más felices que yo.", key: "reverse" },
  { text: "Intento ver mis fallas como parte de ser humano.", key: "direct" },
  { text: "Cuando paso por un momento muy difícil, me doy el cariño y la ternura que necesito.", key: "direct" },
  { text: "Cuando algo me molesta, intento mantener mis emociones en equilibrio.", key: "direct" },
  { text: "Cuando fallo en algo importante para mí, tiendo a sentirme solo/a en eso.", key: "reverse" },
  { text: "Cuando me siento mal, me quedo dándole vueltas a todo lo que está mal.", key: "reverse" },
  { text: "Cuando siento que no soy suficiente, me recuerdo que casi todo el mundo se siente así a veces.", key: "direct" },
  { text: "Juzgo con dureza mis propios defectos.", key: "reverse" },
  { text: "Soy impaciente con las partes de mi personalidad que no me gustan.", key: "reverse" },
];

export const AUTOCOMPASION_NIVELES = {
  baja: {
    label: "Te tratas con dureza",
    emoji: "🌧️",
    desc: "Cuando algo sale mal, tu voz interna suele ser exigente. La buena noticia: la amabilidad contigo se entrena.",
    tip: "La próxima vez que falles, pregúntate: ¿qué le diría a mi mejor amigo/a si le pasara esto?",
  },
  media: {
    label: "A veces te cuidas, a veces te exiges",
    emoji: "⛅",
    desc: "Sabes ser amable contigo, pero en los días difíciles se te olvida.",
    tip: "Cuando notes que te estás regañando, pon una mano en el pecho y respira tres veces antes de seguir.",
  },
  alta: {
    label: "Te tratas con cariño",
    emoji: "☀️",
    desc: "Cuando fallas, te hablas con paciencia. Esa paciencia se nota también con tu pareja.",
    tip: "Comparte con tu pareja una frase que te dices en los días difíciles.",
  },
};

// ─── CSI-4: ¿Cómo estamos? (check-in mensual, privado) ───
const SI_NO = ["Nada", "Un poco", "Algo", "Bastante", "Casi totalmente", "Totalmente"];
export const CSI_4 = [
  {
    text: "Considerando todo, ¿qué tan feliz te sientes en tu relación?",
    options: opts(["Nada feliz", "Bastante infeliz", "Un poco infeliz", "Feliz", "Muy feliz", "Extremadamente feliz", "Perfecta"], 0),
  },
  { text: "Tengo una relación cálida y cómoda con mi pareja.", options: opts(SI_NO, 0) },
  { text: "¿Qué tan gratificante es tu relación?", options: opts(SI_NO, 0) },
  { text: "En general, ¿qué tan satisfecho/a estás con tu relación?", options: opts(SI_NO, 0) },
];
export const CSI_MAX = 21;
export const CSI_CORTE = 13.5; // por debajo: insatisfacción notable (Funk y Rogge, 2007)
