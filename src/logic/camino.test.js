import { describe, it, expect } from "vitest";
import { getCaminoStage, avanceEtapa } from "./camino";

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

describe("avanceEtapa", () => {
  it("cuenta solo la etapa en la que van", () => {
    expect(avanceEtapa([n(1, "current"), n(1, "locked"), n(2, "locked")])).toEqual({ etapa: 1, hechas: 0, total: 2 });
    expect(avanceEtapa([n(1, "done"), n(1, "done"), n(2, "done"), n(2, "current"), n(2, "locked")])).toEqual({ etapa: 2, hechas: 1, total: 3 });
  });
  it("sube con mi parte, aunque falte mi pareja o el acuerdo siga en plática", () => {
    expect(avanceEtapa([n(1, "done"), n(1, "waiting"), n(1, "negotiate"), n(1, "open"), n(1, "current"), n(1, "locked")]).hechas).toBe(3);
  });
});
