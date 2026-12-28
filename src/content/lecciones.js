// Lecciones diarias.

export const DAILY_LESSONS = [
  { id:"love_languages", emoji:"💝", title:"Los 5 lenguajes del amor",
    tag:"Gary Chapman",
    fullCardImages: true,
    cardsHaveDots: true,
    intro:"A cada quien le llega el cariño de forma distinta. Puedes esforzarte muchísimo y que tu pareja ni lo note, porque lo suyo es otra cosa.",
    sections:[
      { title:"1. Palabras de afirmación", icon:"💬", body:"Decir “te amo”, “qué bien te ves hoy”, “gracias por existir”. A quien le gusta esto, una frase bonita le dura todo el día. Una fea, también." },
      { title:"2. Tiempo de calidad", icon:"⏱", body:"Hacer algo juntos y platicar, sin celular. Una hora con el celular en otro cuarto vale más que un día entero a medias." },
      { title:"3. Regalos", icon:"🎁", body:"Un café, una flor, un meme. El precio da igual: lo que gusta es saber que te acordaste." },
      { title:"4. Actos de servicio", icon:"🛠", body:"Hacer algo sin que te lo pidan: lavar los trastes, preparar el desayuno, quitarle un pendiente. Hay a quien un “yo lo hago” le llega más que un “te amo”." },
      { title:"5. Contacto físico", icon:"🤝", body:"Abrazos, tomarse de la mano, un beso de buenos días. Hay cosas que se dicen mejor sin hablar." },
    ],
    reflect:"¿Cuál es tu lenguaje principal? ¿Y el de tu pareja? ¿Los han hablado?",
    illustrations:[
      "/lessons/love_languages_cards/1.jpg",
      "/lessons/love_languages_cards/2.jpg",
      "/lessons/love_languages_cards/3.jpg",
      "/lessons/love_languages_cards/4.jpg",
      "/lessons/love_languages_cards/5.jpg",
      "/lessons/love_languages_cards/6.jpg",
      "/lessons/love_languages_cards/7.jpg"
    ] },

  { id:"four_horsemen", emoji:"🌩", title:"Los 4 Jinetes que dañan la relación",
    tag:"John Gottman",
    fullCardImages: true,
    intro:"En los estudios de John Gottman, estos 4 patrones aparecían más en las parejas que terminaban separándose. Reconocerlos ayuda a cambiarlos.",
    sections:[
      { title:"1. Crítica", icon:"🗡", body:"Es atacar a la persona en lugar de hablar de lo que hizo: “Nunca piensas en nadie”. Prueba con lo que pasó y cómo te sentiste: “Me molestó que no avisaras”." },
      { title:"2. Desprecio", icon:"👀", body:"Es el que más daña: burlarse, poner los ojos en blanco, el sarcasmo que lastima. Ayuda decirse seguido lo que sí les gusta del otro." },
      // APROBADO 27 dic 2026: mismo texto que las tarjetas 4.jpg y 5.jpg
      { title:"3. Ponerse a la defensiva", icon:"🛡", body:"Es justificarte o regresar la culpa cuando tu pareja te dice algo que le dolió. Por ejemplo: “Yo no soy el problema, tú eres el problema”. Escucha primero y reconoce tu parte, aunque sea pequeña." },
      { title:"4. Cerrarse", icon:"🧱", body:"Es quedarse en silencio, voltear a otro lado o irse sin decir nada. Muchas veces pasa porque la emoción ya es demasiada, aunque parezca que no te importa. Pide una pausa de al menos 20 minutos y di a qué hora van a retomar la plática." },
    ],
    reflect:"¿Reconocen alguno de estos patrones en sus discusiones? ¿Cuál aparece más?",
    illustrations:[
      "/lessons/four_horsemen_cards/1.jpg",
      "/lessons/four_horsemen_cards/2.jpg",
      "/lessons/four_horsemen_cards/3.jpg",
      "/lessons/four_horsemen_cards/4.jpg",
      "/lessons/four_horsemen_cards/5.jpg",
      "/lessons/four_horsemen_cards/6.jpg"
    ] },

  { id:"de_escalation", emoji:"🕊", title:"Las señales antes de una pelea",
    tag:"Gottman · EFT",
    fullCardImages: true,
    intro:"Los desacuerdos son normales. El problema es cuando se convierten en discusiones o peleas llenas de gritos y acusaciones. Casi siempre hay señales antes de que eso pase. Si aprenden a notarlas, pueden parar antes de decir algo que lastime.",
    sections:[
      { title:"1. Empezar suavemente", icon:"🌱", body:"Una plática que empieza con un ataque casi siempre termina mal, porque el otro se defiende. Di cómo te sientes y qué necesitas: “Ya no puedo con todo lo de la casa, ¿me ayudas con la cena hoy?”" },
      { title:"2. Un tema a la vez", icon:"📌", body:"Cuando hay enojo, dan ganas de sacar todo: “y además aquella vez…”. Elijan de qué van a hablar hoy y quédense ahí. Lo demás lo platican otro día." },
      { title:"3. Escuchar antes de contestar", icon:"👂", body:"Antes de contestar, di lo que entendiste: “O sea que te dolió que llegara tarde, ¿es eso?”. Cuando alguien siente que le escuchan, le baja al enojo." },
      { title:"4. Reconocer cuando el cuerpo ya no puede", icon:"💓", body:"Se te acelera el corazón, te da calor y ya no piensas bien. Avísale a tu pareja: “Me estoy alterando y no quiero lastimarte, ¿le seguimos en un rato?”" },
      { title:"5. Otra vez el mismo pleito", icon:"🔄", body:"Muchas parejas repiten la misma pelea: una persona reclama, la otra se cierra, y entre más se cierra una, más reclama la otra. Cuando lo noten, díganlo: “Ya estamos otra vez en lo mismo”. Así pueden buscar juntos cómo salir de ahí." },
    ],
    reflect:"¿Cómo empiezan casi siempre sus discusiones? ¿Qué sienten en el cuerpo antes de que se salga de control? ¿Con qué palabra o seña podrían avisarse que hay que bajarle?",
    illustrations:[
      "/lessons/de_escalation_cards/1.jpg",
      "/lessons/de_escalation_cards/2.jpg",
      "/lessons/de_escalation_cards/3.jpg",
      "/lessons/de_escalation_cards/4.jpg",
      "/lessons/de_escalation_cards/5.jpg",
      "/lessons/de_escalation_cards/6.jpg",
      "/lessons/de_escalation_cards/7.jpg"
    ] },

  { id:"repair_attempts", emoji:"🛠", title:"La reparación después de pelear",
    tag:"Gottman · EFT",
    fullCardImages: true,
    intro:"Todas las parejas pelean. A las que les va bien también, pero después buscan cómo arreglarlo.",
    sections:[
      { title:"Pausar a tiempo", icon:"⏸", body:"Si sienten el corazón a mil, paren. Dense 20 o 30 minutos para que el cuerpo se calme y luego retomen la plática." },
      { title:"Asumir tu parte", icon:"🪞", body:"Piensa qué parte te toca, aunque sea chiquita, y dila. Es más fácil hablar cuando nadie tiene que defenderse." },
      { title:"Intentar reparar", icon:"🤍", body:"Puede ser algo muy sencillo: “Perdón, me pasé”, “Te escucho”, “¿Paramos tantito?”. Para Gottman, estos intentos son de lo que más cuida a una pareja." },
      { title:"Volver a acercarse", icon:"💞", body:"Ya que lo hablaron, búsquense: un abrazo largo, unas palabras lindas o hacer algo juntos. Ayuda a sentir que siguen bien." },
    ],
    reflect:"¿Qué hacen ustedes para contentarse? ¿Qué les funciona?",
    illustrations:[
      "/lessons/repair_attempts_cards/1.jpg",
      "/lessons/repair_attempts_cards/2.jpg",
      "/lessons/repair_attempts_cards/3.jpg",
      "/lessons/repair_attempts_cards/4.jpg",
      "/lessons/repair_attempts_cards/5.jpg",
      "/lessons/repair_attempts_cards/6.jpg"
    ] },

  { id:"emotional_flooding", emoji:"🌊", title:"La inundación emocional",
    fullCardImages: true,
    tag:"Neurociencia · Gottman",
    intro:"A veces una pelea explota porque el cuerpo ya no puede más, aunque se quieran mucho. Se pone en alerta y pensar con calma se vuelve muy difícil.",
    sections:[
      { title:"El cuerpo en alerta", icon:"🧠", body:"El corazón se acelera a más de 100 latidos por minuto, te da calor y se te nubla la cabeza. Así cuesta mucho escuchar y hablar bien." },
      { title:"Seguirle no ayuda", icon:"🪤", body:"Si le siguen así, van a decir cosas que lastiman y casi nada se va a entender. Es como querer platicar con la alarma sonando." },
      { title:"La pausa", icon:"💛", body:"A veces, cuando alguien pide una pausa, parece que se está yendo. Por eso digan cuándo regresan: “Dame 20 minutos para calmarme y lo hablamos bien”." },
      { title:"La calma de vuelta", icon:"🍃", body:"Sal a caminar o respira lento. Deja el celular y no sigas ensayando lo que le vas a contestar, porque así el enojo no baja." },
    ],
    reflect:"¿Cómo notan que ya no pueden más? ¿Qué palabra o seña quieren usar para pedir una pausa?",
    illustrations:[
      "/lessons/emotional_flooding_cards/1.jpg",
      "/lessons/emotional_flooding_cards/2.jpg",
      "/lessons/emotional_flooding_cards/3.jpg",
      "/lessons/emotional_flooding_cards/4.jpg",
      "/lessons/emotional_flooding_cards/5.jpg",
      "/lessons/emotional_flooding_cards/6.jpg"
    ] },

  { id:"bids_connection", emoji:"🎣", title:"Las ofertas de conexión",
    fullCardImages: true,
    tag:"John Gottman",
    intro:"Gottman vio que a las parejas felices se les nota en cosas de todos los días, como voltear cuando el otro les habla.",
    sections:[
      { title:"Hacer una oferta", icon:"🌱", body:"Es cuando alguien busca al otro, aunque sea con algo chiquito: “Mira este meme”, “Hoy estuvo pesado”, “Tengo hambre”." },
      { title:"Girar hacia", icon:"✅", body:"Es hacerle caso: voltear, preguntar, reírse juntos. En los estudios de Gottman, las parejas estables lo hacían el 86% de las veces." },
      { title:"Girar en contra", icon:"❌", body:"Es contestar feo: “Siempre me interrumpes”. Si pasa seguido, al otro se le quitan las ganas de buscarte." },
      { title:"Girar lejos", icon:"😶", body:"Es no contestar o seguir en el celular. Pasa muchísimo, casi siempre sin darnos cuenta, y también lastima." },
    ],
    reflect:"¿Se hacen caso cuando se buscan? ¿Cuándo fue la última vez que les salió bien?",
    illustrations:[
      "/lessons/bids_connection_cards/1.jpg",
      "/lessons/bids_connection_cards/2.jpg",
      "/lessons/bids_connection_cards/3.jpg",
      "/lessons/bids_connection_cards/4.jpg",
      "/lessons/bids_connection_cards/5.jpg",
      "/lessons/bids_connection_cards/6.jpg"
    ] },

  { id:"attachment_styles", emoji:"🧩", title:"Los estilos de apego",
    tag:"Bowlby · Ainsworth",
    intro:"Lo que viviste en tu infancia con quienes te cuidaban se nota en cómo quieres hoy. Verlo ayuda a entender muchas peleas.",
    sections:[
      { title:"Apego seguro", icon:"🏠", body:"Le gusta la cercanía y también tener su espacio. Pide lo que necesita sin tanto miedo. Es más común cuando hubo alguien que casi siempre estaba ahí." },
      { title:"Apego ansioso", icon:"🌀", body:"Le da miedo que le dejen y necesita oír seguido que todo está bien. Si tardan en contestarle, piensa que algo pasa." },
      { title:"Apego evitativo", icon:"🚪", body:"Le incomoda depender de alguien y se cierra cuando hay mucha cercanía. Aprendió a arreglárselas sin ayuda porque confiar le salió caro." },
      { title:"Apego desorganizado", icon:"🌩", body:"Quiere cercanía y al mismo tiempo le da mucho miedo. Es más común en personas que vivieron cosas muy difíciles en su infancia." },
    ],
    reflect:"¿Se reconocen en alguno? ¿Qué pasa cuando se juntan las dos formas?",
    illustrations:[
      "/lessons/attachment_styles-0.png",
    "/lessons/attachment_styles-1.png",
    "/lessons/attachment_styles-2.png",
    "/lessons/attachment_styles-3.png",
    "/lessons/attachment_styles-4.png",
    "/lessons/attachment_styles-5.png"
    ] },

  { id:"positive_sentiment", emoji:"☀️", title:"El cochinito del cariño",
    fullCardImages: true,
    tag:"Gottman",
    intro:"Gottman observó que las parejas estables tienen unos cinco momentos buenos por cada uno malo cuando discuten.",
    sections:[
      { title:"El banco emocional", icon:"🏦", body:"Imaginen una alcancía. Lo bonito mete monedas; una pelea o un comentario feo las saca. Conviene tener algo guardado para los días difíciles." },
      { title:"La proporción 5 a 1", icon:"✨", body:"Van a pelear de todos modos, y está bien. Si hay muchos momentos buenos guardados, una pelea pesa menos." },
      { title:"Los depósitos", icon:"💰", body:"Dar las gracias, reírse juntos, mandar un mensaje de buenos días, acordarse de algo que te contó. Lo chiquito cuenta." },
      { title:"Los mapas del amor", icon:"🔍", body:"Así le dice Gottman a conocer la vida de tu pareja: qué le da miedo, qué sueña, cómo se llama su jefa, qué le preocupa esta semana." },
    ],
    reflect:"¿Cómo anda su alcancía? ¿Le están metiendo o le están sacando más?",
    illustrations:[
      "/lessons/positive_sentiment_cards/1.jpg",
      "/lessons/positive_sentiment_cards/2.jpg",
      "/lessons/positive_sentiment_cards/3.jpg",
      "/lessons/positive_sentiment_cards/4.jpg",
      "/lessons/positive_sentiment_cards/5.jpg",
      "/lessons/positive_sentiment_cards/6.jpg"
    ] },
  { id:"lesson8", emoji:"🌻", title:"La regla de los 5 gestos al día",
    fullCardImages: true,
  tag:"Gottman · Actos de bondad",
  intro:"Las parejas felices también pelean. John Gottman vio que tienen muchos más momentos buenos que malos: unos cinco por cada uno.",
  sections:[
    { title:"El colchón de 5 a 1", body:"Por cada crítica, silencio frío o discusión, las parejas que duran tienen al menos cinco momentos buenos. Funcionan como un colchón cuando algo sale mal." },
    { title:"Los niveles según Gottman", body:"0 a 5 interacciones positivas al día: zona de riesgo. 5 a 7: zona saludable. 7 a 12: parejas más unidas, su banco emocional está lleno." },
    { title:"Los gestos que cuentan", body:"Despedirse con cariño antes de salir, preguntar cómo estuvo el día y escuchar, mandar un “pienso en ti”, reírse juntos, dar las gracias sin prisa." },
    { title:"La alarma del 5 a 1", body:"Pongan una alarma diaria llamada '5:1'. Cuando suene, hagan algo lindo por el otro. Con dos minutos alcanza." },
  ],
  reflect:"¿Cuántos momentos buenos creen que tienen al día? ¿Qué detalle podrían sumar mañana?",
    illustrations:[
      "/lessons/lesson8_cards/1.jpg",
      "/lessons/lesson8_cards/2.jpg",
      "/lessons/lesson8_cards/3.jpg",
      "/lessons/lesson8_cards/4.jpg",
      "/lessons/lesson8_cards/5.jpg",
      "/lessons/lesson8_cards/6.jpg"
    ] },

  // ═══════════════════════════════════════════════════════════════════════════════
  // NUEVAS 5 LECCIONES BASADAS EN EVIDENCIA TERAPÉUTICA
  // ═══════════════════════════════════════════════════════════════════════════════

  { id:"cognitive_restructuring", emoji:"🧠", title:"La reestructuración cognitiva",
  tag:"TCC · Terapia Cognitivo-Conductual",
  intro:"Lo que piensas de algo cambia mucho cómo te cae. Si revisas una idea antes de creértela, te ahorras varias peleas.",
  sections:[
    { title:"El triángulo TCC", icon:"🔺", body:"Lo que piensas influye en lo que sientes y en lo que haces. Tu pareja no te contesta: si piensas “me está ignorando”, te enojas. Si piensas “trae mucho trabajo”, te calmas." },
    { title:"Las distorsiones comunes", icon:"👓", body:"Adivinar lo que piensa: “Ya sé que no quiere verme”. Siempre o nunca: “Nunca me escucha”. Todo es por mí: “Es mi culpa”. Ya no tiene arreglo: “Esto se acabó”. Poner etiquetas: “Es egoísta”." },
    { title:"La técnica del detective", icon:"🔍", body:"Cuando una idea te haga sentir mal, investígala: ¿qué pruebas tengo?, ¿qué pruebas hay en contra?, ¿qué le diría a alguien que quiero?, ¿pudo ser otra cosa?" },
    { title:"La práctica diaria", icon:"✍️", body:"Durante una semana, cuando pienses algo feo de tu pareja, anótalo y busca otras 3 explicaciones. Fíjate si cambia lo que sientes." },
  ],
  reflect:"¿Qué idea negativa sobre tu pareja se te repite? ¿Se te ocurren otras 2 explicaciones?",
    illustrations:[
      "/lessons/cognitive_restructuring-0.png",
    "/lessons/cognitive_restructuring-1.png",
    "/lessons/cognitive_restructuring-2.png",
    "/lessons/cognitive_restructuring-3.png",
    "/lessons/cognitive_restructuring-4.png",
    "/lessons/cognitive_restructuring-5.png"
    ] },

  { id:"acceptance_commitment", emoji:"🌊", title:"La aceptación y el compromiso",
    fullCardImages: true,
  tag:"ACT · Terapia de Aceptación y Compromiso",
  intro:"Lo que sientes no lo eliges, y lo que siente tu pareja tampoco. Sí puedes elegir qué haces con eso. En esta terapia se practica sentir lo incómodo y aun así actuar como te importa.",
  sections:[
    { title:"La pelota bajo el agua", icon:"🌊", body:"Aguantar una emoción a la fuerza es como hundir una pelota en el agua: cansa y al final sale disparada. Si dejas de pelear con ella, te queda energía para lo que sí puedes cambiar." },
    { title:"Tomar distancia de una idea", icon:"💭", body:"Pensar algo no lo vuelve cierto. En lugar de “mi pareja no me quiere”, prueba: “estoy teniendo el pensamiento de que mi pareja no me quiere”. Así es más fácil ver que es una idea." },
    { title:"Los valores y las metas", icon:"🎯", body:"Una meta: 'Que mi pareja me hable más'. Un valor: 'Ser alguien que escucha'. La meta depende de tu pareja. El valor depende de ti, y lo puedes practicar hoy." },
    { title:"El ejercicio de los 5 años", icon:"⏳", body:"Imagina que es tu aniversario de 5 años. ¿Qué tipo de pareja quieres haber sido? ¿Cómo quieres que te recuerden? Haz hoy una cosa que haría esa persona, aunque cueste." },
  ],
  reflect:"¿Con qué emoción has estado peleando? ¿Qué harías si la dejaras estar y actuaras como te importa?",
    illustrations:[
      "/lessons/acceptance_commitment_cards/1.jpg",
      "/lessons/acceptance_commitment_cards/2.jpg",
      "/lessons/acceptance_commitment_cards/3.jpg",
      "/lessons/acceptance_commitment_cards/4.jpg",
      "/lessons/acceptance_commitment_cards/5.jpg",
      "/lessons/acceptance_commitment_cards/6.jpg"
    ] },

  { id:"emotional_regulation", emoji:"🎭", title:"La regulación emocional",
  tag:"DBT · Terapia Dialéctica Conductual",
  intro:"Cuando el enojo sube mucho, es fácil decir algo que lastima. Aquí hay formas de bajarle antes de contestar.",
  sections:[
    { title:"La técnica STOP", icon:"🛑", body:"Son cuatro pasos para cuando sientas que vas a explotar: frena, respira, observa qué te pasa y luego elige qué hacer." },
    { title:"La regla de los 20 minutos", icon:"⏱️", body:"Después de alterarse, el cuerpo tarda unos 20 minutos en calmarse. Antes de eso, mejor no intentes resolver nada. Sal a caminar y regresa cuando puedas pensar bien." },
    { title:"La técnica TIPP", icon:"🧊", body:"T - Temperatura (agua fría en la cara activa el buceo reflejo y calma). I - Intenso ejercicio (30 saltos, correr). P - Paced breathing (4-7-8). P - Progressive muscle relaxation (tensar y soltar músculos)." },
    { title:"Primero, reconocer lo que siente", icon:"💚", body:"Antes de buscar soluciones, dile: “Entiendo que te moleste, tiene sentido”. Puedes decirlo aunque lo veas distinto, y ayuda mucho a que la plática no se vuelva pelea." },
  ],
  reflect:"¿Cuál crees que te serviría más? ¿Cuándo la puedes probar esta semana?",
    illustrations:[
      "/lessons/emotional_regulation-0.png",
    "/lessons/emotional_regulation-1.png",
    "/lessons/emotional_regulation-2.png",
    "/lessons/emotional_regulation-3.png",
    "/lessons/emotional_regulation-4.png",
    "/lessons/emotional_regulation-5.png"
    ] },

  { id:"couples_communication", emoji:"💬", title:"La comunicación no violenta",
    fullCardImages: true,
  tag:"Rosenberg · Terapia de Pareja",
  intro:"Marshall Rosenberg propuso cuatro pasos para decir lo que te molesta sin atacar ni culpar.",
  sections:[
    { title:"1. Observar sin evaluar", icon:"👁️", body:"Cuenta lo que pasó, como si lo hubiera grabado una cámara. En lugar de “Nunca me ayudas”, di “Esta semana lavé los trastes 5 veces”. Así es más fácil que te escuche." },
    { title:"2. Identificar sentimientos", icon:"💙", body:"Di cómo te sientes tú. En lugar de “Me ignoras”, prueba “Me siento triste cuando pasamos poco tiempo juntos”." },
    { title:"3. Reconocer necesidades", icon:"🌱", body:"Piensa qué te hace falta. Si sientes soledad, quizá quieres más tiempo juntos. Si traes frustración, quizá necesitas ayuda. Dilo sin exigir." },
    { title:"4. Pedir algo concreto", icon:"🙏", body:"Pide algo que se pueda hacer. “Quiero que me quieras más” no dice cómo. “¿Platicamos 20 minutos sin celular hoy en la noche?” sí, y tu pareja puede proponer otra cosa." },
  ],
  reflect:"Piensa en algo que te molesta de tu pareja. ¿Cómo lo dirías con los 4 pasos?",
    illustrations:[
      "/lessons/couples_communication_cards/1.jpg",
      "/lessons/couples_communication_cards/2.jpg",
      "/lessons/couples_communication_cards/3.jpg",
      "/lessons/couples_communication_cards/4.jpg",
      "/lessons/couples_communication_cards/5.jpg",
      "/lessons/couples_communication_cards/6.jpg"
    ] },

  { id:"intimacy_vulnerability", emoji:"🔓", title:"Abrirte con tu pareja",
    fullCardImages: true,
  tag:"Brené Brown · Terapia Emocional",
  intro:"Contar lo que te da miedo o te da pena también acerca. Brené Brown lleva años estudiándolo.",
  sections:[
    { title:"El mito de la fortaleza", icon:"🏰", body:"Mucha gente cree que si muestra lo que siente se va a ver débil. Casi siempre pasa otra cosa: cuando dices “me da miedo perderte”, tu pareja te siente más cerca." },
    { title:"Con algo chiquito basta", icon:"✨", body:"No tiene que ser una gran confesión. Puede ser “Hoy sentí que no doy una en el trabajo”, “Me da miedo envejecer” o “A veces pienso que no soy suficiente para ti”." },
    { title:"La respuesta que acerca", icon:"🤲", body:"Cuando tu pareja te cuente algo así, primero escucha y deja las soluciones para después. En lugar de “no es para tanto”, di “Gracias por contarme” o “Aquí estoy”." },
    { title:"El ciclo de la intimidad", icon:"🔄", body:"Te cuento algo, me respondes con cariño y la próxima vez me animo a contarte más. Así se va haciendo la confianza. Alguien tiene que empezar, y puedes ser tú." },
  ],
  reflect:"¿Cuándo fue la última vez que le contaste a tu pareja algo que te costaba? ¿Cómo respondió? ¿Qué cosa chiquita podrías contarle hoy?",
    illustrations:[
      "/lessons/intimacy_vulnerability_cards/1.jpg",
      "/lessons/intimacy_vulnerability_cards/2.jpg",
      "/lessons/intimacy_vulnerability_cards/3.jpg",
      "/lessons/intimacy_vulnerability_cards/4.jpg",
      "/lessons/intimacy_vulnerability_cards/5.jpg",
      "/lessons/intimacy_vulnerability_cards/6.jpg"
    ] },

  // Lección nueva: solo existe como semilla (semilla15.config.js).
  // sinRonda: no reparte de nuevo las preguntas y acuerdos del Camino, para no moverle nada a quien ya va avanzado.
  { id:"stress_together", emoji:"☂️", title:"Un mal día, en equipo", sinRonda: true,
  tag:"Bodenmann · Afrontamiento en pareja",
  intro:"La chamba, la escuela o el dinero cansan. Ese cansancio pesa menos cuando se comparte.",
  sections: [], illustrations: [] }
];
