// Categorías de la pantalla de Acuerdos: juntan los temas del Camino (BURBUJA_SECTIONS) en 5 grupos.
// Solo cambian cómo se acomodan en pantalla; no se guardan en la cuenta ni cambian el orden del Camino.
export const CATEGORIAS_ACUERDOS = [
  { id: "carino", title: "Cariño y tiempo juntos", ico: "heart", tono: "rosa", temas: ["quiero", "contacto", "tipo"] },
  { id: "discutir", title: "Cuando discutimos", ico: "chat", tono: "amarillo", temas: ["discusion"] },
  { id: "limites", title: "Espacio y límites", ico: "shield", tono: "lila", temas: ["espacio", "familias", "fidelidad"] },
  { id: "casa", title: "Casa y dinero", ico: "home", tono: "verde", temas: ["hogar", "economia"] },
  { id: "futuro", title: "Nuestro futuro", ico: "sprout", tono: "azul", temas: ["planes", "crianza"] },
];

// Acuerdos que no siguen a su tema (incluye los que nacen de una semilla)
const POR_ACUERDO = { plan1: "casa", semilla4_reparto_tareas: "casa" };

export function categoriaDe({ item, sec }) {
  const id = POR_ACUERDO[item.id];
  return CATEGORIAS_ACUERDOS.find(c => (id ? c.id === id : c.temas.includes(sec.id))) || CATEGORIAS_ACUERDOS[0];
}

// lista: [{ r: { item, sec }, entry, est }] → categorías con sus firmados (lo más reciente primero) y su total.
// Las preguntas `legacy` ya no salen en el Camino: solo cuentan si la pareja las firmó.
export function agruparPorCategoria(lista) {
  return CATEGORIAS_ACUERDOS.map(cat => {
    const suyos = lista.filter(x => categoriaDe(x.r).id === cat.id);
    const firmados = suyos.filter(x => x.est.tipo === "firmado")
      .sort((a, b) => new Date(b.entry.approvedAt || 0) - new Date(a.entry.approvedAt || 0));
    return { ...cat, firmados, total: suyos.filter(x => !x.r.item.legacy || x.est.tipo === "firmado").length };
  });
}
