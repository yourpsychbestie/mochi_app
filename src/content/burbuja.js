// Acuerdos de la Burbuja y frases para mensajes de amor.
import { CONOCE_LEVELS } from "./conocete";

export const BURBUJA_SECTIONS = [
  // Ordenado de lo más leve a lo más fuerte: este orden es el camino de la Burbuja
  {id:"quiero",ico:"heart",tono:"rosa",level:1,icon:"✨",title:"Nuestra forma de querer",sub:"Cómo nos gusta recibir cariño",itemBg:"#fce4f4",
    items:[
      {id:"quiero2",q:"¿Cómo prefieres recibir amor?",phA:"Me siento amado/a cuando...",phB:"Me siento amado/a cuando..."},
      {id:"quiero3",q:"¿Qué es algo pequeño que el otro podría hacer y te haría muy feliz?",phA:"Algo pequeño que me haría feliz...",phB:"Algo pequeño que me haría feliz..."},
    ]},
  {id:"contacto",ico:"chat",tono:"azul",level:1,icon:"💬",title:"Nuestro contacto",sub:"Mensajes, tiempo y planes favoritos",itemBg:"#e4f0e0",
    items:[
      {id:"cont2",q:"¿Qué plan les gustaría repetir seguido?",phA:"Me encantaría que repitiéramos...",phB:"Me encantaría que repitiéramos..."},
      {id:"cont1",q:"¿Cuánto contacto les gusta tener cuando no están juntos?",phA:"Me gusta que...",phB:"Me gusta que..."},
    ]},
  {id:"espacio",ico:"hourglass",tono:"lila",level:1,icon:"🧘",title:"Nuestro espacio",sub:"Tiempo propio, amigos y familia",itemBg:"#fce4d0",
    items:[
      {id:"tipo2",q:"¿Cuánto espacio personal necesita cada uno?",phA:"Necesito...",phB:"Necesito..."},
      {id:"tipo3",q:"¿Cómo manejan el tiempo con amigos y familia por separado?",phA:"Para mí es importante...",phB:"Para mí es importante..."},
    ]},
  {id:"planes",ico:"sprout",tono:"verde",level:1,icon:"🌱",title:"Nuestros planes",sub:"Gastos compartidos, mascotas y futuro",itemBg:"#e4f4e8",
    items:[
      {id:"fam6",q:"¿Tienen mascotas o quieren tenerlas?",phA:"Sobre las mascotas...",phB:"Sobre las mascotas..."},
      {id:"fut1",q:"¿Dónde se imaginan viviendo en 5 años?",phA:"Me imagino que...",phB:"Me imagino que..."},
      {id:"plan1",q:"¿Cómo quieren dividir los gastos de salidas y viajes?",phA:"Para mí lo justo es...",phB:"Para mí lo justo es..."},
    ]},
  {id:"discusion",ico:"clock",tono:"amarillo",level:2,icon:"⚡",title:"Nuestras reglas para discutir",sub:"Cómo manejar conflictos juntos",itemBg:"#f5e8d4",
    items:[
      {id:"disc1",q:"¿Cuál es tu señal de 'necesito una pausa'?",phA:"Cuando me desborda...",phB:"Cuando me desborda..."},
      {id:"disc4",q:"¿Cuánto tiempo de pausa está bien antes de retomar una conversación?",phA:"Necesito al menos...",phB:"Necesito al menos..."},
      {id:"disc3",q:"¿Cómo se reconcilian después de una pelea?",phA:"Para reconciliarme necesito...",phB:"Para reconciliarme necesito..."},
      {id:"disc2",q:"¿Qué está PROHIBIDO en una discusión entre ustedes?",phA:"Ej: gritar, traer el pasado...",phB:"Ej: insultar, silencio de días..."},
    ]},
  {id:"tipo",ico:"rings",tono:"rosa",level:2,icon:"💑",title:"Nuestra relación",sub:"Qué somos y qué necesitamos",itemBg:"#fce4d0",
    items:[
      {id:"tipo1",q:"¿Qué tipo de relación tienen? ¿Cómo la definirían?",phA:"Para mí nuestra relación es...",phB:"Para mí nuestra relación es..."},
      {id:"quiero1",q:"¿Qué MÁS necesitas de tu pareja que no has pedido?",phA:"Lo que más necesito es...",phB:"Lo que más necesito es..."},
    ]},
  {id:"familias",ico:"family",tono:"azul",level:2,icon:"👪",title:"Nuestras familias",sub:"Familias de origen y límites",itemBg:"#ffe8f0",
    items:[
      {id:"fam1",q:"¿Cuánto espacio tiene la familia de origen en su relación?",phA:"Para mí, mi familia...",phB:"Para mí, mi familia..."},
      {id:"fam2",q:"¿Cómo manejan las opiniones o críticas de sus familias sobre la relación?",phA:"Cuando mi familia opina...",phB:"Cuando mi familia opina..."},
    ]},
  {id:"fidelidad",ico:"shield",tono:"lila",level:2,icon:"🤝",title:"Nuestros límites",sub:"Qué es infidelidad para nosotros",itemBg:"#fce4e4",
    items:[
      {id:"fidel2",q:"¿Qué le pides al otro para sentirte seguro/a?",phA:"Para sentirme seguro/a necesito...",phB:"Para sentirme seguro/a necesito..."},
      {id:"fidel3",q:"¿Cómo manejan la privacidad (teléfonos, contraseñas)?",phA:"Para mí la privacidad significa...",phB:"Para mí la privacidad significa..."},
      {id:"fidel1",q:"¿Qué consideras tú que es infidelidad?",phA:"Para mí la infidelidad es...",phB:"Para mí la infidelidad es...",note:"Piensen también en mensajes, coqueteo y lo emocional. Aquí no hay respuestas incorrectas."},
    ]},
  {id:"hogar",ico:"home",tono:"verde",level:3,icon:"🏠",title:"Nuestro hogar",sub:"Hogar ideal y tareas de la casa",itemBg:"#ffe8f0",
    items:[
      {id:"fut3",q:"¿Cómo se imaginan su hogar ideal?",phA:"Mi hogar ideal es...",phB:"Mi hogar ideal es..."},
      {id:"fam5",q:"¿Cómo dividen responsabilidades del hogar?",phA:"Yo me siento cómodo/a haciendo...",phB:"Yo me siento cómodo/a haciendo..."},
    ]},
  {id:"economia",ico:"coin",tono:"amarillo",level:3,icon:"💰",title:"Nuestro dinero",sub:"Finanzas, gastos y metas económicas",itemBg:"#fef8e0",
    items:[
      {id:"eco3",q:"¿Qué metas económicas tienen juntos?",phA:"Una meta que quiero es...",phB:"Una meta que quiero es..."},
      {id:"eco5",q:"¿Ahorran juntos? ¿Para qué?",phA:"Me gustaría que ahorráramos para...",phB:"Me gustaría que ahorráramos para..."},
      {id:"eco1",q:"¿Cómo van a manejar el dinero? ¿Juntos, separados o mixto?",phA:"Para mí lo ideal es...",phB:"Para mí lo ideal es..."},
      {id:"eco2",q:"¿Cuánto es 'gasto grande' que requiere consultarse?",phA:"Para mí, más de...",phB:"Para mí, más de..."},
      {id:"eco4",q:"¿Cómo manejan las deudas o situaciones económicas difíciles?",phA:"En esos momentos yo...",phB:"En esos momentos yo..."},
    ]},
  {id:"crianza",ico:"baby",tono:"rosa",level:3,icon:"👶",title:"Nuestra decisión sobre hijos",sub:"Si quieren hijos y cómo criarlos",itemBg:"#fce4f4",
    items:[
      {id:"fam3",q:"¿Quieren tener hijos? ¿Cuántos y cuándo?",phA:"Sobre los hijos yo pienso...",phB:"Sobre los hijos yo pienso..."},
      {id:"fut2",q:"¿Quieren tener o no tener hijos? ¿Cuándo?",phA:"Sobre los hijos, yo siento...",phB:"Sobre los hijos, yo siento...",legacy:true},
      {id:"fam4",q:"¿Cómo quieren criar a sus hijos? ¿Qué valores son innegociables?",phA:"Para mí es esencial enseñar...",phB:"Para mí es esencial enseñar..."},
    ]},
];

// Colores de la cajita del ícono de cada categoría (fondo, trazo)
export const BURBUJA_TONOS = {
  rosa: { bg: "#FCE3EC", fg: "#B0436E" },
  amarillo: { bg: "#FFF0D6", fg: "#A26A00" },
  azul: { bg: "#DCEFF6", fg: "#2E7C93" },
  verde: { bg: "#E3F0DC", fg: "#4E7F3A" },
  lila: { bg: "#ECE3F8", fg: "#6E55A8" },
};

export const BURBUJA_ITEM_MAP = BURBUJA_SECTIONS.reduce((acc, sec) => {
  sec.items.forEach(item => {
    acc[item.id] = { question: item.q, section: sec.title };
  });
  return acc;
}, {});

export const BURBUJA_LEVELS = {
  1: { ...CONOCE_LEVELS[1], sub: "Cómo nos tratamos" },
  2: { ...CONOCE_LEVELS[2], sub: "Hacia dónde vamos" },
  3: { ...CONOCE_LEVELS[3], sub: "Construir una vida juntos" },
};

export const LOVE_PROMPTS = [
  { icon:"🌸", idea:"Hoy noté algo lindo en ti: " },
  { icon:"💜", idea:"Gracias por... me hizo sentir " },
  { icon:"🌍", idea:"Cuando estoy contigo pienso en " },
  { icon:"🐼", idea:"Te extraño porque " },
  { icon:"✨", idea:"Eres especial para mí porque " },
  { icon:"🌿", idea:"Hoy me sonreí al recordar cuando " },
  { icon:"🫶", idea:"Llevo todo el día pensando en decirte que " },
  { icon:"💫", idea:"Cuando estás cerca siento " },
];
