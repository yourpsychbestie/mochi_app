import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { REGALOS } from "../content/regalos";
import { PAGINAS } from "../content/album";
import { GARDEN_ITEMS } from "../content/tienda";
import { CUARTOS } from "../content/casa";
import { DAILY_LESSONS } from "../content/lecciones";
import { TODAS_SEMILLAS, leccionCaminoId } from "../lessons/LenguajesSerie";
import { itemsDeCuarto } from "./casa";
import { calcularEntrega, regalosPendientes, seVende, cuartoDeRegalo, aplicarEntrega } from "./regalos";

const catalogo = [...GARDEN_ITEMS, ...CUARTOS.flatMap(itemsDeCuarto)];

describe("contenido de los regalos", () => {
  it("cada semilla y cada lección del Camino tiene su regalo", () => {
    const esperadas = [...TODAS_SEMILLAS.map(leccionCaminoId), ...DAILY_LESSONS.map(l => l.id)];
    expect(Object.keys(REGALOS).sort()).toEqual([...new Set(esperadas)].sort());
  });
  it("son objetos distintos que existen en el catálogo, con dibujo, frase y valor", () => {
    const items = Object.values(REGALOS).map(r => r.item);
    expect(new Set(items).size).toBe(items.length);
    for (const r of Object.values(REGALOS)) {
      const c = catalogo.find(i => i.id === r.item);
      expect(c, r.item).toBeTruthy();
      expect(r.cost, r.item).toBe(c.cost);
      expect(r.nombre, r.item).toBe(c.name);
      expect(existsSync(`public${r.img}`), r.img).toBe(true);
      expect(r.frase, r.item).toMatch(/\.$/);
    }
  });
  it("no repite los premios de página del álbum", () => {
    const premios = PAGINAS.map(p => p.premio.item);
    expect(Object.values(REGALOS).filter(r => premios.includes(r.item))).toEqual([]);
  });
  it("la estampa de cada lección enseña su regalo", () => {
    for (const e of PAGINAS.flatMap(p => p.estampas).filter(x => x.gana.leccion)) expect(e.img, e.id).toBe(REGALOS[e.gana.leccion].img);
  });
});

describe("entregar regalos", () => {
  it("llega cuando la primera persona termina, y solo una vez", () => {
    const r = calcularEntrega({ garden: {} }, ["couples_communication"]);
    expect(r).toEqual({ regalos: [{ leccion: "couples_communication", bambu: 0 }], bambu: 0, garden: { casa_carrito: true }, entregados: { couples_communication: true } });
    expect(calcularEntrega({ garden: {}, album: { regalos: r.entregados } }, ["couples_communication"])).toBeNull();
  });
  it("si ya lo tenían, puesto o guardado, se queda igual y reciben su valor en bambú", () => {
    for (const v of [true, "owned"]) {
      const r = calcularEntrega({ garden: { casa_carrito: v } }, ["couples_communication"]);
      expect(r.bambu).toBe(60);
      expect(r.garden).toEqual({});
    }
  });
  it("junta varios regalos atrasados en una sola entrega", () => {
    const r = calcularEntrega({ garden: { cherry: true } }, ["love_languages", "lesson8"]);
    expect(r.bambu).toBe(80);
    expect(r.garden).toEqual({ sun: true });
    expect(r.regalos).toEqual([{ leccion: "love_languages", bambu: 80 }, { leccion: "lesson8", bambu: 0 }]);
  });
  it("espera si falta deshacer el Jardín Mochi, y no truena con lecciones desconocidas", () => {
    expect(calcularEntrega({ garden: {}, jm: { v: 1 } }, ["lesson8"])).toBeNull();
    expect(calcularEntrega({ garden: {}, jm: { v: 1, revertido: true } }, ["lesson8"])).not.toBeNull();
    expect(calcularEntrega(undefined, ["no_existe"])).toBeNull();
  });
  it("aplicar la entrega conserva el jardín y las estampas", () => {
    const r = calcularEntrega({ garden: {} }, ["lesson8"]);
    expect(aplicarEntrega({ garden: { pond: true }, album: { pegadas: { gracias: 1 }, regalos: { a: true } } }, r))
      .toEqual({ garden: { pond: true, sun: true }, album: { pegadas: { gracias: 1 }, regalos: { a: true, lesson8: true } } });
  });
});

describe("regalos pendientes", () => {
  const hechas = { love_languages: { owner: true }, lesson8: { partner: true }, bids_connection: { respuestas: {} } };
  it("son los de lecciones que alguien terminó y no se han entregado", () => {
    expect(regalosPendientes({}, hechas)).toEqual(["love_languages", "lesson8"]);
    expect(regalosPendientes({ regalos: { love_languages: true } }, hechas)).toEqual(["lesson8"]);
  });
  it("nada mientras no llega lo guardado", () => {
    expect(regalosPendientes(null, hechas)).toEqual([]);
    expect(regalosPendientes({}, undefined)).toEqual([]);
  });
});

describe("tienda", () => {
  it("un regalo no se vende, pero quien ya lo tiene puede ponerlo y quitarlo", () => {
    expect(seVende({ id: "casa_carrito" }, {})).toBe(false);
    expect(seVende({ id: "casa_carrito" }, { casa_carrito: true })).toBe(true);
    expect(seVende({ id: "casa_carrito" }, { casa_carrito: "owned" })).toBe(true);
    expect(seVende({ id: "pond" }, {})).toBe(true);
  });
  it("la Semilla no.8 regala el cochinito y la monstera se vende", () => {
    expect(REGALOS.positive_sentiment.item).toBe("casa_cochinito");
    expect(cuartoDeRegalo("positive_sentiment").id).toBe("sala");
    expect(seVende({ id: "casa_planta" }, {})).toBe(true);
  });
  it("quedan cosas para comprar en cada cuarto", () => {
    for (const c of CUARTOS) expect(itemsDeCuarto(c).filter(i => seVende(i, {})).length, c.id).toBeGreaterThan(3);
  });
  it("sabe en qué cuarto va cada mueble", () => {
    expect(cuartoDeRegalo("couples_communication").id).toBe("cocina");
    expect(cuartoDeRegalo("lesson8")).toBeNull();
  });
});
