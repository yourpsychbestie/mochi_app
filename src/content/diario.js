// Tipos de entrada del diario privado.
// Un tipo con `soloConSemilla` aparece para elegir solo cuando la persona ya terminó esa semilla
// (sus entradas viejas siempre se pueden leer).
import { DIARIO_DETECTIVE } from "../lessons/semilla10.config";

// PROPUESTO: emociones de la cajita. Ponerle nombre a lo que se siente ayuda a regularlo (Lieberman).
// `sugerido` es el ejercicio que se ofrece después de "Mi día". Ninguna es buena ni mala.
export const EMOCIONES = [
  { id: "alegria", nombre: "alegría", label: "Alegría", color: "#FFDF85", bg: "#ffe9a8", ink: "#6d4b00", expresion: "feliz", sugerido: "interpersonal" },
  { id: "calma", nombre: "calma", label: "Calma", color: "#A8D8B0", bg: "#d3efd8", ink: "#275c35", expresion: "calma", sugerido: "valores" },
  { id: "cansancio", nombre: "cansancio", label: "Cansancio", color: "#DAD6E4", bg: "#e8e5ef", ink: "#4b4460", expresion: "cansancio", sugerido: "autocompasion" },
  { id: "tristeza", nombre: "tristeza", label: "Tristeza", color: "#A9C4F0", bg: "#d6e5ff", ink: "#2f4d8a", expresion: "tristeza", sugerido: "autocompasion" },
  { id: "ansiedad", nombre: "ansiedad", label: "Ansiedad", color: "#C9B0F0", bg: "#e4d7fa", ink: "#4d3482", expresion: "ansiedad", sugerido: "abcd" },
  { id: "enojo", nombre: "enojo", label: "Enojo", color: "#F7A08C", bg: "#ffd9cb", ink: "#8a3216", expresion: "enojo", sugerido: "discusion" },
];
export const EMOCION_OTRA = { id: "otra", nombre: "", label: "Otra emoción", color: "#F6C6D4", bg: "#ffdbe6", ink: "#963058", expresion: "neutral", sugerido: "autocompasion" };
export const EMOCION_VIEJA = { id: null, nombre: "", label: "", color: "#F3E3C3", bg: "#f3e3c3", ink: "#6d4b00", expresion: "neutral" };
export const EMOCION_TEXTO_MAX = 24;

export const DIARIO_TYPES = [
  {
    id: "abcd",
    label: "🧠 ABCD",
    sub: "Entender cómo te afectó algo que pasó",
    intro: {
      titulo: "¿Qué es ABCD?",
      texto: "Es una forma simple de ordenar tu mente cuando te activas. Reestructurar no es mentirte: es pasar de un pensamiento automático que duele a una idea más completa y justa.",
      ejemplo: 'A: "No respondió en 2 horas". B: "Seguro ya no le importo". C: "Ansiedad, me cerré". D: "Puede traer mucho encima; cuando pueda, pregunto con calma".',
    },
    prompts: [
      { key:"a", label:"A · Situación activadora", hint:"¿Qué pasó exactamente?", ayuda:"Describe solo lo que se vio, como si fueras una cámara. Sin adivinar intenciones." },
      { key:"b", label:"B · Pensamiento automático", hint:"¿Qué pensé en ese momento?", ayuda:"Escribe la frase exacta que se te vino a la mente, incluso si suena extrema." },
      { key:"c", label:"C · Emoción y consecuencia", hint:"¿Cómo me sentí? ¿Qué hice?", ayuda:"Nombra emoción + reacción. Por ejemplo: ansiedad + me callé / enojo + discutí." },
      { key:"d", label:"D · Perspectiva alternativa", hint:"¿Qué puedo ver de otra manera?", ayuda:"Busca una versión más amplia y realista, sin negar lo que sentiste." },
    ]
  },
  {
    id: "discusion",
    label: "⚡ Discusión",
    sub: "Anotar un conflicto para soltarlo",
    prompts: [
      { key:"q1", label:"¿Qué pasó?", hint:"Sin culpar, solo los hechos..." },
      { key:"q2", label:"¿Qué sentí?", hint:"Emociones, sensaciones..." },
      { key:"q3", label:"¿Qué necesitaba yo?", hint:"La necesidad detrás de la reacción..." },
      { key:"q4", label:"¿Qué querría decirle?", hint:"Con calma, ¿qué diría ahora?" },
    ]
  },
  {
    id: "hoy",
    label: "🌙 Mi día",
    sub: "Anotar rápido cómo te sentiste",
    prompts: [
      { key:"q1", label:"Mi día en una oración", hint:"¿Cómo estuvo?" },
      { key:"q2", label:"Lo más significativo", hint:"Un momento, una palabra..." },
      { key:"q3", label:"En mi relación hoy", hint:"¿Cómo me sentí con mi pareja?", dePareja: true },
    ]
  },
  {
    id: "interpersonal",
    label: "🫶 Mi relación",
    sub: "Pensar en lo que sientes con tu pareja",
    prompts: [
      { key:"q1", label:"Momento de conexión", hint:"¿Hubo alguno hoy?" },
      { key:"q2", label:"Lo que me costó expresar", hint:"¿Qué no le dije?" },
      { key:"q3", label:"Lo que necesito pedirle", hint:"Una petición clara..." },
    ]
  },
  {
    id: "autocompasion",
    label: "🫧 Autocompasión",
    sub: "Hablarte como le hablarías a quien quieres",
    prompts: [
      { key:"q1", label:"¿Qué me está costando hoy?", hint:"Sin adornarlo y sin exagerarlo..." },
      { key:"q2", label:"Si esto le pasara a alguien que quiero, ¿qué le diría?", hint:"Con las palabras que usarías con tu mejor amiga..." },
      { key:"q3", label:"Lo mismo, dicho para mí", hint:"Escríbetelo a ti: 'estás haciendo lo que puedes con...'" },
      { key:"q4", label:"Lo que necesito hoy", hint:"Descansar, pedir ayuda, poner un límite..." },
    ]
  },
  {
    id: "valores",
    label: "🧭 Mis valores",
    sub: "Volver a lo que de verdad te importa",
    prompts: [
      { key:"q1", label:"El valor que quiero honrar hoy", hint:"Ej: calma, honestidad, cuidarme, valentía..." },
      { key:"q2", label:"¿Dónde me alejé de él?", hint:"Solo míralo, sin regañarte..." },
      { key:"q3", label:"Un paso pequeñísimo hacia ese valor", hint:"Tan pequeño que sea imposible fallar..." },
    ]
  },
  DIARIO_DETECTIVE,
];
