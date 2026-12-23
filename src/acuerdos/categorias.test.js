import { describe, it, expect } from "vitest";
import { CATEGORIAS_ACUERDOS, categoriaDe, agruparPorCategoria } from "./categorias";
import { BURBUJA_SECTIONS, BURBUJA_TONOS } from "../content/burbuja";

const lista = (firmados = {}, extra = []) => [
  ...BURBUJA_SECTIONS.flatMap(sec => sec.items.map(item => ({ item, sec }))), ...extra,
].map(r => ({ r, entry: { approvedAt: firmados[r.item.id] }, est: { tipo: firmados[r.item.id] ? "firmado" : "vacio" } }));
const semilla = { item: { id: "semilla4_reparto_tareas" }, sec: { id: "semillas" } };
const resumen = grupos => Object.fromEntries(grupos.map(g => [g.id, [g.firmados.length, g.total]]));

describe("categorías de acuerdos", () => {
  it("cada tema del Camino está en una sola categoría y los colores existen", () => {
    const temas = CATEGORIAS_ACUERDOS.flatMap(c => c.temas);
    expect([...temas].sort()).toEqual(BURBUJA_SECTIONS.map(s => s.id).sort());
    CATEGORIAS_ACUERDOS.forEach(c => expect(BURBUJA_TONOS[c.tono], c.id).toBeTruthy());
  });

  it("los gastos de salidas y el reparto de tareas van en Casa y dinero", () => {
    expect(categoriaDe({ item: { id: "plan1" }, sec: { id: "planes" } }).id).toBe("casa");
    expect(categoriaDe({ item: { id: "fut1" }, sec: { id: "planes" } }).id).toBe("futuro");
    expect(categoriaDe(semilla).id).toBe("casa");
  });

  it("una semilla sin categoría conocida no se pierde", () => {
    expect(categoriaDe({ item: { id: "otra" }, sec: { id: "semillas" } }).id).toBe("carino");
  });

  it("reparte los 29 acuerdos; la pregunta repetida de hijos no cuenta", () => {
    expect(resumen(agruparPorCategoria(lista()))).toEqual({ carino: [0, 6], discutir: [0, 4], limites: [0, 7], casa: [0, 8], futuro: [0, 4] });
  });

  it("lo firmado siempre aparece, aunque sea la pregunta vieja o de una semilla", () => {
    const r = resumen(agruparPorCategoria(lista({ fut2: "2026-01-01", semilla4_reparto_tareas: "2026-01-02" }, [semilla])));
    expect(r.futuro).toEqual([1, 5]);
    expect(r.casa).toEqual([1, 9]);
  });

  it("dentro de la categoría va primero lo más reciente", () => {
    const g = agruparPorCategoria(lista({ disc1: "2026-01-01", disc3: "2026-03-01", disc4: "2026-02-01" })).find(x => x.id === "discutir");
    expect(g.firmados.map(x => x.r.item.id)).toEqual(["disc3", "disc4", "disc1"]);
  });
});
