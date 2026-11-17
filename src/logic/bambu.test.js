import { describe, it, expect } from "vitest";
import { calcularAjusteJm } from "./bambu";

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
