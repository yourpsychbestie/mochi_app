import { describe, it, expect } from "vitest";
import { SEMILLA_TIEMPO as S } from "../lessons/semilla2.config";
import { cojinesElegidos, alternarCojin, meterPropio, celsDormidos, planRescate, opcionesQue, ratito, detalleRatito, cuandoEstrenan, retomarAnterior, MAX_COJINES } from "./fuerte";
import { puedeContinuar, siguientePantalla } from "./leccionFlow";
import { crearHabitoSemilla, agregarHabitoSemilla, decidirHabitoSemilla } from "./raices";

const P = S.pantallas;
const listo = { cojines: ["platicar", "x1"], propios: [{ id: "x1", texto: "Armar un rompecabezas" }], dormidos: ["rosa", "azul"], freno: "cansancio", que: "platicar", cuando: "cenar" };

describe("cojines", () => {
  it("se meten en orden, se sacan y caben uno por foquito", () => {
    let r = {};
    for (const id of ["bailar", "platicar"]) r = { ...r, ...alternarCojin(r, id) };
    expect(cojinesElegidos(P.cojines, r).map(x => x.label)).toEqual(["Bailar", "Platicar"]);
    expect(alternarCojin(r, "bailar").cojines).toEqual(["platicar"]);
    const lleno = { cojines: P.cojines.opciones.slice(0, MAX_COJINES).map(o => o.id) };
    expect(alternarCojin(lleno, "musica")).toEqual({});
    expect(meterPropio(P.cojines, lleno, "Leer")).toEqual({});
  });
  it("uno propio: limpio, sin repetir y reconoce los que ya existen", () => {
    const r = meterPropio(P.cojines, {}, "  armar  legos. ", "x1");
    expect(r).toEqual({ cojines: ["x1"], propios: [{ id: "x1", texto: "Armar legos" }] });
    expect(meterPropio(P.cojines, r, "ARMAR LEGOS")).toEqual({});
    expect(meterPropio(P.cojines, r, "bailar").cojines).toEqual(["x1", "bailar"]);
    expect(meterPropio(P.cojines, r, "  ")).toEqual({});
  });
});

describe("recorrido", () => {
  it("las 7 pantallas en orden", () => {
    const orden = [S.inicio];
    while (siguientePantalla(S, orden.at(-1), {})) orden.push(siguientePantalla(S, orden.at(-1), {}));
    expect(orden).toEqual(["portada", "cojines", "juego", "celulares", "frenos", "ratito", "final"]);
  });
  it("el botón se prende hasta que hay respuesta", () => {
    for (const id of ["cojines", "juego", "celulares", "frenos", "ratito"]) expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
    for (const id of ["cojines", "celulares", "frenos", "ratito"]) expect(puedeContinuar(P[id], { respuestas: listo }), id).toBe(true);
    expect(celsDormidos(P.celulares, { dormidos: ["rosa"] })).toBe(false);
  });
  it("cada freno tiene su plan; el propio usa lo que escribió", () => {
    for (const o of P.frenos.opciones) {
      const x = planRescate(P.frenos, { freno: o.id });
      expect(x.si).toMatch(/^Si .*…$/);
      expect(x.entonces).toMatch(/^entonces /);
    }
    expect(planRescate(P.frenos, { freno: "otro", frenoOtro: "la tarea." }).si).toBe("Si se atraviesa “la tarea”…");
    expect(planRescate(P.frenos, { freno: "otro", frenoOtro: " " })).toBeNull();
  });
});

describe("el ratito", () => {
  const de = r => ratito(P.cojines, P.ratito, r);
  it("primero lo que metió al fuerte y nunca menos de 3", () => {
    expect(opcionesQue(P.cojines, listo).map(o => o.id)).toEqual(["platicar", "x1", "bailar"]);
    expect(opcionesQue(P.cojines, {}).length).toBe(3);
  });
  it("se lee como frase", () => {
    expect(detalleRatito(de(listo))).toBe("Platicar al cenar · 10 min");
    expect(detalleRatito(de({ ...listo, que: "x1", cuando: "noche", cuanto: "30" }))).toBe("Armar un rompecabezas en la noche · 30 min");
  });
  it("cenar siempre es al cenar", () => {
    const x = de({ cojines: ["cenar"], que: "cenar", cuando: "manana" });
    expect(x.cuando.id).toBe("cenar");
    expect(detalleRatito(x)).toBe("Cenar juntos · 10 min");
  });
  it("si sacó ese cojín después, hay que volver a elegir", () => {
    const r = { cojines: ["musica", "serie", "juego"], que: "platicar", cuando: "cenar" };
    expect(puedeContinuar(P.ratito, { respuestas: r })).toBe(false);
  });
  it("si el momento ya pasó, lo estrenan mañana", () => {
    const a = h => new Date(2026, 11, 23, h), [manana, cenar, noche] = P.ratito.cuandos;
    expect(cuandoEstrenan(cenar, a(12))).toBe("Hoy al cenar lo estrenan");
    expect(cuandoEstrenan(cenar, a(22))).toBe("Mañana al cenar lo estrenan");
    expect(cuandoEstrenan(manana, a(8))).toBe("Hoy en la mañana lo estrenan");
    expect(cuandoEstrenan(manana, a(18))).toBe("Mañana temprano lo estrenan");
    expect(cuandoEstrenan(noche, a(23))).toBe("Hoy en la noche lo estrenan");
  });
});

describe("a la rutina de Nosotros, no a acuerdos", () => {
  const h = crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: S.habito(S.resultado(listo)) }, "2026-12-23");
  it("14 días, con el ratito como detalle", () => {
    expect(h).toMatchObject({ id: "s_semilla2", texto: "Nuestro ratito sin cel", detalle: "Platicar al cenar · 10 min", para: "juntos", hasta: "2027-01-06", sinAcuerdo: true });
    expect(S.acuerdo).toBeUndefined();
  });
  it("a la pareja no le llegan los cojines, los frenos ni el lugar", () => {
    expect(JSON.stringify(h)).not.toMatch(/rompecabezas|cansancio|energía|canasta|undefined/);
  });
  it("repetir la semilla lo actualiza sin duplicarlo", () => {
    const otro = { ...h, detalle: "Bailar en la noche · 20 min" };
    const d = agregarHabitoSemilla(agregarHabitoSemilla({}, h), otro);
    expect(d.custom).toEqual([otro]);
    expect(d.seleccion).toEqual([h.id]);
    expect(decidirHabitoSemilla(d, h.id, "seguir").custom[0].detalle).toBe(otro.detalle);
  });
});

it("quien iba a la mitad de la versión anterior conserva sus momentos", () => {
  expect(retomarAnterior({ pantalla: "ultima_vez", respuestas: { momentosFavoritos: ["peliculas", "conciertos", "otro"], momentoOtro: "ir al parque" } }))
    .toEqual({ cojines: ["serie", "antes_otro"], propios: [{ id: "antes_otro", texto: "Ir al parque" }] });
  expect(retomarAnterior(null)).toEqual({});
});
