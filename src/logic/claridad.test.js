// Cada semilla debe entenderse sin contexto: portada con lo que se hace hoy y una instrucción en cada ejercicio.
import { describe, it, expect } from "vitest";
import { SEMILLA_ACT } from "../lessons/semilla11.config";
import { SEMILLA_12 } from "../lessons/semilla12.config";
import { SEMILLA_14 } from "../lessons/semilla14.config";
import { TODAS_SEMILLAS } from "../lessons/LenguajesSerie";

const SIN_AYUDA = new Set(["portada", "lectura", "sembrada", "necesidad_2", "necesidad_3"]); // las rondas 2 y 3 siguen la instrucción de la 1

describe("claridad de las semillas", () => {
  for (const s of [SEMILLA_ACT, SEMILLA_12, SEMILLA_14]) {
    it(`${s.id}: la portada dice de qué trata, los pasos, cuánto dura y qué ve la pareja`, () => {
      const p = s.pantallas[s.inicio];
      expect(p.tipo).toBe("inicio");
      expect(p.pasos).toHaveLength(3);
      expect(p.subtitulo).toBeTruthy();
      expect(p.duracion).toMatch(/minutos.*[Tt]u pareja solo verá/);
    });
    it(`${s.id}: cada ejercicio trae su instrucción`, () => {
      for (const [id, p] of Object.entries(s.pantallas)) if (!SIN_AYUDA.has(id)) expect(p.ayuda, id).toBeTruthy();
    });
  }
  it("cada semilla del Camino dice de qué trata en pocas palabras", () => {
    const visibles = TODAS_SEMILLAS.filter(s => s.caminoTitulo);
    expect(visibles.length).toBeGreaterThanOrEqual(10);
    for (const s of visibles) expect(s.caminoTitulo.length, s.id).toBeLessThanOrEqual(24);
  });
});
