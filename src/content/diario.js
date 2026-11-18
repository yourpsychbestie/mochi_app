// Tipos de entrada del diario privado.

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
    sub: "Registrar y soltar un conflicto",
    prompts: [
      { key:"q1", label:"¿Qué pasó?", hint:"Sin culpar, solo los hechos..." },
      { key:"q2", label:"¿Qué sentí?", hint:"Emociones, sensaciones..." },
      { key:"q3", label:"¿Qué necesitaba yo?", hint:"La necesidad detrás de la reacción..." },
      { key:"q4", label:"¿Qué querría decirle?", hint:"Con calma, ¿qué diría ahora?" },
    ]
  },
  {
    id: "hoy",
    label: "🌙 Cómo estuve hoy",
    sub: "Un registro rápido de cómo me sentí",
    prompts: [
      { key:"q1", label:"Mi día en una oración", hint:"¿Cómo estuvo?" },
      { key:"q2", label:"Lo más significativo", hint:"Un momento, una palabra..." },
      { key:"q3", label:"En mi relación hoy", hint:"¿Cómo me sentí con mi pareja?" },
    ]
  },
  {
    id: "interpersonal",
    label: "🫶 Interpersonal",
    sub: "Reflexionar sobre lo que siento en mi relación",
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
    sub: "Volver a lo que te importa, no a lo que te duele",
    prompts: [
      { key:"q1", label:"El valor que quiero honrar hoy", hint:"Ej: calma, honestidad, cuidarme, valentía..." },
      { key:"q2", label:"¿Dónde me alejé de él?", hint:"Sin juicio, solo observar..." },
      { key:"q3", label:"Un paso pequeñísimo hacia ese valor", hint:"Tan pequeño que sea imposible fallar..." },
    ]
  },
];
