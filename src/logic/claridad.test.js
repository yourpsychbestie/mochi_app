// Cada semilla debe entenderse sin contexto: portada con lo que se hace hoy y una instrucción en cada ejercicio.
import { describe, it, expect } from "vitest";
import { SEMILLA_ACT } from "../lessons/semilla11.config";
import { SEMILLA_12 } from "../lessons/semilla12.config";
import { SEMILLA_13 } from "../lessons/semilla13.config";
import { SEMILLA_14 } from "../lessons/semilla14.config";
import { TODAS_SEMILLAS, SEMILLAS_RETIRADAS, leccionCaminoId } from "../lessons/LenguajesSerie";
import { readFileSync } from "node:fs";
import { ORDEN_SEMILLAS, etiquetaSemilla } from "../content/ordenSemillas";
import { avanceDe, puedeContinuar, siguientePantalla } from "./leccionFlow";
import { existsSync } from "node:fs";
import { EXERCISES } from "../content/ejercicios";
import { OBJETIVOS, LETRERO_LECCION } from "../content/objetivos";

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
  it("cada lección del Camino abre con su nombre y su objetivo, en una frase corta", () => {
    const fuente = readFileSync("src/bkApp.jsx", "utf8").match(/const CAMINO_LESSONS = \{[\s\S]*?\n\};/)[0];
    const sueltas = [...fuente.matchAll(/"(\w+)"/g)].map(x => x[1]).filter(l => l !== "love_languages" && !TODAS_SEMILLAS.some(s => leccionCaminoId(s) === l));
    expect(Object.keys(OBJETIVOS).sort()).toEqual([...TODAS_SEMILLAS.map(s => s.id), ...sueltas].sort());
    for (const [id, texto] of Object.entries(OBJETIVOS)) expect(texto.length, id).toBeLessThanOrEqual(75);
    for (const s of TODAS_SEMILLAS) expect(s.pantallas[s.inicio].tipo, s.id).toBe("inicio");
    for (const id of sueltas) {
      expect(LETRERO_LECCION[id], id).toBeTruthy();
      expect(existsSync(`public/lessons/inicio/${id}.webp`), id).toBe(true);
    }
  });
  it("el contador cuenta las mismas partes que anuncia la portada, en orden y sin saltos", () => {
    for (const s of TODAS_SEMILLAS) {
      expect(s.partes?.length, s.id).toBe(s.pantallas[s.inicio].pasos.length);
      const vistas = Object.keys(s.pantallas).map(id => avanceDe(s, id)).filter(Boolean);
      expect(vistas.every(x => x.nombre === "Parte" && x.total === s.partes.length), s.id).toBe(true);
      expect([...new Set(vistas.map(x => x.paso))], s.id).toEqual(s.partes.map((_, i) => i + 1));
      // También en el orden en que se recorre: nunca regresa a una parte anterior
      const ruta = [s.inicio];
      while (siguientePantalla(s, ruta.at(-1), {})) ruta.push(siguientePantalla(s, ruta.at(-1), {}));
      const partes = ruta.map(id => avanceDe(s, id)?.paso).filter(Boolean);
      expect(partes, s.id).toEqual([...partes].sort((a, b) => a - b));
      expect(avanceDe(s, s.inicio), s.id).toBeNull(); // la portada no es un paso
    }
  });
  it("al repetir solo un pedazo de la semilla cuenta sus pantallas", () => {
    const s = TODAS_SEMILLAS.find(x => x.id === "semilla10");
    const pedazo = { ...s, inicio: "caso", pantallas: Object.fromEntries(s.repetir.map(id => [id, s.pantallas[id]])) };
    expect(avanceDe(pedazo, "caso")).toMatchObject({ nombre: "Paso", paso: 1 });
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
  it("cada lección ofrece un ejercicio que existe y es de su misma etapa o antes", () => {
    const app = readFileSync("src/bkApp.jsx", "utf8");
    const practica = Object.fromEntries([...app.match(/const CAMINO_LESSON_PRACTICE = \{[\s\S]*?\n\};/)[0].matchAll(/(\w+): "(\w+)"/g)].map(x => [x[1], x[2]]));
    for (const [, etapa, lista] of app.match(/const CAMINO_LESSONS = \{[\s\S]*?\n\};/)[0].matchAll(/^ {2}(\d): \[(.*)\]/gm)) for (const [, id] of lista.matchAll(/"(\w+)"/g)) {
      const ex = EXERCISES.find(e => e.id === practica[id]);
      expect(ex, id).toBeTruthy();
      expect(ex.difficulty, id).toBeLessThanOrEqual(Number(etapa));
    }
  });
  it("un hábito guardado con el número de antes enseña el de hoy", () => {
    expect(etiquetaSemilla({ id: "semilla7", etiqueta: "Semilla no.7" })).toBe("Semilla no.6");
    expect(etiquetaSemilla({ id: "otra", etiqueta: "Algo" })).toBe("Algo");
  });
});
