import { describe, it, expect } from "vitest";
import { claveBuzon, mensajesNuevos, textoNuevos } from "./buzon";

const AHORA = new Date("2026-12-21T12:00:00Z").getTime();
const msgs = [
  { id: "c", time: "2026-12-21T10:00:00Z" },
  { id: "b", time: "2026-12-19T10:00:00Z" },
  { id: "a", time: "2026-10-01T10:00:00Z" },
];
const ids = (l) => l.map(m => m.id);

describe("buzoncito", () => {
  it("cuenta solo los que no se han visto", () => {
    expect(ids(mensajesNuevos(msgs, ["a", "b"], AHORA))).toEqual(["c"]);
    expect(mensajesNuevos(msgs, ["a", "b", "c"], AHORA)).toEqual([]);
  });
  it("avisa aunque el teléfono de la pareja tenga la hora atrasada", () => {
    expect(ids(mensajesNuevos([...msgs, { id: "d", time: "2020-01-01T00:00:00Z" }], ["a", "b", "c"], AHORA))).toEqual(["d"]);
  });
  it("la primera vez no marca como nuevos los mensajes viejos", () => {
    expect(ids(mensajesNuevos(msgs, null, AHORA))).toEqual(["c", "b"]);
  });
  it("con el buzón ya abierto y vacío, el primer mensaje cuenta", () => {
    expect(ids(mensajesNuevos([msgs[2]], [], AHORA))).toEqual(["a"]);
  });
  it("reconoce como visto un id numérico guardado como texto", () => {
    expect(mensajesNuevos([{ id: 1766444400000, time: "2026-12-21T10:00:00Z" }], ["1766444400000"], AHORA)).toEqual([]);
  });
  it("separa los registros por cuenta y usa singular y plural", () => {
    expect(claveBuzon({ uid: "x" })).not.toBe(claveBuzon({ uid: "y" }));
    expect(textoNuevos(1)).toBe("1 nuevo");
    expect(textoNuevos(2)).toBe("2 nuevos");
  });
});
