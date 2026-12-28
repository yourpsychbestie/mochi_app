import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { CUARTOS, CASA_MAPA, DIBUJOS } from "../content/casa";
import { avanceCuarto, semillasEntreLosDos, mueblesPuestos, itemsDeCuarto } from "./casa";
import { objetosVisibles } from "./jardin";
import { GARDEN_ITEMS } from "../content/tienda";

const cuarto = id => CUARTOS.find(c => c.id === id);
const semillas = (owner, partner) => Object.fromEntries(Array.from({ length: Math.max(owner, partner) }, (_, i) => [`s${i}`, { owner: i < owner, partner: i < partner }]));

describe("casita", () => {
  it("cuenta las semillas de los dos", () => {
    expect(semillasEntreLosDos(semillas(3, 1))).toBe(4);
    expect(semillasEntreLosDos({ a: { respuestas: { owner: {} } }, b: null })).toBe(0);
    expect(semillasEntreLosDos(undefined)).toBe(0);
  });
  it("la sala siempre está abierta y los demás se abren con su avance", () => {
    expect(avanceCuarto(cuarto("sala")).abierto).toBe(true);
    expect(avanceCuarto(cuarto("cocina"), { lessonsDone: semillas(1, 0) })).toEqual({ abierto: false, lleva: 1, meta: 2 });
    expect(avanceCuarto(cuarto("cocina"), { lessonsDone: semillas(1, 1) }).abierto).toBe(true);
    expect(avanceCuarto(cuarto("recamara"), { lessonsDone: semillas(2, 2) })).toEqual({ abierto: false, lleva: 4, meta: 5 });
    expect(avanceCuarto(cuarto("recamara"), { lessonsDone: semillas(3, 2) }).abierto).toBe(true);
    // a quien ya la abrió con la racha de antes no se le cierra
    expect(avanceCuarto(cuarto("recamara"), { rachaMasLarga: 6 }).abierto).toBe(false);
    expect(avanceCuarto(cuarto("recamara"), { rachaMasLarga: 7 }).abierto).toBe(true);
    expect(avanceCuarto(cuarto("bano"), { lessonsDone: semillas(4, 4) }).abierto).toBe(true);
  });
  it("los muebles comparten el guardado del jardín sin mezclarse", () => {
    const garden = { cherry: true, casa_estufa: true, casa_refri: "owned" };
    expect(mueblesPuestos(garden).map(m => m.id)).toEqual(["estufa"]);
    expect(objetosVisibles(garden)).toEqual(["cherry"]);
    const ids = CUARTOS.flatMap(itemsDeCuarto).map(i => i.id);
    expect(new Set([...ids, ...GARDEN_ITEMS.map(i => i.id)]).size).toBe(ids.length + GARDEN_ITEMS.length);
  });
  it("cada mueble tiene precio, dibujo y cabe en su cuarto", () => {
    expect(CUARTOS.reduce((x, c) => { expect(c.x).toBe(x); return x + c.w; }, 0)).toBe(CASA_MAPA.w);
    CUARTOS.forEach(c => {
      expect(existsSync(`public${DIBUJOS}/${c.id}.webp`), c.id).toBe(true);
      c.muebles.forEach(m => {
        expect(m.cost, m.id).toBeGreaterThan(0);
        ["obj", "mini"].forEach(d => expect(existsSync(`public${DIBUJOS}/${d}/${m.id}.webp`), `${d} ${m.id}`).toBe(true));
        m.en.forEach(([x, y]) => {
          expect(x - m.w / 2, m.id).toBeGreaterThanOrEqual(c.x - 2);
          expect(x + m.w / 2, m.id).toBeLessThanOrEqual(c.x + c.w + 2);
          expect(y, m.id).toBeLessThanOrEqual(CASA_MAPA.h);
        });
      });
    });
  });
});
