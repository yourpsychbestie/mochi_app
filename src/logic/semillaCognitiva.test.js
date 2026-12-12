import { describe, it, expect } from "vitest";
import { SEMILLA_COGNITIVA as S } from "../lessons/semillaCognitiva.config";
import {
  siguientePantalla, puedeContinuar, estadoGafas, valorMedidor, conMedidor, insertarPista,
  respuestasCompartibles, crearRetoDiario, registrarDiario, promedioDiario, retosEnRutina,
} from "./leccionFlow";

describe("Semilla TCC: flujo", () => {
  it("orden lineal de la 2 a la 8 y 11 pasos", () => {
    const orden = ["panda", "triangulo", "gafas", "pensamiento", "detective", "alternativas", "bifurcacion"];
    for (let i = 0; i < orden.length - 1; i++) expect(siguientePantalla(S, orden[i], {})).toBe(orden[i + 1]);
    expect(S.totalPasos).toBe(11);
    expect(S.portada.paso).toBe(1);
    expect(Object.values(S.pantallas).map(p => p.paso).sort((a, b) => a - b)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });
  it("bifurcación: malentendido salta a la 10; las otras dos pasan por la 9", () => {
    expect(siguientePantalla(S, "bifurcacion", { bifurcacion: "malentendido" })).toBe("juntos");
    expect(siguientePantalla(S, "bifurcacion", { bifurcacion: "me_lastima" })).toBe("cuidado");
    expect(siguientePantalla(S, "bifurcacion", { bifurcacion: "me_costo" })).toBe("cuidado");
    expect(siguientePantalla(S, "cuidado", {})).toBe("juntos");
    expect(siguientePantalla(S, "juntos", {})).toBe("listo");
  });
  it("el pensamiento es obligatorio; el detective no; alternativas con una basta", () => {
    expect(puedeContinuar(S.pantallas.pensamiento, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(S.pantallas.pensamiento, { respuestas: { pensamiento: "  " } })).toBe(false);
    expect(puedeContinuar(S.pantallas.pensamiento, { respuestas: { pensamiento: "Nunca me escucha" } })).toBe(true);
    expect(puedeContinuar(S.pantallas.detective, { respuestas: {} })).toBe(true);
    expect(puedeContinuar(S.pantallas.alternativas, { respuestas: { alternativas: ["", ""] } })).toBe(false);
    expect(puedeContinuar(S.pantallas.alternativas, { respuestas: { alternativas: ["", "Estaba cansado"] } })).toBe(true);
  });
});

describe("Semilla TCC: juego de las gafas", () => {
  const p = S.pantallas.gafas;
  it("recorre las 5 frases y solo deja seguir cuando comprobó todas", () => {
    expect(p.frases).toHaveLength(5);
    let r = {};
    for (let i = 0; i < 5; i++) {
      const g = estadoGafas(p, r);
      expect(g.ronda).toBe(i);
      expect(puedeContinuar(p, { respuestas: r })).toBe(false);
      r = { ...r, gafas: { ...(r.gafas || {}), [g.frase.id]: "etiquetado" }, gafasComprobadas: [...(r.gafasComprobadas || []), g.frase.id] };
      if (i < 4) r.gafasRonda = i + 1;
    }
    expect(estadoGafas(p, r).ultima).toBe(true);
    expect(puedeContinuar(p, { respuestas: r })).toBe(true);
  });
  it("marca acierto y error sin penalizar", () => {
    const f = p.frases[0];
    expect(estadoGafas(p, { gafas: { [f.id]: f.correcta }, gafasComprobadas: [f.id] }).acerto).toBe(true);
    expect(estadoGafas(p, { gafas: { [f.id]: "etiquetado" }, gafasComprobadas: [f.id] }).acerto).toBe(false);
  });
  it("cada frase tiene su respuesta entre las opciones", () => {
    const ids = p.opciones.map(o => o.id);
    expect(p.frases.map(f => f.correcta)).toEqual(ids);
  });
});

describe("Semilla TCC: medidor y pistas", () => {
  const m7 = S.pantallas.alternativas.medidor;
  it("Ahora empieza en Antes; sin Antes, en 5", () => {
    expect(valorMedidor(S.pantallas.pensamiento.medidor, {})).toBe(5);
    expect(valorMedidor(m7, { intensidadAntes: 8 })).toBe(8);
    expect(valorMedidor(m7, { intensidadAntes: 8, intensidadDespues: 3 })).toBe(3);
    expect(valorMedidor(m7, { intensidadAntes: 8, intensidadDespues: 0 })).toBe(0);
    expect(conMedidor(S.pantallas.pensamiento, { pensamiento: "x" }).intensidadAntes).toBe(5);
  });
  it("las pistas ponen el inicio de la frase", () => {
    const pistas = S.pantallas.pensamiento.pistas;
    expect(insertarPista("", "Siempre ", pistas)).toBe("Siempre ");
    expect(insertarPista("Siempre ", "Nunca ", pistas)).toBe("Nunca ");
    expect(insertarPista("Llega tarde", "Siempre ", pistas)).toBe("Siempre llega tarde");
  });
});

describe("Semilla TCC: privacidad", () => {
  const base = { pensamiento: "Nunca me escucha", alternativas: ["Estaba cansado", "", "No me oyó"], intensidadAntes: 8, intensidadDespues: 4, bifurcacion: "me_lastima", detective: { a_favor: "x" }, gafas: { lectura: "etiquetado" } };
  it("por defecto solo se comparten las alternativas", () => {
    const res = S.resultado(base);
    expect(respuestasCompartibles(S, res)).toEqual({ alternativas: ["Estaba cansado", "No me oyó"] });
  });
  it("'nada' no comparte nada; 'todo' suma el pensamiento", () => {
    expect(respuestasCompartibles(S, S.resultado({ ...base, compartir: "nada" }))).toEqual({});
    expect(respuestasCompartibles(S, S.resultado({ ...base, compartir: "todo" }))).toEqual({ pensamiento: "Nunca me escucha", alternativas: ["Estaba cansado", "No me oyó"] });
  });
  it("la bifurcación, la intensidad, el detective y las gafas nunca se comparten", () => {
    for (const compartir of ["nada", "alternativas", "todo"]) {
      const sale = respuestasCompartibles(S, S.resultado({ ...base, compartir }));
      for (const k of ["bifurcacion", "intensidadAntes", "intensidadDespues", "detective", "gafas", "pensoPanda", "compartir"]) expect(sale).not.toHaveProperty(k);
    }
    expect(S.resultado(base)).not.toHaveProperty("bifurcacion");
  });
});

describe("Semilla TCC: reto de 7 días", () => {
  const lunes = new Date(2026, 11, 7, 10, 0).getTime();
  const reto = crearRetoDiario({ tipo: S.reto.tipo, texto: S.reto.texto, dias: 7, ahora: lunes });
  it("dura 7 días en la rutina y luego pide el cierre", () => {
    expect(retosEnRutina([reto], "2026-12-13", new Date(2026, 11, 13, 23, 0).getTime())[0].vencido).toBe(false);
    expect(retosEnRutina([reto], "2026-12-14", new Date(2026, 11, 14, 0, 1).getTime())[0].vencido).toBe(true);
  });
  it("un registro por día y promedio antes/después", () => {
    expect(promedioDiario(reto)).toBeNull();
    let r = registrarDiario(reto, "2026-12-07", { intensidadAntes: 8, intensidadDespues: 4 });
    r = registrarDiario(r, "2026-12-08", { intensidadAntes: 7, intensidadDespues: 4 });
    r = registrarDiario(r, "2026-12-08", { intensidadAntes: 6, intensidadDespues: 3 }); // rehacer el mismo día reemplaza
    expect(Object.keys(r.registros)).toHaveLength(2);
    expect(promedioDiario(r)).toEqual({ antes: 7, despues: 3.5, dias: 2 });
  });
});
