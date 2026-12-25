import { describe, it, expect } from "vitest";
import { estadoFeria } from "./feria";
import { guardar as guardarPanda } from "./pandas16";
import { guardar as guardarMitos } from "./mitos";
import { MITOS } from "../content/mitos";

const panda = guardarPanda({ E: 80, O: 20, A: 70, C: 60 });
const mitos = guardarMitos(Object.fromEntries(MITOS.map((_, i) => [i, "M"])));

describe("los puestos de la feria", () => {
  it("quien llega en ceros empieza por su panda", () => {
    expect(estadoFeria({ conoce: {}, rol: "owner" })).toEqual({ pandas: "nuevo", conoces: "falta", mito: "nuevo" });
    expect(estadoFeria({ conoce: null, rol: "partner" }).conoces).toBe("falta");
  });
  it("con frases a la mitad se puede seguir", () => {
    expect(estadoFeria({ conoce: {}, rol: "owner", borradores: { pandas: { 0: "3" }, mito: { 0: "M" } } })).toEqual({ pandas: "medio", conoces: "falta", mito: "medio" });
  });
  it("lo de mi pareja no cuenta como mío", () => {
    const conoce = { "quizPandas16-0": { partner: panda }, "quizMitos-0": { partner: mitos } };
    expect(estadoFeria({ conoce, rol: "owner" })).toEqual({ pandas: "nuevo", conoces: "falta", mito: "nuevo" });
  });
  it("ya adivinado, o ya visto sin adivinar, queda listo", () => {
    const conoce = { "quizPandas16-0": { owner: panda, partner: panda }, "quizMitos-0": { owner: mitos } };
    expect(estadoFeria({ conoce, rol: "owner" })).toEqual({ pandas: "listo", conoces: "nuevo", mito: "listo" });
    expect(estadoFeria({ conoce, rol: "owner", destapado: true }).conoces).toBe("listo");
  });
  it("haber destapado no cuenta si mi pareja aún no tiene panda", () => {
    expect(estadoFeria({ conoce: { "quizPandas16-0": { owner: panda } }, rol: "owner", destapado: true }).conoces).toBe("nuevo");
  });
});
