// El número que se ve ("Semilla no.6") sigue el orden del Camino. Decisión de la autora, 25 dic 2026.
// OJO: el número del archivo y del id (`semilla7`) es el de antes y NO se cambia: con ese id se guardan
// el avance, las respuestas y los hábitos de cada quien. Los comentarios y pruebas del código usan el del archivo.
// Si cambia el orden del Camino (CAMINO_LESSONS en bkApp.jsx), cambia aquí, en `portada.etiqueta` y en album.js.
export const ORDEN_SEMILLAS = [
  "palabras_afirmacion", "semilla2", "semilla3", "semilla4", "semilla5",
  "semilla7", // no.6 · golondrinas
  "semilla8", // no.7 · cochinito
  "semilla9", // no.8 · de sol a luna
  "semilla6", // no.9 · puente
  "semilla12", // no.10 · clima
  "semilla10", // no.11 · detective
  "semilla13", // no.12 · cocina
  "semilla11", // no.13 · estanque
  "semilla14", "semilla15",
];

// Un hábito guardado trae la etiqueta de cuando se creó: se enseña siempre la de hoy.
export const etiquetaSemilla = semilla => {
  const i = ORDEN_SEMILLAS.indexOf(semilla?.id);
  return i < 0 ? semilla?.etiqueta : `Semilla no.${i + 1}`;
};
