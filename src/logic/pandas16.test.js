import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { PREGUNTAS_PANDAS, FRASES_ADIVINA, EJES, PANDAS } from "../content/pandas16";
import { MINI_IPIP } from "../content/tests";
import { capasRopa } from "./jardin";
import { calcularEjes, conPrevias, primeraVacia, guardar, leer, resultado, comparar, calcularAdivinanza, compararAdivinanza } from "./pandas16";

const todas = (f) => Object.fromEntries(PREGUNTAS_PANDAS.map((q, i) => [i, String(f(q))]));

describe("contenido", () => {
  it("10 preguntas por rasgo, sin repetir, con la clave oficial del IPIP", () => {
    expect(new Set(PREGUNTAS_PANDAS.map((q) => q.text)).size).toBe(40);
    const directas = { E: 5, O: 7, A: 6, C: 6 };
    EJES.forEach(({ id }) => {
      const suyas = PREGUNTAS_PANDAS.filter((q) => q.domain === id);
      expect(suyas).toHaveLength(10);
      expect(suyas.filter((q) => q.key === "direct")).toHaveLength(directas[id]);
    });
  });
  it("trae las 16 del Mini-IPIP que no son de sensibilidad emocional", () => {
    const esperadas = MINI_IPIP.map((q, i) => (q.domain === "N" ? null : i)).filter((i) => i != null);
    expect(PREGUNTAS_PANDAS.filter((q) => q.mini != null).map((q) => q.mini).sort((a, b) => a - b)).toEqual(esperadas);
  });
  it("16 pandas completos, distintos y con ropa que existe", () => {
    const lista = Object.entries(PANDAS);
    expect(lista).toHaveLength(16);
    lista.forEach(([clave, p]) => {
      expect(clave).toMatch(/^[01]{4}$/);
      ["nombre", "fondo", "lema", "aporta", "cuida", "prueba"].forEach((k) => expect(p[k], `${clave}.${k}`).toBeTruthy());
      const capas = capasRopa(Object.fromEntries(p.ropa.map((r) => [r, true])));
      expect(capas).toHaveLength(p.ropa.length);
      capas.forEach((c) => expect(existsSync(`public/jardin/ropa/${c}.webp`), c).toBe(true));
    });
    ["nombre", "fondo", "lema"].forEach((k) => expect(new Set(lista.map(([, p]) => p[k])).size).toBe(16));
    expect(new Set(lista.map(([, p]) => p.ropa.join())).size).toBe(16);
  });
  it("textos sin barras de género", () => expect(JSON.stringify([PANDAS, EJES, PREGUNTAS_PANDAS])).not.toMatch(/o\/a|@/));
});

describe("puntaje", () => {
  it("cada combinación de rasgos llega a su panda", () => {
    Object.keys(PANDAS).forEach((clave) => {
      const alto = Object.fromEntries(EJES.map((e, i) => [e.id, clave[i] === "1"]));
      const r = resultado(calcularEjes(todas((q) => (alto[q.domain] === (q.key === "direct") ? 5 : 1))));
      expect(r.clave).toBe(clave);
      expect(r.mitad).toEqual([]);
    });
  });
  it("todo neutral queda a la mitad en los cuatro", () => expect(resultado(calcularEjes(todas(() => 3))).mitad).toEqual(["E", "O", "A", "C"]));
  it("sin todas las respuestas no hay resultado", () => {
    const r = todas(() => 3); delete r[7];
    expect(primeraVacia(r)).toBe(7);
    expect(calcularEjes(r)).toBeNull();
  });
  it("aprovecha lo contestado en Tu personalidad y respeta lo nuevo", () => {
    const previas = Object.fromEntries(MINI_IPIP.map((_, i) => [i, "4"]));
    expect(Object.keys(conPrevias(previas, {}))).toHaveLength(16);
    expect(conPrevias(previas, { 0: "1" })[0]).toBe("1");
    expect(conPrevias({}, {})).toEqual({});
  });
  it("guarda y lee; lo dañado no truena", () => {
    const e = { E: 0, O: 80, A: 100, C: 42 };
    expect(leer(guardar(e))).toEqual(e);
    [undefined, "", ",,,", "1,2,3", "a,b,c,d", "1,2,3,400"].forEach((t) => expect(leer(t)).toBeNull());
  });
});

describe("pareja", () => {
  it("primero la mayor diferencia, con los nombres en su lugar", () => {
    const c = comparar({ E: 20, O: 60, A: 60, C: 60 }, { E: 90, O: 65, A: 60, C: 30 }, "Ana", "Beto");
    expect(c.map((x) => x.id).slice(0, 2)).toEqual(["E", "C"]);
    expect(c[0].texto).toContain("Beto se recarga con gente y Ana con calma");
    expect(c.filter((x) => x.distintos)).toHaveLength(2);
    c.forEach((x) => expect(x.texto).not.toMatch(/[{}]/));
  });
  it("del mismo lado se parecen, aunque uno marque más", () => {
    const a = comparar({ E: 55, O: 55, A: 55, C: 55 }, { E: 95, O: 55, A: 55, C: 55 }, "Ana", "Beto").find((x) => x.id === "E");
    expect(a.distintos).toBe(false);
    expect(a.texto).toBe(EJES[0].iguales[1]);
  });
  it("cerca de la mitad menciona al panda de al lado; lejos, no", () => {
    expect(resultado({ E: 52, O: 80, A: 80, C: 80 }).vecino.nombre).toBe(PANDAS["0111"].nombre);
    expect(resultado({ E: 90, O: 80, A: 80, C: 80 }).vecino).toBeNull();
  });
});

describe("¿Qué tanto me conoces?", () => {
  const como = (f) => Object.fromEntries(FRASES_ADIVINA.map((q, i) => [i, String(f(q))]));
  it("4 frases por rasgo, las mismas del test y con su misma clave", () => {
    EJES.forEach(({ id }) => expect(FRASES_ADIVINA.filter((q) => q.domain === id)).toHaveLength(4));
    const delTest = Object.fromEntries(PREGUNTAS_PANDAS.filter((q) => q.mini != null).map((q) => [q.mini, q.key]));
    expect(Object.fromEntries(FRASES_ADIVINA.map((q) => [q.mini, q.key]))).toEqual(delTest);
    FRASES_ADIVINA.forEach((q) => { expect(q.text).not.toBe(MINI_IPIP[q.mini].text); expect(q.text).not.toMatch(/o\/a/); });
  });
  it("llega a los 16 pandas y pide las 16 respuestas", () => {
    Object.keys(PANDAS).forEach((clave) => {
      const alto = Object.fromEntries(EJES.map((e, i) => [e.id, clave[i] === "1"]));
      expect(resultado(calcularAdivinanza(como((q) => (alto[q.domain] === (q.key === "direct") ? 5 : 1)))).clave).toBe(clave);
    });
    const r = como(() => 3); delete r[15];
    expect(calcularAdivinanza(r)).toBeNull();
  });
  it("dice qué tan cerca quedó en cada rasgo", () => {
    const c = compararAdivinanza({ E: 50, O: 50, A: 50, C: 50 }, { E: 65, O: 66, A: 20, C: 81 });
    expect(c.map((x) => x.nivel)).toEqual(["cerca", "casi", "casi", "sorpresa"]);
  });
  it("cada rasgo trae su pregunta", () => EJES.forEach((e) => expect(e.pregunta).toMatch(/^¿|^Cuando.*¿/)));
});
