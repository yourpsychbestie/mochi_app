// Etapa en la que va la pareja (la de la parada que toca)
export function getCaminoStage(nodes) {
  const cur = nodes.find(n => n.status === "current");
  if (cur) return cur.stage;
  for (let k = nodes.length - 1; k >= 0; k--) if (nodes[k].status !== "locked") return nodes[k].stage;
  return 1;
}

// Contador del Camino: solo las paradas de la etapa en la que van (las tres juntas eran 186 y abrumaban)
// Sube en cuanto termino mi parte, aunque mi pareja todavía no haga la suya (decisión de la autora, 25 dic 2026).
const MI_PARTE_LISTA = ["done", "waiting", "negotiate"];
export function avanceEtapa(nodes) {
  const etapa = getCaminoStage(nodes), suyas = nodes.filter(n => n.stage === etapa);
  return { etapa, hechas: suyas.filter(n => MI_PARTE_LISTA.includes(n.status)).length, total: suyas.length };
}
