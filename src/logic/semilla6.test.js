import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, SEMILLAS_RETIRADAS, TODAS_SEMILLAS, semillaDeLeccion, leccionCaminoId } from "../lessons/LenguajesSerie";
import { SEMILLA_APEGO as S, TEST_APEGO } from "../lessons/semilla6.config";
import { APEGO_ANTERIOR } from "../lessons/semilla6Anterior.config";
import { alternarOpcion, puedeContinuar, respuestasCompartibles, siguientePantalla, valor } from "./leccionFlow";
import { responderPiedra, resultadoDe, retomarAnterior, soloSigue, tablasDe, cosasQueAyudan } from "./puente";
import { crearHabitoSemilla, agregarHabitoSemilla, habitoVencido } from "./raices";

const P = S.pantallas;
const test = (a, e) => Object.fromEntries(TEST_APEGO.orden.map(id => [id, id[0] === "a" ? a : e]));
const listo = { alarma: ["preocupo"], rio: { idx: 9, respuestas: test(5, 1) }, meAyuda: ["abrace", "estamos_bien"], gesto: "nombrar", momentoGesto: "llegar" };

describe("Semilla no.6 conectada al Camino", () => {
  it("ocupa la parada vieja 'Estilos de Apego'", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(leccionCaminoId(S)).toBe("attachment_styles");
    expect(semillaDeLeccion("attachment_styles")).toBe(S);
  });
  it("las misiones de la versión anterior siguen teniendo su check-in", () => {
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "apego")).toBe(APEGO_ANTERIOR);
  });
  it("recorre las 8 pantallas en orden", () => {
    const orden = [S.inicio];
    while (siguientePantalla(S, orden.at(-1), listo)) orden.push(siguientePantalla(S, orden.at(-1), listo));
    expect(orden).toEqual(["portada", "alarma", "rio", "resultado", "juego", "calma", "gesto", "final"]);
  });
  it("el botón se prende hasta que hay respuesta", () => {
    for (const id of ["alarma", "rio", "juego", "calma", "gesto"]) expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
    for (const id of ["alarma", "rio", "calma", "gesto"]) expect(puedeContinuar(P[id], { respuestas: listo }), id).toBe(true);
    expect(puedeContinuar(P.gesto, { respuestas: { gesto: "nombrar" } })).toBe(false);
  });
});

describe("el río es el mismo test", () => {
  it("10 piedras en el orden del test y se puede cambiar una respuesta", () => {
    expect(P.rio.escenas.map(e => e.id)).toEqual(TEST_APEGO.orden);
    const r = responderPiedra(P.rio, { rio: { idx: 1, respuestas: { a1: 2 } } }, "a1", 5);
    expect(r).toEqual({ rio: { idx: 1, respuestas: { a1: 5 } } });
  });
  it("da los 5 resultados, cada uno con sus textos", () => {
    const de = (a, e) => resultadoDe(TEST_APEGO, { rio: { respuestas: test(a, e) } });
    expect([de(5, 1), de(1, 5), de(5, 5), de(1, 1), de(3, 3)]).toEqual(["busca", "se_aleja", "busca_y_se_aleja", "seguro", "depende"]);
    for (const x of Object.values(S.resultados)) for (const k of ["titulo", "pasa", "porque", "ayuda"]) expect(x[k]).toBeTruthy();
    expect(resultadoDe(TEST_APEGO, { rio: { respuestas: { a1: 3 } } })).toBeNull();
  });
  it("quien iba a la mitad de la versión anterior no pierde sus respuestas", () => {
    expect(retomarAnterior({ respuestas: { respuestasTest: { a1: 4, e1: 2 }, baile: "depende", meAyuda: ["abrace"] } }))
      .toEqual({ rio: { idx: 2, respuestas: { a1: 4, e1: 2 } }, meAyuda: ["abrace"] });
    expect(retomarAnterior(null)).toEqual({});
    expect(retomarAnterior({ respuestas: listo })).toBe(listo);
  });
});

describe("juego y tablas", () => {
  it("3 rondas, cada una con su respuesta, y todas invitan a preguntar", () => {
    expect(P.juego.escenas).toHaveLength(3);
    for (const e of P.juego.escenas) {
      expect(e.opciones.map(o => o.id)).toContain(e.correcta);
      expect(e.porque).toMatch(/pregunta: “¿/);
    }
    expect(valor(P.juego.boton, {})).toBe("Siguiente ronda");
    expect(valor(P.juego.boton, { juego: { idx: 2 } })).toBe("Continuar");
  });
  it("máximo 3 tablas, en el orden en que se eligen", () => {
    const tres = ["escuche", "abrace", "pregunte"];
    expect(alternarOpcion(P.calma, tres, "rato_solas")).toEqual(tres);
    expect(tablasDe(P.calma, [...tres, "ya_no_existe"]).map(o => o.id)).toEqual(tres);
    expect(tablasDe(P.calma, undefined)).toEqual([]);
    expect([cosasQueAyudan(1), cosasQueAyudan(3)]).toEqual(["Esto te ayuda", "Estas 3 cosas te ayudan"]);
  });
  it("si solo sigue con lo suyo, la alarma lo dice distinto", () => {
    expect(soloSigue(["sigo"])).toBe(true);
    expect(soloSigue(["sigo", "enojo"])).toBe(false);
  });
});

describe("privacidad y rutina", () => {
  it("a la pareja solo le llegan las tablas", () => {
    expect(respuestasCompartibles(S, S.resultado(listo))).toEqual({ meAyuda: ["abrace", "estamos_bien"] });
  });
  it("el gesto va a Yo por 14 días y nunca a acuerdos ni con su resultado", () => {
    const h = crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: S.habitoYo(S.resultado(listo)) }, "2026-12-24");
    expect(h).toMatchObject({ id: "s_semilla6", texto: "Al llegar a casa, le digo cómo me siento", para: "yo", hasta: "2027-01-07", sinAcuerdo: true });
    expect(JSON.stringify(h)).not.toMatch(/busca|ansiedad|undefined/);
    expect(habitoVencido(h, "2027-01-07")).toBe(true);
    expect(agregarHabitoSemilla({ introVisto: true }, h).seleccion).toEqual(["s_semilla6"]);
    expect([S.acuerdo, S.habito, S.reto]).toEqual([undefined, undefined, undefined]);
  });
  it("cada gesto queda bien escrito en cada momento", () => {
    const de = (gesto, cuando) => S.habitoYo({ gesto, cuando }).texto;
    expect(de("lugar_seguro", "despertar")).toBe("En la mañana, le respondo cuando me busca");
    expect(de("pedir_directo", "noche")).toBe("Al acostarme, le pido lo que necesito");
    expect(S.habitoYo({ gesto: null, cuando: "noche" })).toBeNull();
  });
  it("el gesto sugerido existe; «depende» no sugiere ninguno", () => {
    for (const id of Object.values(P.gesto.sugerido)) expect(P.gesto.gestos.map(g => g.id)).toContain(id);
    expect(P.gesto.sugerido.depende).toBeUndefined();
  });
});
