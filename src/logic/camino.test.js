import { describe, it, expect } from "vitest";
import { getCaminoStage } from "./camino";

const n = (stage, status) => ({ stage, status });

describe("getCaminoStage", () => {
  it("es la etapa de la parada que toca", () => {
    expect(getCaminoStage([n(1, "done"), n(2, "current"), n(2, "locked")])).toBe(2);
  });

  it("si nada toca (esperando a la pareja), es la última parada abierta", () => {
    expect(getCaminoStage([n(1, "done"), n(2, "waiting"), n(3, "locked")])).toBe(2);
  });

  it("si terminaron todo, es la última etapa", () => {
    expect(getCaminoStage([n(1, "done"), n(2, "done"), n(3, "done")])).toBe(3);
  });

  it("si todo está bloqueado o no hay paradas, es la etapa 1", () => {
    expect(getCaminoStage([n(1, "locked"), n(2, "locked")])).toBe(1);
    expect(getCaminoStage([])).toBe(1);
  });
});
