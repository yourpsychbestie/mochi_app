// Etapa en la que va la pareja (la de la parada que toca)
export function getCaminoStage(nodes) {
  const cur = nodes.find(n => n.status === "current");
  if (cur) return cur.stage;
  for (let k = nodes.length - 1; k >= 0; k--) if (nodes[k].status !== "locked") return nodes[k].stage;
  return 1;
}
