import { describe, it, expect } from "vitest";
import { ropaDe, cambiarPrenda, guardarEnCloset } from "./vestuario";
import { capasRopa } from "./jardin";

describe("cada quien viste a su panda", () => {
  const closet = { boina: true, lentes: true, corona: "owned" };

  it("los dos empiezan con lo que ya traían puesto", () => {
    ["owner", "partner"].forEach(rol => expect(capasRopa(ropaDe(closet, undefined, rol))).toEqual(["lentes", "boina"]));
    expect(ropaDe(undefined, null, "owner")).toEqual({});
  });
  it("cambiarse no mueve la ropa de la pareja y conserva lo demás", () => {
    const vestuario = { owner: cambiarPrenda(ropaDe(closet, {}, "owner"), "corona") };
    expect(capasRopa(ropaDe(closet, vestuario, "owner"))).toEqual(["lentes", "corona"]);
    expect(capasRopa(ropaDe(closet, vestuario, "partner"))).toEqual(["lentes", "boina"]);
  });
  it("tocar lo que trae puesto lo quita, y queda escrito para que no regrese al juntarse en la nube", () => {
    const ropa = cambiarPrenda(ropaDe(closet, {}, "partner"), "boina");
    expect(ropa.boina).toBe("owned");
    expect(capasRopa(ropa)).toEqual(["lentes"]);
  });
  it("quitarse todo no regresa a la ropa de antes", () => {
    const ropa = ["boina", "lentes"].reduce(cambiarPrenda, ropaDe(closet, {}, "owner"));
    expect(capasRopa(ropaDe(closet, { owner: ropa }, "owner"))).toEqual([]);
  });
  it("lo comprado entra al clóset de los dos sin ponérselo a la pareja", () => {
    const nuevo = guardarEnCloset(closet, "bufanda");
    expect(nuevo.bufanda).toBe("owned");
    expect(capasRopa(ropaDe(nuevo, {}, "partner"))).toEqual(["lentes", "boina"]);
  });
  it("los dos pueden usar la misma prenda", () => {
    const v = { owner: cambiarPrenda({}, "sueter"), partner: cambiarPrenda({}, "sueter") };
    ["owner", "partner"].forEach(rol => expect(capasRopa(ropaDe({ sueter: "owned" }, v, rol))).toEqual(["sueter"]));
  });
});
