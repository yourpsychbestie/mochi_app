import { describe, expect, it } from "vitest";
import { MITOS, MITOS_QUIZ } from "../content/mitos";
import { aciertos, correcta, distintas, guardar, leer, siguiente } from "./mitos";

const bien = Object.fromEntries(MITOS.map((p, i) => [i, correcta(p)]));

describe("¿Mito o realidad?", () => {
  it("cada frase trae explicación, algo que probar, una pregunta y una fuente con año", () => {
    expect(new Set(MITOS.map((p) => p.id)).size).toBe(12);
    MITOS.forEach((p) => {
      [p.frase, p.dice, p.prueba, p.platica].forEach((t) => expect(t.length).toBeGreaterThan(15));
      expect(p.fuente).toMatch(/, (19|20)\d\d\. [A-Z]/);
      expect(p.platica).toMatch(/^¿.*\?$/);
    });
  });
  it("no se puede ganar contestando siempre lo mismo", () => {
    const mitos = MITOS.filter((p) => p.mito).length;
    expect(mitos).toBeGreaterThanOrEqual(5);
    expect(mitos).toBeLessThanOrEqual(7);
  });
  it("los textos no llevan barras de género", () => {
    expect(JSON.stringify(MITOS)).not.toMatch(/[oa]\/[oa]s?\b|@/);
  });
  it("sigue donde te quedaste y solo guarda completo", () => {
    expect(siguiente({})).toBe(0);
    expect(siguiente({ 0: "M", 1: "R" })).toBe(2);
    expect(guardar({ 0: "M" })).toBeNull();
    expect(leer(guardar(bien))).toEqual(Object.values(bien));
  });
  it("no truena con datos incompletos o raros", () => {
    [undefined, null, "", "MR", "X".repeat(12), 5].forEach((t) => expect(leer(t)).toBeNull());
  });
  it("cuenta aciertos y encuentra dónde pensaron distinto", () => {
    const yo = leer(guardar(bien));
    expect(aciertos(yo)).toBe(12);
    const pareja = [...yo]; pareja[3] = pareja[3] === "M" ? "R" : "M";
    expect(aciertos(pareja)).toBe(11);
    expect(distintas(yo, pareja).map((p) => p.id)).toEqual([MITOS[3].id]);
    expect(distintas(yo, yo)).toEqual([]);
  });
  it("guarda un solo dato por persona", () => expect(MITOS_QUIZ.questions).toHaveLength(1));
});
