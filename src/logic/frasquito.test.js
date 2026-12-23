import { describe, it, expect } from "vitest";
import { estrellitas, sacarEstrellita, colorDeFrase, MAX_ESTRELLAS, COLORES_ESTRELLA } from "./frasquito";

const frases = n => Array.from({ length: n }, (_, i) => ({ id: `f${i}`, texto: `Frase ${i}` }));

describe("estrellitas del frasco", () => {
  it("hay una por frase, empezando desde el fondo", () => {
    expect(estrellitas([])).toEqual([]);
    const tres = estrellitas(frases(3));
    expect(tres).toHaveLength(3);
    expect(tres.every(e => e.fila === 0)).toBe(true);
  });
  it("nunca se desborda, no encima dos en el mismo lugar y muestra las más nuevas", () => {
    const e = estrellitas(frases(MAX_ESTRELLAS + 10));
    expect(e).toHaveLength(MAX_ESTRELLAS);
    expect(new Set(e.map(x => `${x.x}-${x.fila}`)).size).toBe(MAX_ESTRELLAS);
    expect(e.at(-1).id).toBe(`f${MAX_ESTRELLAS + 9}`);
    expect(e.every(x => x.x > 0 && x.x < 1)).toBe(true);
  });
  it("la misma frase conserva su color", () => {
    expect(colorDeFrase("abc")).toBe(colorDeFrase("abc"));
    expect(COLORES_ESTRELLA).toContain(colorDeFrase("abc"));
  });
});

describe("sacar una estrellita", () => {
  it("no repite la anterior", () => {
    for (const azar of [0, 0.5, 0.99]) expect(sacarEstrellita(frases(3), "f1", () => azar).id).not.toBe("f1");
  });
  it("con una sola frase vuelve a salir esa, y sin frases no sale nada", () => {
    expect(sacarEstrellita(frases(1), "f0").id).toBe("f0");
    expect(sacarEstrellita([], null)).toBe(null);
  });
});
