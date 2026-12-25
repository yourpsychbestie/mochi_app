import { describe, it, expect } from "vitest";
import { TEMAS_PICA } from "../content/pica";
import { crearPica, empezar, verSecreto, cambiarTema, darPista, moverChile, destapar, seguir, banda, cercania, RONDAS_PICA, MAX_PISTA } from "./pica";

const abrir = (o) => verSecreto(empezar(crearPica(TEMAS_PICA, o)));
const ronda = (e) => seguir(destapar(darPista(verSecreto(e), "Ir a una boda")));

describe("¿qué tanto pica?", () => {
  it("son 6 pistas, 3 de cada quien, con temas distintos", () => {
    let e = empezar(crearPica(TEMAS_PICA, { empieza: 1 }));
    for (let i = 0; i < RONDAS_PICA; i++) { expect(e.fase).toBe("pasar"); e = ronda(e); }
    expect(e.fase).toBe("fin");
    expect(e.notas.map(n => n.de)).toEqual([1, 0, 1, 0, 1, 0]);
    expect(new Set(e.notas.map(n => n.tema.id)).size).toBe(RONDAS_PICA);
  });
  it("el celular cambia de manos antes de cada totopo, y el chile vuelve al centro", () => {
    let e = destapar(moverChile(darPista(abrir(), "Tacos"), 90));
    e = seguir(e);
    expect([e.fase, e.turno, e.chile, e.pista]).toEqual(["pasar", 1, 50, ""]);
  });
  it("no acepta una pista vacía y recorta la muy larga", () => {
    const e = abrir();
    expect(darPista(e, "   ")).toBe(e);
    expect(darPista(e, "a".repeat(80)).pista).toHaveLength(MAX_PISTA);
  });
  it("cambiar de tema no mueve el totopo ni gasta la pista", () => {
    const e = abrir(), c = cambiarTema(e);
    expect(c.tema.id).not.toBe(e.tema.id);
    expect([c.secreto, c.fase, c.mazo.length]).toEqual([e.secreto, "secreto", e.mazo.length]);
  });
  it("el chile no se sale del plato ni se mueve después de destapar", () => {
    const e = darPista(abrir(), "Tacos");
    expect([moverChile(e, -20).chile, moverChile(e, 140).chile]).toEqual([0, 100]);
    const r = destapar(e);
    expect(moverChile(r, 10)).toBe(r);
  });
  it("dice qué tan cerca quedó", () => {
    expect(cercania({ secreto: 50, chile: 55 })).toBe("¡Le atinaste!");
    expect(cercania({ secreto: 50, chile: 30 })).toBe("¡Casi, casi!");
    expect(cercania({ secreto: 90, chile: 10 })).toBe("¡Qué sorpresa!");
    expect([0, 19, 20, 50, 99, 100].map(banda)).toEqual([0, 0, 1, 2, 4, 4]);
  });
  it("cada tema está completo, cabe en su letrero y va sin género", () => {
    TEMAS_PICA.forEach(t => {
      expect(t.dice).toHaveLength(5);
      t.dice.forEach(d => expect(d).toContain("{da}"));
      expect(t.adivina).toContain("{da}");
      expect(Math.max(t.izq.length, t.der.length)).toBeLessThanOrEqual(17);
      expect(JSON.stringify(t)).not.toMatch(/[oa]\/[oa]/);
    });
    expect(new Set(TEMAS_PICA.map(t => t.id)).size).toBe(TEMAS_PICA.length);
  });
});
