import { describe, it, expect } from "vitest";
import { DAILY_SEED_QUESTIONS, getDailySeedForCouple, getDailySeedDocId, getDateKeyLocal } from "./dailySeed";

describe("banco de preguntas", () => {
  it("no tiene ids repetidos y todas tienen texto y categoría", () => {
    const ids = DAILY_SEED_QUESTIONS.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    DAILY_SEED_QUESTIONS.forEach(q => {
      expect(q.text.trim().length).toBeGreaterThan(5);
      expect(q.category).toBeTruthy();
    });
  });
});

describe("getDateKeyLocal", () => {
  it("formatea con ceros a la izquierda", () => {
    expect(getDateKeyLocal(new Date(2026, 0, 5))).toBe("2026-01-05");
    expect(getDateKeyLocal(new Date(2026, 10, 17))).toBe("2026-11-17");
  });
});

describe("getDailySeedForCouple", () => {
  it("los dos de la pareja ven la misma pregunta el mismo día", () => {
    const a = getDailySeedForCouple("ABC123", "2026-11-17");
    const b = getDailySeedForCouple("ABC123", "2026-11-17");
    expect(a).toBe(b);
  });

  it("siempre devuelve una pregunta del banco", () => {
    for (let d = 1; d <= 28; d++) {
      const key = `2026-02-${String(d).padStart(2, "0")}`;
      expect(DAILY_SEED_QUESTIONS).toContain(getDailySeedForCouple("XYZ", key));
    }
  });

  it("rota: en un mes salen muchas preguntas distintas", () => {
    const vistas = new Set();
    for (let d = 1; d <= 30; d++) vistas.add(getDailySeedForCouple("ABC123", `2026-11-${String(d).padStart(2, "0")}`).id);
    expect(vistas.size).toBeGreaterThan(10);
  });

  it("sin código de pareja da la primera pregunta", () => {
    expect(getDailySeedForCouple("", "2026-11-17")).toBe(DAILY_SEED_QUESTIONS[0]);
    expect(getDailySeedForCouple(null)).toBe(DAILY_SEED_QUESTIONS[0]);
  });
});

describe("getDailySeedDocId", () => {
  it("une código y fecha", () => {
    expect(getDailySeedDocId("ABC123", "2026-11-17")).toBe("ABC123_2026-11-17");
  });
});
