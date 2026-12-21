// Tipos de entrada del diario privado.
// Un tipo con `soloConSemilla` aparece para elegir solo cuando la persona ya terminó esa semilla
// (sus entradas viejas siempre se pueden leer).
import { DIARIO_DETECTIVE } from "../lessons/semilla10.config";

export const DIARIO_TYPES = [
  {
    id: "abcd",
    label: "🧠 ABCD",
    sub: "Entender cómo te afectó algo que pasó",
    prompts: [
      { key:"a", label:"A · Situación activadora", hint:"¿Qué pasó exactamente?" },
      { key:"b", label:"B · Pensamiento automático", hint:"¿Qué pensé en ese momento?" },
      { key:"c", label:"C · Emoción y consecuencia", hint:"¿Cómo me sentí? ¿Qué hice?" },
      { key:"d", label:"D · Perspectiva alternativa", hint:"¿Qué puedo ver de otra manera?" },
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
      { key:"q3", label:"En mi relación hoy", hint:"¿Cómo me sentí con mi pareja?" },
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
