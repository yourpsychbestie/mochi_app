import { describe, it, expect } from "vitest";
import { anclar, limitesZoom, medir, suavizar } from "./zoom";

const MAPAS = [{ w: 2160, h: 1214 }, { w: 5320, h: 748 }];

describe("zoom de los mapas", () => {
  it("se entra alejado y se puede alejar más, sin huecos a los lados", () => {
    for (const mapa of MAPAS) for (const holgado of [false, true]) for (const [w, h] of [[375, 337], [375, 471], [375, 812], [1280, 800]]) {
      const { min, max, inicial, llena } = limitesZoom(w, h, mapa, holgado);
      expect(mapa.w * min).toBeGreaterThanOrEqual(w - 0.01);
      expect(min).toBeLessThanOrEqual(inicial);
      expect(inicial).toBeLessThanOrEqual(llena);
      expect(max).toBeGreaterThan(llena);
    }
  });
  it("en pantalla completa se entra más lejos que en el recuadro", () => {
    for (const mapa of MAPAS) expect(limitesZoom(375, 812, mapa, true).inicial / limitesZoom(375, 812, mapa, true).llena)
      .toBeLessThan(limitesZoom(375, 812, mapa).inicial / limitesZoom(375, 812, mapa).llena);
  });
  it("en el celular, el recuadro del jardín deja ver casi todo a lo ancho y se puede ver completo", () => {
    const j = { w: 2160, h: 1214 }, { inicial, min } = limitesZoom(375, 337, j);
    expect(375 / inicial).toBeGreaterThan(j.w * 0.7);
    expect(375 / min).toBeCloseTo(j.w);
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
