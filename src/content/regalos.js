// Regalos de las lecciones: al terminar cada una llega un objeto ligado a su tema.
// Llave = parada del Camino. No se venden en la tienda; `cost` es lo que se da en bambú si ya lo tenían.
// Frases: PROPUESTO.
const J = "/jardin/obj/", K = "/casa/nueva/obj/";
const jardin = (id, nombre, cost, frase) => ({ item: id, nombre, cost, frase, img: `${J}${id}.webp` });
const casa = (id, nombre, cost, frase) => ({ item: `casa_${id}`, nombre, cost, frase, img: `${K}${id}.webp` });

export const REGALOS = {
  love_languages: jardin("cherry", "Cerezo", 80, "Lo bonito que se dicen, florece."),
  love_languages_semilla2: casa("reloj", "Reloj", 20, "Para los ratitos que sí son suyos."),
  love_languages_semilla3: casa("frutas", "Caja de frutas", 25, "Un detallito dice: pensé en ti."),
  love_languages_semilla4: casa("lampara", "Lámpara", 40, "Ayudar también es prender una luz."),
  love_languages_semilla5: casa("canasta", "Canasta de cobijas", 30, "Para cuando se antoje estar cerca."),
  bids_connection: jardin("swallow2", "Par de golondrinas", 55, "Una busca, la otra voltea."),
  positive_sentiment: casa("cochinito", "Cochinito", 60, "Lo bonito se va juntando."),
  lesson8: jardin("sun", "Sol", 30, "Cada día trae su momento."),
  attachment_styles: casa("sillon", "Sillón", 80, "Un lugar seguro para volver."),
  de_escalation: jardin("willow", "Sauce llorón", 45, "Se mueve con el viento y no se rompe."),
  four_horsemen: casa("estufa", "Estufa", 80, "Bajarle al fuego también es cuidar."),
  repair_attempts: jardin("bridge", "Puente", 70, "Siempre se puede cruzar de regreso."),
  couples_communication: casa("carrito", "Carrito de café", 60, "Hay pláticas que salen mejor con café."),
  emotional_flooding: casa("tina", "Tina", 120, "Primero la calma, luego la plática."),
  emotional_regulation: jardin("clouds", "Nubes", 25, "Todo clima pasa."),
  cognitive_restructuring: casa("espejo", "Espejo", 35, "Hay más de una forma de verlo."),
  acceptance_commitment: jardin("lotus1", "Loto rosa", 25, "Lo que sientes puede flotar."),
  intimacy_vulnerability: jardin("moongate", "Luna llena", 120, "Para lo que se cuenta de noche."),
  stress_together: jardin("pagoda", "Pagoda", 90, "Un techo para los dos cuando llueve."),
};
