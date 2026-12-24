import { describe, it, expect } from "vitest";
import { calcularAjusteJm, devolverFlores, BAMBU_LECCION, BAMBU_CONSEJO, primeraDelDia } from "./bambu";
import { TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { FLORES_RETIRADAS, GARDEN_ITEMS } from "../content/tienda";

// Precios de la tienda vieja (inventados para el test)
const VIEJOS = { flor: 30, arbol: 100, sombrero: 50 };

describe("calcularAjusteJm (deshacer el Jardín Mochi)", () => {
  it("devuelve lo gastado en la tienda nueva y quita lo que se había devuelto", () => {
    const jm = { owned: { arbol_navidad: true }, ropaOwned: { sudadera: true } }; // 80 + 60
    const garden = { flor: true };                                                  // 30
    expect(calcularAjusteJm(jm, garden, {}, VIEJOS)).toBe(140 - 30);
  });

  it("no cobra el regalo inicial (bambu_tallo)", () => {
    const jm = { owned: { bambu_tallo: true, flor_rosa: true } }; // solo flor_rosa = 20
    expect(calcularAjusteJm(jm, {}, {}, VIEJOS)).toBe(20);
  });

  it("puede salir negativo si se les devolvió más de lo que gastaron", () => {
    const garden = { arbol: true, flor: "owned" };
    const accessories = { sombrero: true };
    expect(calcularAjusteJm({}, garden, accessories, VIEJOS)).toBe(-180);
  });

  it("ignora objetos marcados como false y los que no tienen precio", () => {
    const jm = { owned: { arbol_navidad: false, inventado: true } };
    const garden = { flor: false, desconocido: true };
    expect(calcularAjusteJm(jm, garden, {}, VIEJOS)).toBe(0);
  });

  it("aguanta datos vacíos o null", () => {
    expect(calcularAjusteJm(null, null, null, VIEJOS)).toBe(0);
    expect(calcularAjusteJm(undefined, undefined, undefined, {})).toBe(0);
  });
});

describe("devolverFlores (peonía y lirio ya no se venden)", () => {
  const devolver = (garden, jm) => devolverFlores(garden, jm, FLORES_RETIRADAS);

  it("devuelve lo que costaron, estén colocadas o guardadas, y respeta lo demás", () => {
    const r = devolver({ peony: true, lily: "owned", cherry: true });
    expect(r.bambu).toBe(35);
    expect(r.garden).toEqual({ peony: false, lily: false, cherry: true });
    expect(devolver({ lily: true }).bambu).toBe(20);
  });
  it("no devuelve dos veces ni a quien no las tenía", () => {
    expect(devolver(devolver({ peony: true }).garden)).toBeNull();
    expect(devolver({ cherry: true })).toBeNull();
    expect(devolver(null)).toBeNull();
  });
  it("espera a que se deshaga el Jardín Mochi", () => {
    expect(devolver({ peony: true }, { v: 1 })).toBeNull();
    expect(devolver({ peony: true }, { v: 1, revertido: true }).bambu).toBe(15);
  });
  it("ya no están en la tienda", () => {
    expect(GARDEN_ITEMS.filter(i => i.id in FLORES_RETIRADAS)).toEqual([]);
  });
});

describe("premios de bambú", () => {
  it("una lección vale más que leer el consejo", () => {
    expect(BAMBU_LECCION).toBe(20);
    expect(BAMBU_CONSEJO).toBe(5);
    TODAS_SEMILLAS.forEach(s => expect(s.bambu ?? BAMBU_LECCION, s.id).toBe(BAMBU_LECCION));
  });
  it("mensajes y gracias dan bambú solo la primera vez del día", () => {
    const m = {}, ls = { get: k => m[k], set: (k, v) => { m[k] = v; } };
    expect(primeraDelDia(ls, "gracias_a", "2026-12-24")).toBe(true);
    expect(primeraDelDia(ls, "gracias_a", "2026-12-24")).toBe(false);
    expect(primeraDelDia(ls, "mensaje_a", "2026-12-24")).toBe(true);
    expect(primeraDelDia(ls, "gracias_a", "2026-12-25")).toBe(true);
  });
});
