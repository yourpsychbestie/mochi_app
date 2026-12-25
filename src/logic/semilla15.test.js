import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, semillaDeLeccion, leccionCaminoId } from "../lessons/LenguajesSerie";
import { SEMILLA_15 as S } from "../lessons/semilla15.config";
import { puedeContinuar, respuestasCompartibles, siguientePantalla, valor } from "./leccionFlow";
import { ayudasDe, escribirNube, fraseTampoco, nubesDe, responderAguacero, tapaALosDos, tocarNube } from "./paraguas";
import { crearHabitoSemilla } from "./raices";

const P = S.pantallas;
const listo = { nubes: ["chamba", "otra"], nubeOtra: "La tesis", aguacero: { idx: 2, respuestas: { chamba: "pregunta", callar: "aqui", ayuda: "entre_dos" } }, meAyuda: ["abrazo", "escuche"], necesito: "cenar", hablamos: "rato", gesto: "preguntar", momentoGesto: "llegar" };

describe("Semilla no.15 conectada al Camino", () => {
  it("tiene su propia parada", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(leccionCaminoId(S)).toBe("stress_together");
    expect(semillaDeLeccion("stress_together")).toBe(S);
  });
  it("recorre las 8 pantallas en orden", () => {
    const orden = [S.inicio];
    while (siguientePantalla(S, orden.at(-1), listo)) orden.push(siguientePantalla(S, orden.at(-1), listo));
    expect(orden).toEqual(["portada", "nubes", "aguacero", "diferencia", "ayuda", "tampoco", "gesto", "final"]);
  });
  it("el botón se prende hasta que hay respuesta", () => {
    for (const id of ["nubes", "aguacero", "ayuda", "tampoco", "gesto"]) {
      expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
      expect(puedeContinuar(P[id], { respuestas: listo }), id).toBe(true);
    }
    expect(puedeContinuar(P.tampoco, { respuestas: { necesito: "cenar" } })).toBe(false);
  });
});

describe("las nubes", () => {
  it("«Hoy, ninguna» quita las demás, no dibuja nube y deja seguir", () => {
    const r = { ...listo, ...tocarNube(P.nubes, listo, "ninguna") };
    expect(r.nubes).toEqual(["ninguna"]);
    expect(nubesDe(P.nubes, r)).toEqual([]);
    expect(puedeContinuar(P.nubes, { respuestas: r })).toBe(true);
  });
  it("la que escribe se agrega, y al tocarla se borra", () => {
    const r = escribirNube(P.nubes, { nubes: ["ninguna"] }, " La tesis ");
    expect(r).toEqual({ nubes: ["otra"], nubeOtra: "La tesis" });
    expect(nubesDe(P.nubes, r)).toEqual([{ id: "otra", label: "La tesis" }]);
    expect(tocarNube(P.nubes, r, "otra")).toEqual({ nubes: [], nubeOtra: "" });
  });
});

describe("el aguacero", () => {
  it("3 rondas; preguntar no es la única forma de tapar a los dos", () => {
    const e = P.aguacero.escenas;
    expect(e).toHaveLength(3);
    expect(e.map(x => x.opciones.filter(o => o.losDos).length)).toEqual([1, 2, 2]);
    for (const o of e.flatMap(x => x.opciones)) expect(o.porque).not.toMatch(/\bmal\b|error|incorrect/i);
  });
  it("sin respuesta no los tapa, y se puede cambiar para ver qué pasa", () => {
    const e = P.aguacero.escenas[0];
    expect(tapaALosDos(e, null)).toBe(false);
    const r = responderAguacero(P.aguacero, { aguacero: { idx: 0, respuestas: { chamba: "peor" } } }, "chamba", "pregunta");
    expect(r).toEqual({ aguacero: { idx: 0, respuestas: { chamba: "pregunta" } } });
    expect(tapaALosDos(e, "pregunta")).toBe(true);
    expect([valor(P.aguacero.boton, {}), valor(P.aguacero.boton, listo)]).toEqual(["Siguiente ronda", "Continuar"]);
  });
});

it("la frase se arma con lo que elige", () => {
  expect(fraseTampoco(P.tampoco, {})).toBe("“Hoy también vengo mal. Primero necesito … y hablamos …, ¿va?”");
  expect(fraseTampoco(P.tampoco, listo)).toBe("“Hoy también vengo mal. Primero necesito cenar y hablamos al rato, ¿va?”");
});

describe("privacidad y rutina", () => {
  it("a la pareja solo le llega lo que le ayuda; las nubes y la frase ni se guardan", () => {
    const res = S.resultado(listo);
    expect(respuestasCompartibles(S, res)).toEqual({ meAyuda: ["abrazo", "escuche"] });
    expect(JSON.stringify(res)).not.toMatch(/chamba|tesis|cenar/);
    expect(ayudasDe(P.ayuda, ["abrazo", "ya_no_existe"]).map(o => o.id)).toEqual(["abrazo"]);
  });
  it("el hábito va a Yo por 14 días y nunca a acuerdos", () => {
    const h = crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: S.habitoYo(S.resultado(listo)) }, "2026-12-24");
    expect(h).toMatchObject({ id: "s_semilla15", texto: "Al llegar a casa, pregunto qué necesita", para: "yo", hasta: "2027-01-07", sinAcuerdo: true });
    expect([S.acuerdo, S.habito, S.reto]).toEqual([undefined, undefined, undefined]);
    expect(S.habitoYo({ gesto: null, cuando: "noche" })).toBeNull();
  });
});
