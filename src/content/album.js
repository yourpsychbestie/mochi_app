// Álbum de estampas (Logros). Cada estampa sale de algo que la pareja comparte.
// gana: { leccion } → pegada si una persona la terminó, dorada si la terminaron las dos.
//       { cuenta, n, oro } → pegada al llegar a n, dorada al llegar a oro.
// como = para ganarla; hecho = lo que se lee al abrir el sobre.
const J = "/jardin/obj/", K = "/casa/obj/";
const semilla = (id, leccion, n, nombre, img) => ({ id, nombre, img, gana: { leccion }, como: `Terminen la Semilla no.${n}`, hecho: `Por la Semilla no.${n}` });
const leccion = (id, clave, titulo, nombre, img) => ({ id, nombre, img, gana: { leccion: clave }, como: `Terminen "${titulo}" en el Camino`, hecho: `Por "${titulo}"` });

export const BAMBU_SI_YA_LO_TIENEN = 120;

export const PAGINAS = [
  { id: "escuchamos", nombre: "Nos escuchamos", fondo: "#a9dbe3", barra: "#5ab8c8",
    premio: { item: "rainbow", nombre: "Arcoíris", img: `${J}rainbow.webp` },
    estampas: [
      { id: "mensajera", nombre: "Mensajera", img: `${J}swallow1.webp`, gana: { cuenta: "mensajes", n: 1, oro: 20 }, como: "Manden un mensaje de amor", hecho: "Por su primer mensaje de amor", hechoOro: "Por 20 mensajes de amor", comoOro: "Junten 20 mensajes" },
      { id: "trato", nombre: "Trato hecho", img: `${K}cuadro.webp`, gana: { cuenta: "acuerdos", n: 1, oro: 5 }, como: "Firmen su primer acuerdo", hecho: "Por su primer acuerdo", hechoOro: "Por 5 acuerdos firmados", comoOro: "Firmen 5 acuerdos" },
      semilla("cafecito", "couples_communication", 10, "Cafecito", `${K}carrito.webp`),
      leccion("fuego", "four_horsemen", "Los 4 Jinetes que dañan la relación", "Fuego bajo", `${K}estufa.webp`),
      leccion("puente", "repair_attempts", "La reparación después de pelear", "El puente", `${J}bridge.webp`),
      semilla("mirada", "cognitive_restructuring", 12, "Otra mirada", `${K}espejo.webp`),
      semilla("bajo_techo", "stress_together", 15, "Bajo techo", `${J}pagoda.webp`),
    ] },
  { id: "confiamos", nombre: "Confiamos", fondo: "#bccbf0", barra: "#7a9ad9",
    premio: { item: "heart_gate", nombre: "Arco del amor", img: `${J}heart_gate.webp` },
    estampas: [
      { id: "semana", nombre: "Una semana", img: `${J}lantern.webp`, gana: { cuenta: "racha", n: 7, oro: 30 }, como: "Conecten 7 días seguidos", hecho: "Por 7 días conectando", hechoOro: "Por 30 días conectando", comoOro: "Conecten 30 días seguidos" },
      { id: "curiosidad", nombre: "Curiosidad", img: `${K}buro.webp`, gana: { cuenta: "preguntas", n: 10, oro: 40 }, como: "Respondan 10 preguntas en el Camino", hecho: "Por 10 preguntas respondidas", hechoOro: "Por 40 preguntas respondidas", comoOro: "Respondan 40 preguntas" },
      semilla("aqui_estoy", "bids_connection", 6, "Aquí estoy", `${J}swallow2.webp`),
      semilla("te_ayudo", "love_languages_semilla4", 4, "Te ayudo", `${K}lampara.webp`),
      semilla("lugar_seguro", "attachment_styles", 9, "Lugar seguro", `${K}sillon.webp`),
      semilla("de_noche", "intimacy_vulnerability", 14, "De noche", `${J}moongate.webp`),
    ] },
  { id: "queremos", nombre: "Nos queremos", fondo: "#f6bfb0", barra: "#e8907a",
    premio: { item: "love_stone", nombre: "Piedra del amor", img: `${J}love_stone.webp` },
    estampas: [
      { id: "gracias", nombre: "Gracias", img: "/gratitud/flor-rosa.webp", gana: { cuenta: "gracias", n: 1, oro: 25 }, como: "Den las gracias", hecho: "Por su primer gracias", hechoOro: "Por 25 gracias", comoOro: "Junten 25 gracias" },
      { id: "recuerdo", nombre: "Recuerdo", img: `${K}luces.webp`, gana: { cuenta: "momentos", n: 1, oro: 10 }, como: "Guarden su primer momento", hecho: "Por su primer momento", hechoOro: "Por 10 momentos guardados", comoOro: "Guarden 10 momentos" },
      semilla("palabras", "love_languages", 1, "Palabras", `${J}cherry.webp`),
      semilla("tiempo", "love_languages_semilla2", 2, "Tiempo juntos", `${K}reloj.webp`),
      semilla("detallitos", "love_languages_semilla3", 3, "Detallitos", `${K}frutas.webp`),
      semilla("apapacho", "love_languages_semilla5", 5, "Apapacho", `${K}canasta.webp`),
    ] },
  { id: "calma", nombre: "Con calma", fondo: "#bfe3c4", barra: "#79bd8b",
    premio: { item: "wishing_tree", nombre: "Árbol de los deseos", img: `${J}wishing_tree.webp` },
    estampas: [
      semilla("ahorritos", "positive_sentiment", 7, "Ahorritos", `${K}cochinito.webp`),
      semilla("cada_dia", "lesson8", 8, "Cada día", `${J}sun.webp`),
      leccion("senales", "de_escalation", "Las señales antes de una pelea", "Las señales", `${J}willow.webp`),
      leccion("marea", "emotional_flooding", "La inundación emocional", "La marea", `${K}tina.webp`),
      semilla("clima", "emotional_regulation", 11, "El clima", `${J}clouds.webp`),
      semilla("estanque", "acceptance_commitment", 13, "El estanque", `${J}lotus1.webp`),
    ] },
];
