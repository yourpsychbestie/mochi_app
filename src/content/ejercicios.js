// Ejercicios en pareja, habilidades, niveles y premios de cofre.

export const EXERCISE_SKILLS = {
  comunicacion: { emoji: "🗣️", label: "Comunicación", color: "#5ab8c8", desc: "Hablar, escuchar y validar" },
  confianza:    { emoji: "🛡️", label: "Confianza",    color: "#7a9ad9", desc: "Vulnerabilidad y seguridad" },
  pasion:       { emoji: "🔥", label: "Pasión",       color: "#e8907a", desc: "Aprecio, deseo y juego" },
  calma:        { emoji: "🧘", label: "Calma",        color: "#8ac89a", desc: "Presencia y regulación" },
};

export const DIFFICULTY_EMOJI = { 1: "🌱", 2: "🌿", 3: "🌸" };

export const DIFFICULTY_LABEL = { 1: "Semilla", 2: "Brote", 3: "Flor" };

// XP needed per skill level (cumulative thresholds)
export const SKILL_XP_PER_EX = 25;

export const SKILL_LEVELS = [0, 50, 120, 220, 350, 500];

// Chest configuration
export const CHEST_INTERVAL = 3; // every N exercises completed by both

export const CHEST_REWARDS = [
  { type: "bamboo", amount: 80, label: "80 bambú", emoji: "🌿" },
  { type: "bamboo", amount: 120, label: "120 bambú", emoji: "🌿" },
  { type: "garden", itemId: "love_stone", label: "Piedra del amor", emoji: "💎" },
  { type: "accessory", itemId: "hat_love", label: "Corona de corazones", emoji: "💖" },
  { type: "bamboo", amount: 150, label: "150 bambú", emoji: "🌿" },
  { type: "garden", itemId: "wishing_tree", label: "Árbol de los deseos", emoji: "🌳" },
  { type: "accessory", itemId: "glasses_love", label: "Lentes enamorados", emoji: "😍" },
  { type: "garden", itemId: "heart_gate", label: "Arco del amor", emoji: "💒" },
];

export const EXERCISES = [
  {id:"validacion",emoji:"💬",title:"Tiene sentido que te sientas así",tags:"DBT · Sistémica",bamboo:40,time:"15 min",skill:"comunicacion",zone:"bosque",difficulty:2,
    desc:"Van a practicar decir “tiene sentido que sientas eso”, sin defenderse ni explicar, aunque lo vean distinto. En terapia se llama validar.",
    instructions:["Abran Mochi en sus celulares al mismo tiempo","Persona A escribe algo que le molestó hace poco","Persona B responde que tiene sentido, sin defenderse ni explicar","En el siguiente turno, cambien de lugar","Al terminar, cuéntense cómo se sintieron"],
    phases:[
      {role:0,q:"Persona A: Cuenta algo que te molestó esta semana (no tiene que ser sobre tu pareja).",ph:"Esta semana me sentí… cuando…",hint:"Habla de lo que sentiste tú. Ej. “Me puse triste cuando…”"},
      {role:1,q:"Persona B: Contéstale con “Tiene sentido porque…”",ph:"Tiene sentido porque…",hint:"No tienes que estar de acuerdo. Basta con reconocer lo que siente."},
      {role:0,q:"Persona A: ¿Sentiste que te entendió?",ph:"Sentí que me entendías cuando…"},
      {role:1,q:"Persona B: Te toca. Cuenta algo que hayas sentido.",ph:"Esta semana yo sentí…"},
      {role:0,q:"Persona A: Dile por qué tiene sentido lo que siente.",ph:"Tiene sentido porque…"},
      {role:1,q:"Persona B: ¿Qué sentiste cuando te lo dijo?",ph:"Eso me hizo sentir…"},
    ]},
  {id:"ojos",emoji:"👁",title:"Cuatro minutos mirándose",tags:"ACT · Arthur Aron",bamboo:30,time:"5 min",skill:"pasion",zone:"pradera",difficulty:1,
    desc:"Se miran a los ojos 4 minutos, sin hablar. Arthur Aron lo usó en sus estudios sobre cercanía entre desconocidos. Al principio da risa, y está bien.",
    instructions:["Abran Mochi al mismo tiempo en sus celulares","Aquí no se habla: solo se escribe","Escriban qué sienten ahorita al pensar en el otro","Lean la respuesta del otro en silencio","Al final, díganse en una palabra cómo se sintieron"],
    timer:240,timerLabel:"Mírense a los ojos en silencio",
    beforeTimer:["Siéntense frente a frente, muy cerca.","Pongan el teléfono entre los dos.","Sonreír se vale. Hablar, no.","Presionen INICIAR cuando estén listos."],
    afterPrompts:[{role:0,ph:"Una palabra para lo que sentí…"},{role:1,ph:"Lo que vi en tus ojos fue…"}]},
  {id:"espejo",emoji:"🪞",title:"El espejo",tags:"Imago · Narrativa",bamboo:35,time:"20 min",skill:"comunicacion",zone:"bosque",difficulty:2,
    desc:"Antes de contestar, dices lo que entendiste para ver si le captaste bien. Viene de la terapia Imago, de Harville Hendrix.",
    instructions:["Persona A escribe algo importante que quiera contar","Persona B dice lo que entendió","Persona A dice si era eso o lo aclara","Persona B reconoce lo que siente Persona A, sin dar consejos","En la siguiente ronda, cambien de lugar"],
    phases:[
      {role:0,q:"Persona A: Algo que quieras que tu pareja entienda mejor.",ph:"Quiero que entiendas que…"},
      {role:1,q:"Persona B: Di lo que entendiste.",ph:"Lo que entendí es… ¿Era eso?",hint:"Usa sus mismas palabras, sin agregar nada."},
      {role:0,q:"Persona A: ¿Sentiste que te escuchó bien?",ph:"Sí era eso… / Faltó que…"},
      {role:1,q:"Persona B: Dile por qué tiene sentido.",ph:"Tiene sentido porque…"},
      {role:1,q:"Persona B: Ahora cuenta tú.",ph:"Quiero que entiendas que…"},
      {role:0,q:"Persona A: Di lo que entendiste.",ph:"Lo que entendí es…"},
      {role:1,q:"¿Qué sentiste al oír tus palabras en su voz?",ph:"De este ejercicio me llevo…"},
    ]},
  {id:"apreciacion",emoji:"💝",title:"Tres cosas que me gustan de ti",tags:"Gottman · TCC+",bamboo:25,time:"10 min",skill:"pasion",zone:"pradera",difficulty:1,
    desc:"Díganse cosas que les gustan del otro, con detalle. Un “me caes bien” se olvida rápido; “me guardaste el último taco” no.",
    instructions:["Cada quien piensa en 3 cosas que le gustan del otro","Díganlas por turnos, una a la vez","Quien la recibe dice gracias y cómo le hizo sentir","Nada de “ay, no es cierto”","Si da pena, también se vale"],
    phases:[
      {role:0,q:"Persona A: Dile algo que te gustó que hiciera, con detalle.",ph:"Me gustó mucho cuando…",hint:"Por ejemplo: “me preparaste café el martes”"},
      {role:1,q:"Persona B: Dale las gracias y dile cómo te hizo sentir.",ph:"Gracias. Eso me hizo sentir…"},
      {role:1,q:"Persona B: Ahora dile tú algo que te gustó que hiciera.",ph:"Me gustó mucho cuando tú…"},
      {role:0,q:"Persona A: Dale las gracias y dile cómo te hizo sentir.",ph:"Gracias. Eso me hizo sentir…"},
      {role:0,q:"Persona A: Algo que admiras mucho de tu pareja.",ph:"Lo que más admiro de ti es…"},
      {role:1,q:"¿Cómo se sienten después?",ph:"Hacer esto juntos me hace sentir que nuestra relación…"},
    ]},
  {id:"respiracion",emoji:"🌬",title:"Respirar al mismo ritmo",tags:"ACT · Mindfulness",bamboo:20,time:"8 min",skill:"calma",zone:"pradera",difficulty:1,
    desc:"Respirar lento, sacando el aire más despacio de como entra, ayuda al cuerpo a calmarse. Aquí lo hacen al mismo tiempo.",
    instructions:["Busquen un lugar tranquilo","Escriban cómo se sienten ahorita, tal cual","El otro lee y acompaña, sin dar consejos","Pídanse una cosa que necesiten hoy","Terminen con un emoji de cómo se sienten"],
    timer:300,timerLabel:"4 seg inhalar · 2 sostener · 6 exhalar",
    beforeTimer:["Siéntense uno detrás del otro.","El de atrás coloca su mano en la espalda.","Sigan el ritmo 4-2-6 juntos.","Presionen INICIAR."],
    afterPrompts:[{role:0,ph:"Después de respirar juntos, siento…"},{role:1,ph:"Al respirar contigo noté…"}]},
  {id:"carta",emoji:"✉️",title:"La carta a mi herida",tags:"Narrativa · TCC",bamboo:60,time:"30 min",skill:"confianza",zone:"cueva",difficulty:3,
    desc:"Algunas ideas sobre el amor vienen de la infancia y todavía pesan. Cada quien escribe su carta y luego comparte solo lo que quiera.",
    instructions:["Cada uno escribe su carta por separado (tómense 10-15 min)","Compartan aquí solo lo que quieran","El otro solo lee y acompaña, sin dar consejos","No hay respuestas correctas","Terminen con un mensaje de cariño"],
    isEscritura:true,
    instruccion:"Escribe una carta a tu herida de infancia. Comienza: 'Querida [soledad / miedo al abandono…], sé que estás ahí porque...'",
    prompts:["¿Cómo y cuándo apareciste en mi vida?","¿Qué me hiciste creer sobre el amor?","¿En qué te noto hoy, en mi relación?","¿Qué te quiero decir ahora que ya crecí?"],
    afterPrompts:[{role:0,ph:"Compartir esto me hizo sentir…"},{role:1,ph:"Después de escucharte, entiendo mejor que…"}]},
  {id:"suenos",emoji:"🌙",title:"El mapa de sueños",tags:"Narrativa · Positiva",bamboo:35,time:"15 min",skill:"confianza",zone:"cueva",difficulty:2,
    desc:"Cuéntense qué sueñan, aunque suene lejano. Saberlo ayuda a echarse la mano.", // APROBADO 25 dic 2026: sin la cifra "3x", que no tenía fuente
    instructions:["Cada quien piensa en 3 sueños suyos","Cuéntenlos sin juzgar ni ponerse prácticos","Vean en cuáles coinciden","Elijan uno que se les antoje a los dos","Díganse qué les gustó de los sueños del otro"],
    phases:[
      {role:0,q:"Persona A: Un sueño que tienes para tu vida.",ph:"Algo que sueño es…",hint:"No importa si parece imposible."},
      {role:1,q:"Persona B: ¿Qué admiras de ese sueño?",ph:"Lo que admiro de ese sueño es…"},
      {role:1,q:"Persona B: Tu sueño.",ph:"Algo que yo sueño es…"},
      {role:0,q:"Persona A: ¿Qué admiras de ese sueño?",ph:"Lo que me gusta de ese sueño es…"},
      {role:0,q:"¿Hay un sueño que se les antoje a los dos?",ph:"Un sueño que podríamos tener juntos…"},
      {role:1,q:"¿Cuál sería el primer paso?",ph:"El primer paso podría ser…"},
    ]},
  {id:"perdida",emoji:"🕊",title:"Pedir perdón y soltar",tags:"Gottman · EFT",bamboo:55,time:"25 min",skill:"comunicacion",zone:"cumbre",difficulty:3,
    desc:"Para hablar de algo que dolió y quedó pendiente. Son tres pasos, con ideas de Gottman: reconocer lo que pasó, asumir tu parte y ver cómo repararlo.",
    instructions:["Elijan una sola cosa que quieran dejar atrás","La idea es cerrar la herida, no abrirla otra vez","Quien pide perdón lo hace sin justificarse","Quien escucha dice qué necesita, a su ritmo","Terminen con algo que sí van a hacer distinto"],
    phases:[
      {role:0,q:"Persona A: Algo que todavía te duele y quieres soltar.",ph:"Algo que quisiera soltar es…",hint:"Habla de lo que sentiste tú, sin acusar."},
      {role:1,q:"Persona B: Reconoce sin defenderte.",ph:"Entiendo que te afectó cuando…"},
      {role:1,q:"Persona B: Asume tu parte.",ph:"Mi parte en esto fue…"},
      {role:0,q:"Persona A: ¿Qué necesitas para soltar esto?",ph:"Para poder soltar esto necesito sentir…"},
      {role:1,q:"Persona B: ¿Puedes ofrecerlo?",ph:"Lo que puedo ofrecerte es…"},
      {role:0,q:"¿Cómo se sienten ahora?",ph:"Después de este ejercicio, me siento…"},
    ]},
  {id:"amor_idiomas",emoji:"💞",title:"Los lenguajes del amor",tags:"Chapman · ACT",bamboo:30,time:"12 min",skill:"pasion",zone:"bosque",difficulty:1,
    desc:"Gary Chapman propuso 5 formas de mostrar amor. No es una prueba científica, pero sirve para platicar de lo que a cada quien le gusta recibir.",
    instructions:["Lean juntos los 5 lenguajes","Cada quien elige sus 2 favoritos","Cuéntense por qué, sin juzgar","Piensen cómo usar el lenguaje del otro","Elijan algo chiquito para esta semana"],
    phases:[
      {role:0,q:"De estos 5, ¿cuál te gusta más recibir? (Palabras de afirmación / Tiempo de calidad / Regalos / Actos de servicio / Contacto físico)",ph:"El que más me gusta es…",hint:"Piensa en lo que más te gusta que hagan por ti."},
      {role:1,q:"Persona B: ¿Cuál te gusta más a ti?",ph:"El que más me gusta es…"},
      {role:0,q:"¿Cómo podrías darle a tu pareja lo que le gusta?",ph:"Yo podría…"},
      {role:1,q:"Persona B: ¿Cómo podrías darle a tu pareja lo que le gusta?",ph:"Yo podría…"},
      {role:0,q:"Algo chiquito que sí vas a hacer esta semana.",ph:"Esta semana voy a…"},
      {role:1,q:"¿Cómo te cae lo que te propuso?",ph:"Me hace sentir…"},
    ]},
  {id:"conflicto",emoji:"⚡",title:"Qué hay detrás de una pelea",tags:"EFT · Sistémica",bamboo:45,time:"20 min",skill:"calma",zone:"cueva",difficulty:3,
    desc:"Muchas veces peleamos por los trastes cuando lo que duele es otra cosa. Aquí van a buscar qué necesitaba cada quien.",
    instructions:["Elijan un conflicto reciente (no el más grande)","No busquen quién tiene razón","Busquen qué necesitaba cada quien","Aquí nadie gana ni pierde","Hablen despacio y hagan pausas"],
    phases:[
      {role:0,q:"Persona A: Cuenta cómo lo viviste tú.",ph:"Cuando discutimos por… yo sentí…",hint:"Empieza con “Yo sentí…” en lugar de “Tú hiciste…”"},
      {role:1,q:"Persona B: ¿Qué sentiste tú?",ph:"Yo sentí…"},
      {role:0,q:"Persona A: ¿Qué necesitabas y no lo dijiste?",ph:"Lo que en realidad necesitaba era…"},
      {role:1,q:"Persona B: ¿Qué necesitabas y no lo dijiste?",ph:"Lo que yo necesitaba era…"},
      {role:0,q:"¿Qué hace cada quien que prende al otro?",ph:"Creo que cuando tú… yo reacciono con… y eso te hace…"},
      {role:1,q:"¿Qué pueden hacer distinto la próxima vez?",ph:"La próxima vez podríamos…"},
    ]},
  {id:"presencia",emoji:"🌿",title:"Diez minutos sin celular",tags:"Mindfulness · ACT",bamboo:25,time:"10 min",skill:"calma",zone:"pradera",difficulty:1,
    desc:"Diez minutos para estar juntos, sin celular y sin hablar de pendientes.",
    instructions:["Silencien las notificaciones y dejen solo Mochi abierto","No hay que hacer nada especial, solo estar","Escriban lo primero que se les viene al ver el nombre del otro","No hay respuestas malas","Al terminar, cuéntense algo que notaron"],
    timer:600,timerLabel:"Solo ustedes dos",
    beforeTimer:["Apaguen o silencien los teléfonos.","Siéntense cómodos, cerca.","No necesitan tema.","Hablen de lo que salga.","Presionen INICIAR."],
    afterPrompts:[{role:0,ph:"Lo que noté en ti hoy fue…"},{role:1,ph:"Estar contigo así me hizo sentir…"}]},
];
