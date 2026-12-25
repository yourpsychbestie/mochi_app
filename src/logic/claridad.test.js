// Cada semilla debe entenderse sin contexto: portada con lo que se hace hoy y una instrucción en cada ejercicio.
import { describe, it, expect } from "vitest";
import { SEMILLA_ACT } from "../lessons/semilla11.config";
import { SEMILLA_12 } from "../lessons/semilla12.config";
import { SEMILLA_13 } from "../lessons/semilla13.config";
import { SEMILLA_14 } from "../lessons/semilla14.config";
import { TODAS_SEMILLAS, SEMILLAS_RETIRADAS, leccionCaminoId } from "../lessons/LenguajesSerie";
import { readFileSync } from "node:fs";
import { ORDEN_SEMILLAS, etiquetaSemilla } from "../content/ordenSemillas";
import { avanceDe, puedeContinuar } from "./leccionFlow";

const SIN_AYUDA = new Set(["portada", "lectura", "sembrada"]);

describe("claridad de las semillas", () => {
  for (const s of [SEMILLA_ACT, SEMILLA_12, SEMILLA_13, SEMILLA_14]) {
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
    expect(visibles.length).toBeGreaterThanOrEqual(15);
    for (const s of visibles) expect(s.caminoTitulo.length, s.id).toBeLessThanOrEqual(24);
  });
  it("cada semilla dice en qué paso va, del 1 al último y sin saltos", () => {
    for (const s of TODAS_SEMILLAS) {
      const pasos = Object.keys(s.pantallas).map(id => avanceDe(s, id)).filter(Boolean);
      expect(pasos.length, s.id).toBeGreaterThan(4);
      expect(pasos.map(x => x.paso).sort((a, b) => a - b), s.id).toEqual(pasos.map((_, i) => i + 1));
      expect(avanceDe(s, s.inicio), s.id).toBeNull(); // la portada no es un paso
    }
  });
  it("el botón apagado dice qué falta, y cabe en un renglón", () => {
    for (const s of TODAS_SEMILLAS) for (const [id, p] of Object.entries(s.pantallas)) {
      if (!p.pendiente) continue;
      if (puedeContinuar(p, {}) && s.id !== "semilla10") throw new Error(`${s.id} ${id}: sin respuestas ya deja seguir`); // en "¿Pista o suposición?" solo se apaga con algo a medio escribir
      const texto = p.pendiente({}, {});
      expect(texto, `${s.id} ${id}`).toBeTruthy();
      expect(texto.length, texto).toBeLessThanOrEqual(28);
    }
  });
  it("los números van en el orden del Camino, sin saltos", () => {
    const fuente = readFileSync("src/bkApp.jsx", "utf8").match(/const CAMINO_LESSONS = \{[\s\S]*?\n\};/)[0];
    const paradas = [...fuente.matchAll(/"(\w+)"/g)].map(x => x[1])
      .flatMap(p => p === "love_languages" ? TODAS_SEMILLAS.map(leccionCaminoId).filter(c => c.startsWith("love_languages")) : [p]);
    const enCamino = paradas.map(p => TODAS_SEMILLAS.find(s => leccionCaminoId(s) === p)).filter(Boolean);
    expect(enCamino.map(s => s.id)).toEqual(ORDEN_SEMILLAS);
    expect(enCamino.map(s => s.portada.etiqueta)).toEqual(ORDEN_SEMILLAS.map((_, i) => `Semilla no.${i + 1}`));
    for (const s of SEMILLAS_RETIRADAS.filter(x => ORDEN_SEMILLAS.includes(x.id))) expect(s.portada.etiqueta, s.id).toBe(etiquetaSemilla(s));
  });
  it("un hábito guardado con el número de antes enseña el de hoy", () => {
    expect(etiquetaSemilla({ id: "semilla7", etiqueta: "Semilla no.7" })).toBe("Semilla no.6");
    expect(etiquetaSemilla({ id: "otra", etiqueta: "Algo" })).toBe("Algo");
  });
});
