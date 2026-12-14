import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { nivelAgua, objetosVisibles, capasRopa } from "./jardin";
import { OBJETOS } from "../components/jardinMapa.config";
import { GARDEN_ITEMS, PANDA_ACCESSORIES } from "../content/tienda";
import { TIENDA_PANDAS } from "../components/TiendaArt";

const archivo = r => existsSync(`public/jardin/${r}.webp`);

describe("jardín ilustrado", () => {
  it("calcula el nivel de agua en los mismos cortes que el encabezado", () => {
    expect([0, 19, 20, 39, 40, 59, 60, 79, 80, 100].map(nivelAgua)).toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4, 4]);
    expect(nivelAgua(undefined)).toBe(0);
  });
  it("solo muestra lo colocado; peces y hojas necesitan estanque", () => {
    expect(objetosVisibles({ cherry: true, pagoda: "owned", koi1: true })).toEqual(["cherry"]);
    expect(objetosVisibles({ pond: true, koi1: true })).toEqual(["pond", "koi1"]);
    expect(objetosVisibles(null)).toEqual([]);
  });
  it("pone los lotos en la tinita cuando no hay estanque", () => {
    expect(objetosVisibles({ lotus1: true })).toEqual(["lotus1", "tina"]);
    expect(objetosVisibles({ lotus1: true, pond: "owned" })).toContain("tina");
    expect(objetosVisibles({ lotus1: true, pond: true })).not.toContain("tina");
  });
  it("ordena la ropa de abajo hacia arriba y omite lo guardado", () => {
    expect(capasRopa({ corona: true, lentes: true, bufanda: true, sueter: true, boina: "owned" })).toEqual(["sueter", "bufanda", "lentes", "corona"]);
    expect(capasRopa({ outfit_kimono: true }, "b")).toEqual(["kimono-b"]);
    expect(capasRopa(undefined)).toEqual([]);
  });
  it("todo lo que se puede tener está dibujado", () => {
    GARDEN_ITEMS.forEach(i => {
      expect(OBJETOS[i.id], i.id).toBeTruthy();
      expect(archivo(`mini/${i.id}`), `mini ${i.id}`).toBe(true);
    });
    TIENDA_PANDAS.forEach(i => expect(archivo(`mini/${i.id}`), `mini ${i.id}`).toBe(true));
    [...TIENDA_PANDAS, ...PANDA_ACCESSORIES].forEach(i => ["a", "b"].forEach(l => {
      const c = capasRopa({ [i.id]: true }, l);
      expect(c.length, i.id).toBe(1);
      expect(archivo(`ropa/${c[0]}`), c[0]).toBe(true);
    }));
  });
});
