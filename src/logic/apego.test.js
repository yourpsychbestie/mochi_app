import { describe, it, expect } from "vitest";
import { calcularApego6 } from "./apego";
import { TEST_APEGO } from "../lessons/semilla6.config";

// Arma respuestas con promedios exactos: 5 valores por dimensión
const resp = (a, e) => Object.fromEntries([
  ...TEST_APEGO.dimensiones.ansiedad.map((id, i) => [id, a[i]]),
  ...TEST_APEGO.dimensiones.evitacion.map((id, i) => [id, e[i]]),
]);
const res = (a, e) => calcularApego6(TEST_APEGO, resp(a, e))?.resultado;

describe("resultado del test de apego (Semilla no.6)", () => {
  it("todo en 3 → depende", () => {
    expect(res([3, 3, 3, 3, 3], [3, 3, 3, 3, 3])).toBe("depende");
  });
  it("ansiedad 3.2 y evitación 1.4 → busca", () => {
    expect(res([3, 3, 3, 3, 4], [1, 1, 1, 2, 2])).toBe("busca");
  });
  it("ansiedad 3.0 y evitación 3.0 → depende", () => {
    expect(res([1, 5, 3, 3, 3], [2, 4, 3, 3, 3])).toBe("depende");
  });
  it("los bordes de la zona media (2.75–3.25) son inclusivos; con 4 frases de 5 no se llega exacto, así que 3.2 y 2.8 → depende", () => {
    expect(res([3, 3, 3, 3, 4], [3, 3, 3, 3, 2])).toBe("depende");
  });
  it("si solo una está en la zona media, no es depende", () => {
    expect(res([3, 3, 3, 3, 4], [4, 4, 4, 4, 4])).toBe("busca_y_se_aleja"); // 3.2 y 4.0
    expect(res([3, 3, 3, 3, 3], [4, 4, 4, 4, 4])).toBe("se_aleja"); // 3.0 no es alto
  });
  it("los cuatro cuadrantes", () => {
    expect(res([1, 1, 1, 1, 1], [1, 1, 1, 1, 1])).toBe("seguro");
    expect(res([5, 5, 5, 5, 5], [1, 1, 1, 1, 1])).toBe("busca");
    expect(res([1, 1, 1, 1, 1], [5, 5, 5, 5, 5])).toBe("se_aleja");
    expect(res([5, 5, 5, 5, 5], [5, 5, 5, 5, 5])).toBe("busca_y_se_aleja");
  });
  it("test incompleto → null", () => {
    expect(calcularApego6(TEST_APEGO, { a1: 3 })).toBeNull();
  });
});
