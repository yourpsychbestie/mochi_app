import { describe, it, expect } from "vitest";
import { anclar, limitesZoom, medir } from "./zoom";

describe("zoom de los mapas", () => {
  it("en el recuadro, el mapa siempre llena la vista y así se entra", () => {
    for (const mapa of [{ w: 2160, h: 1214 }, { w: 5320, h: 748 }]) for (const [w, h] of [[375, 337], [375, 471], [1280, 800]]) {
      const { min, max, inicial, llena } = limitesZoom(w, h, mapa);
      expect(mapa.w * min).toBeGreaterThanOrEqual(w - 0.01);
      expect(mapa.h * min).toBeGreaterThanOrEqual(h - 0.01);
      expect(inicial).toBe(llena);
      expect(max).toBeGreaterThan(min);
    }
  });
  it("en pantalla completa se puede alejar más y se entra de lejos, sin huecos a los lados", () => {
    for (const mapa of [{ w: 2160, h: 1214 }, { w: 5320, h: 748 }]) {
      const a = limitesZoom(375, 812, mapa), b = limitesZoom(375, 812, mapa, true);
      expect(b.min).toBeLessThan(a.min);
      expect(b.inicial).toBeLessThan(a.inicial);
      expect(b.inicial).toBeGreaterThanOrEqual(b.min);
      expect(mapa.w * b.min).toBeGreaterThanOrEqual(375);
    }
  });
  it("en el celular, al entrar al jardín ya no se ve a tamaño real", () => {
    expect(limitesZoom(375, 337, { w: 2160, h: 1214 }).inicial).toBeLessThan(0.3);
  });
  it("el punto bajo los dedos no se mueve al cambiar la escala", () => {
    const scroll = 300, dedo = 120, p = (scroll + dedo) / 1;
    expect(p * 1.6 - anclar(p, 1.6, dedo)).toBeCloseTo(dedo);
  });
  it("mide el centro y la separación de los dedos", () => {
    expect(medir({ clientX: 10, clientY: 50 }, { clientX: 40, clientY: 90 }, { left: 5, top: 20 })).toEqual({ x: 20, y: 50, d: 50 });
  });
});
