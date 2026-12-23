import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { CARTAS_LOTERIA } from "../content/loteria";
import { crearLoteria, voltear, seguir, paresDe, preguntaDe, PARES_LOTERIA } from "./loteria";

const par = (e) => { const id = e.mesa.find(x => !(x in e.ganadas)); return [e.mesa.indexOf(id), e.mesa.lastIndexOf(id)]; };
const distintas = (e) => { const [a] = par(e); return [a, e.mesa.findIndex(x => x !== e.mesa[a] && !(x in e.ganadas))]; };
const jugar = (e, [a, b]) => voltear(voltear(e, a), b);

describe("lotería de nosotros", () => {
  it("reparte 8 pares", () => {
    const { mesa } = crearLoteria(CARTAS_LOTERIA);
    expect(mesa).toHaveLength(PARES_LOTERIA * 2);
    expect(new Set(mesa).size).toBe(PARES_LOTERIA);
    mesa.forEach(id => expect(mesa.filter(x => x === id)).toHaveLength(2));
  });
  it("un fallo cambia el turno y no suma", () => {
    let e = crearLoteria(CARTAS_LOTERIA);
    e = jugar(e, distintas(e));
    expect(e.fase).toBe("fallo");
    expect(voltear(e, par(e)[1])).toBe(e);
    e = seguir(e);
    expect([e.turno, e.fase, e.abiertas, paresDe(e, 0)]).toEqual([1, "jugando", [], 0]);
  });
  it("un par suma, pregunta por la otra persona y conserva el turno", () => {
    let e = crearLoteria(CARTAS_LOTERIA.map(c => ({ ...c, preguntas: ["¿Qué te gusta de {pareja}?"] })), { empieza: 1 });
    e = jugar(e, par(e));
    expect(preguntaDe(e, ["Ale", "Dani"])).toBe("¿Qué te gusta de Ale?");
    e = seguir(e);
    expect([e.turno, e.fase, paresDe(e, 1)]).toEqual([1, "jugando", 1]);
  });
  it("no deja voltear dos veces la misma carta ni una ya ganada", () => {
    let e = crearLoteria(CARTAS_LOTERIA);
    const [a, b] = par(e);
    e = voltear(e, a);
    expect(voltear(e, a)).toBe(e);
    e = seguir(voltear(e, b));
    expect(voltear(e, a)).toBe(e);
  });
  it("termina al juntar los 8 pares", () => {
    let e = crearLoteria(CARTAS_LOTERIA);
    for (let i = 0; i < PARES_LOTERIA; i++) { expect(e.fase).toBe("jugando"); e = seguir(jugar(e, par(e))); }
    expect(e.fase).toBe("fin");
    expect(paresDe(e, 0) + paresDe(e, 1)).toBe(PARES_LOTERIA);
  });
  it("cada carta tiene dibujo, preguntas cortas y texto sin barras de género", () => {
    expect(new Set(CARTAS_LOTERIA.map(c => c.id)).size).toBe(CARTAS_LOTERIA.length);
    CARTAS_LOTERIA.forEach(c => {
      expect(existsSync(`public${c.img}`), c.img).toBe(true);
      expect(c.preguntas.length).toBeGreaterThan(1);
      c.preguntas.forEach(p => { expect(p.length, p).toBeLessThan(62); expect(p).not.toMatch(/\/|@/); });
    });
  });
});
