import { describe, it, expect } from "vitest";
import { anotarHoy, tocaSemilla, habitoDeHoy, elegirHoy, textoHoy } from "./hoy";
import { HOY_HABITOS, HOY_SEMILLAS, HABITOS_SIN_RUTINA } from "../content/hoy";
import { RAICES_HABITOS } from "../content/raices";
import { TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { nombreO } from "./jacaranda";

const HOY = "2026-12-25"; // dos días seguidos cubren hábito y pregunta
const leccion = (x = {}) => ({ kind: "leccion", key: "l-1", status: "current", lesson: { id: "love_languages", semillaId: "palabras_afirmacion" }, ...x });
const pregunta = (x = {}) => ({ kind: "conoce", key: "q-1", status: "current", ...x });
const elegir = x => elegirHoy({ raices: {}, fecha: HOY, ...x });

describe("tarjeta Hoy", () => {
  it("el primer día propone la primera semilla", () => {
    expect(elegir({ nodos: [leccion()] }).nodo.key).toBe("l-1");
  });
  it("deja dos días entre semillas y no más de tres por semana", () => {
    expect(tocaSemilla([], HOY)).toBe(true);
    expect(tocaSemilla(["2026-12-24"], HOY)).toBe(false);
    expect(tocaSemilla(["2026-12-23"], HOY)).toBe(true);
    expect(tocaSemilla(["2026-12-19", "2026-12-21", "2026-12-23"], HOY)).toBe(false);
    expect(elegir({ nodos: [leccion()], semillas: [HOY] }).tipo).toBe("habito");
    expect(elegir({ nodos: [leccion()], semillas: [HOY], mas: true }).tipo).toBe("paso");
  });
  it("lo que la pareja ya hizo va primero", () => {
    expect(elegir({ nodos: [leccion({ suParte: true })], semillas: [HOY] }).tipo).toBe("paso");
    const firma = { kind: "acuerdo", key: "a-1", status: "negotiate", bounce: true };
    expect(elegir({ nodos: [firma, leccion()] }).nodo.key).toBe("a-1");
    expect(elegir({ nodos: [{ ...firma, bounce: false }, leccion()] }).nodo.key).toBe("l-1");
  });
  it("alterna hábito y pregunta de un día a otro", () => {
    const tipos = ["2026-12-25", "2026-12-26"].map(fecha => elegir({ nodos: [pregunta()], fecha }).tipo).sort();
    expect(tipos).toEqual(["habito", "paso"]);
  });
  it("el hábito sale de la rutina de Nosotros y no repite lo ya marcado", () => {
    const data = { seleccion: ["n_cancion", "n_jugar"], custom: [], dias: { [HOY]: ["n_cancion"] } };
    expect(habitoDeHoy(data, HOY).id).toBe("n_jugar");
    expect(HABITOS_SIN_RUTINA).toContain(habitoDeHoy({}, HOY).id);
  });
  it("anotar: cuenta solo lo de hoy", () => {
    const a = anotarHoy(null, "2026-12-24", true);
    expect(a).toEqual({ fecha: "2026-12-24", pasos: 1, semillas: ["2026-12-24"] });
    expect(anotarHoy(a, HOY)).toEqual({ fecha: HOY, pasos: 1, semillas: ["2026-12-24"] });
  });
  it("todo tiene texto propio y corto", () => {
    for (const h of RAICES_HABITOS.nosotros) expect(HOY_HABITOS[h.id], h.id).toBeTruthy();
    for (const s of TODAS_SEMILLAS) expect(HOY_SEMILLAS[s.id] || s.id.endsWith("Anterior"), s.id).toBeTruthy();
    for (const t of [...Object.values(HOY_SEMILLAS), ...Object.values(HOY_HABITOS).map(h => h[0])]) expect(t.length, t).toBeLessThanOrEqual(48);
  });
  it("sin nombre dice «tu pareja»", () => {
    expect(nombreO("?")).toBe("tu pareja");
    const t = textoHoy(elegir({ nodos: [pregunta({ suParte: true })] }), nombreO("?"));
    expect(t.titulo).toBe("Tu pareja ya contestó. Te toca");
  });
});
