import { describe, it, expect } from "vitest";
import { TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { SEMILLA_13 as S } from "../lessons/semilla13.config";
import { configArmar } from "../lessons/componentes/SemillaCompletada";
import { mundoDe, piezaDe } from "../lessons/mundos";
import { sinEmoji, lineasHojita } from "../logic/mundos";

const P = S.pantallas;

describe("mundos de las semillas", () => {
  it("solo la Semilla no.13 tiene mundo; las demás se dibujan como siempre", () => {
    for (const s of TODAS_SEMILLAS.filter(x => x !== S)) {
      expect(mundoDe(s)).toBeNull();
      for (const p of Object.values(s.pantallas)) expect(piezaDe(s, p)).toBeNull();
    }
    expect(mundoDe(S)).toBeTruthy();
  });
  it("cada pieza que pide la config existe", () => {
    const pedidas = Object.values(P).filter(p => p.pieza);
    expect(pedidas).toContain(P.lectura);
    expect(pedidas).toContain(P.c_siento);
    for (const p of pedidas) expect(piezaDe(S, p)).toBeTruthy();
  });
  it("«Armar otro mensaje» conserva el mundo y la hojita", () => {
    const c = configArmar(S);
    expect(mundoDe(c)).toBe(mundoDe(S));
    expect(c.hojita).toBe(S.hojita);
  });
});

describe("lectura de la cocina", () => {
  it("siguen siendo 7 tarjetas y los pedacitos dicen lo mismo que la lección, en orden", () => {
    expect(P.lectura.tarjetas).toHaveLength(7);
    for (const t of P.lectura.tarjetas) {
      let resto = t.texto, desde = 0;
      for (const x of t.partes.flatMap(x => (typeof x === "string" ? [x] : x.t ? [x.t] : [x.antes, x.despues]))) {
        const i = t.texto.indexOf(x, desde);
        expect(i, `"${x}" en ${t.titulo}`).toBeGreaterThanOrEqual(0);
        desde = i + x.length;
        resto = resto.replace(x, "");
      }
      // Lo único que queda fuera son los conectores, que se ven como etiquetas al voltear
      expect(resto.replace(/En lugar de|prueba con|puede significar que/g, "").replace(/[\s.,"]/g, "")).toBe("");
    }
  });
  it("quita el emoji del título solo al dibujarlo", () => {
    expect(sinEmoji("👁️ Observar sin evaluar")).toBe("Observar sin evaluar");
    expect(sinEmoji("🙏 Pedir algo concreto")).toBe("Pedir algo concreto");
    expect(sinEmoji("¿Y ahora?")).toBe("¿Y ahora?");
    for (const t of P.lectura.tarjetas) expect(sinEmoji(t.titulo)).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

describe("hojita «Mi mensaje»", () => {
  it("se llena conforme contesta", () => {
    expect(lineasHojita({}, "sentimiento").map(l => [l.texto, l.estado])).toEqual([
      ["Lo que pasó", "falta"], ["Cómo me siento", "actual"], ["Lo que necesito", "falta"], ["Lo que pido", "falta"]]);
    const l = lineasHojita(S.hojita({ cPaso: { texto: "Los platos" }, cSiento: "frustración" }), "sentimiento");
    expect(l.map(x => [x.texto, x.estado])).toEqual([
      ["Lo que pasó", "listo"], ["Siento frustración", "actual"], ["Lo que necesito", "falta"], ["Lo que pido", "falta"]]);
  });
  it("con «Otro» usa lo que escribió", () => {
    expect(lineasHojita(S.hojita({ cSiento: "otro", cSientoOtro: "nostalgia" }), "sentimiento")[1].texto).toBe("Siento nostalgia");
  });
});
