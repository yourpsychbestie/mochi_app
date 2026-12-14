import { describe, it, expect } from "vitest";
import { anclar, limitesZoom, medir } from "./zoom";

describe("zoom de los mapas", () => {
  it("al alejar, el mapa siempre llena la vista", () => {
    for (const mapa of [{ w: 2160, h: 1214 }, { w: 5320, h: 748 }]) for (const [w, h] of [[375, 471], [375, 812], [1280, 800]]) {
      const { min, max } = limitesZoom(w, h, mapa);
      expect(mapa.w * min).toBeGreaterThanOrEqual(w - 0.01);
      expect(mapa.h * min).toBeGreaterThanOrEqual(h - 0.01);
      expect(max).toBeGreaterThan(min);
    }
  });
  it("en pantalla completa se puede alejar más, sin huecos a los lados", () => {
    const casa = { w: 5320, h: 748 }, a = limitesZoom(375, 812, casa), b = limitesZoom(375, 812, casa, true);
    expect(b.min).toBeLessThan(a.min);
    expect(casa.w * b.min).toBeGreaterThanOrEqual(375);
  });
  it("el punto bajo los dedos no se mueve al cambiar la escala", () => {
    const scroll = 300, dedo = 120, p = (scroll + dedo) / 1;
    expect(p * 1.6 - anclar(p, 1.6, dedo)).toBeCloseTo(dedo);
  });
  it("mide el centro y la separación de los dedos", () => {
    expect(medir({ clientX: 10, clientY: 50 }, { clientX: 40, clientY: 90 }, { left: 5, top: 20 })).toEqual({ x: 20, y: 50, d: 50 });
  });
});
