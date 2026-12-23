import { describe, it, expect } from "vitest";
import { INTENCIONES, MENSAJE_MAX, intencionDe, esSoloInicio, ofreceInicios, mensajeListo, tamanoLetra, cuerdas, fechaMensaje } from "./mensajes";

describe("mensajes de amor", () => {
  it("los mensajes de antes van sin etiqueta", () => {
    expect(intencionDe(undefined).id).toBe(null);
    expect(intencionDe("inventada").label).toBe("");
    expect(intencionDe("risa").label).toBe("Qué risa contigo");
  });
  it("un inicio sin completar no se puede mandar", () => {
    for (const i of INTENCIONES) for (const t of i.inicios) {
      expect(esSoloInicio(`${t} `)).toBe(true);
      expect(mensajeListo(`${t} `)).toBe(false);
      expect(mensajeListo(`${t} cantaste`)).toBe(true);
    }
    expect(mensajeListo("   ")).toBe(false);
    expect(mensajeListo("a".repeat(MENSAJE_MAX + 1))).toBe(false);
  });
  it("los inicios se esconden cuando ya hay algo propio", () => {
    expect(ofreceInicios("")).toBe(true);
    expect(ofreceInicios("Nadie como tú para ")).toBe(true);
    expect(ofreceInicios("Nadie como tú para bailar")).toBe(false);
  });
  it("la letra baja de tamaño con textos más largos", () => {
    const t = [10, 60, 140, 220].map(n => tamanoLetra("a".repeat(n)));
    expect(t).toEqual([...t].sort((a, b) => b - a));
    expect(new Set(t).size).toBe(4);
  });
  it("cuelga cuatro por cuerda", () => {
    expect(cuerdas([1, 2, 3, 4, 5]).map(c => c.length)).toEqual([4, 1]);
    expect(cuerdas([])).toEqual([]);
  });
  it("dice Hoy, y aguanta fechas rotas", () => {
    const hoy = new Date(2026, 11, 22, 18);
    expect(fechaMensaje(new Date(2026, 11, 22, 14, 14).toISOString(), { hoy })).toBe("Hoy");
    expect(fechaMensaje(new Date(2026, 11, 22, 14, 14).toISOString(), { hoy, hora: true })).toMatch(/^Hoy, 2:14/);
    expect(fechaMensaje(new Date(2026, 11, 20).toISOString(), { hoy })).toMatch(/20/);
    expect(fechaMensaje("nada")).toBe("");
  });
});
