import { describe, it, expect } from "vitest";
import { anclar, limitesZoom, medir, suavizar } from "./zoom";

const MAPAS = [{ w: 2160, h: 1214 }, { w: 5320, h: 748 }];

describe("zoom de los mapas", () => {
  it("el mapa siempre cubre toda la vista: ni al entrar ni al alejar se ven los bordes", () => {
    for (const mapa of MAPAS) for (const [w, h] of [[375, 337], [375, 471], [375, 812], [812, 375], [1280, 800]]) {
      const { min, max } = limitesZoom(w, h, mapa);
      expect(mapa.w * min).toBeGreaterThanOrEqual(w - 0.01);
      expect(mapa.h * min).toBeGreaterThanOrEqual(h - 0.01);
      expect(max).toBeGreaterThan(min);
    }
  });
  it("la curva empieza en 0 y acaba en 1", () => {
    expect(suavizar(0)).toBe(0);
    expect(suavizar(1)).toBe(1);
    expect(suavizar(0.5)).toBeCloseTo(0.5);
  });
  it("el punto bajo los dedos no se mueve al cambiar la escala", () => {
    const scroll = 300, dedo = 120, p = (scroll + dedo) / 1;
    expect(p * 1.6 - anclar(p, 1.6, dedo)).toBeCloseTo(dedo);
  });
  it("mide el centro y la separación de los dedos", () => {
    expect(medir({ clientX: 10, clientY: 50 }, { clientX: 40, clientY: 90 }, { left: 5, top: 20 })).toEqual({ x: 20, y: 50, d: 50 });
  });
});
