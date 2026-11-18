import { describe, it, expect } from "vitest";
import { GARDEN_ITEMS, PANDA_ACCESSORIES, CHEST_GARDEN_ITEMS, CHEST_ACCESSORIES } from "./tienda";
import { EXERCISES, EXERCISE_SKILLS, CHEST_REWARDS, SKILL_LEVELS } from "./ejercicios";
import { CONOCE_CATS, CONOCE_LEVELS } from "./conocete";
import { BURBUJA_SECTIONS, BURBUJA_ITEM_MAP, BURBUJA_LEVELS } from "./burbuja";
import { CONSEJOS_DIARIOS } from "./consejos";
import { DIARIO_TYPES } from "./diario";
import { OB } from "./onboarding";
import { TEST_AREAS } from "./test";
import { DAILY_LESSONS } from "./lecciones";

const sinRepetidos = (lista, campo = "id") => {
  const ids = lista.map(x => x[campo]);
  const repetidos = ids.filter((id, i) => ids.indexOf(id) !== i);
  expect(repetidos).toEqual([]);
};

describe("tienda", () => {
  it("ids únicos y precios válidos", () => {
    sinRepetidos(GARDEN_ITEMS);
    sinRepetidos(PANDA_ACCESSORIES);
    [...GARDEN_ITEMS, ...PANDA_ACCESSORIES].forEach(i => {
      expect(typeof i.cost).toBe("number");
      expect(i.cost).toBeGreaterThanOrEqual(0);
    });
  });
  it("los objetos de cofre están en el catálogo y no se pueden comprar", () => {
    CHEST_GARDEN_ITEMS.forEach(i => expect(GARDEN_ITEMS).toContain(i));
    CHEST_ACCESSORIES.forEach(i => expect(PANDA_ACCESSORIES).toContain(i));
    [...CHEST_GARDEN_ITEMS, ...CHEST_ACCESSORIES].forEach(i => expect(i.cost).toBe(0));
  });
});

describe("ejercicios", () => {
  it("ids únicos y cada uno con una habilidad que existe", () => {
    sinRepetidos(EXERCISES);
    EXERCISES.forEach(ex => {
      expect(EXERCISE_SKILLS[ex.skill], `${ex.id}: habilidad "${ex.skill}"`).toBeTruthy();
      expect(ex.title).toBeTruthy();
    });
  });
  it("niveles de habilidad en orden creciente", () => {
    expect([...SKILL_LEVELS].sort((a, b) => a - b)).toEqual(SKILL_LEVELS);
    expect(CHEST_REWARDS.length).toBeGreaterThan(0);
  });
});

describe("conócete", () => {
  it("cada pregunta tiene su nivel (1, 2 o 3)", () => {
    Object.entries(CONOCE_CATS).forEach(([key, cat]) => {
      if (!cat.levels) return;
      expect(cat.levels.length, `${key}: niveles vs preguntas`).toBe(cat.preguntas.length);
      cat.levels.forEach(l => expect(CONOCE_LEVELS[l], `${key}: nivel ${l}`).toBeTruthy());
    });
  });
});

describe("burbuja", () => {
  it("ids de acuerdos únicos y con nivel válido", () => {
    sinRepetidos(BURBUJA_SECTIONS);
    const items = BURBUJA_SECTIONS.flatMap(s => s.items);
    sinRepetidos(items);
    expect(Object.keys(BURBUJA_ITEM_MAP)).toHaveLength(items.length);
    BURBUJA_SECTIONS.forEach(s => expect(BURBUJA_LEVELS[s.level], s.id).toBeTruthy());
  });
});

describe("textos", () => {
  it("consejos, diario, onboarding, test y lecciones cargan sin ids repetidos", () => {
    sinRepetidos(CONSEJOS_DIARIOS);
    sinRepetidos(DIARIO_TYPES);
    sinRepetidos(DAILY_LESSONS);
    sinRepetidos(TEST_AREAS);
    expect(OB.length).toBeGreaterThan(0);
  });
});
