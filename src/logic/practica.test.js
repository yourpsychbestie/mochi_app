import { describe, it, expect } from "vitest";
import { borrarPractica, guardarPractica, leerPractica } from "./practica";
import { borrarInvitado } from "./invitado";

const almacen = () => {
  const m = new Map();
  return { get length() { return m.size; }, key: i => [...m.keys()][i], getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) };
};

describe("ejercicio que espera al volver al Camino", () => {
  it("espera hasta que contesten y solo guarda la lección más reciente", () => {
    const a = almacen();
    expect(leerPractica("ana@x.mx", a)).toBe(null);
    guardarPractica("ana@x.mx", "attachment_styles", a);
    guardarPractica("ana@x.mx", "stress_together", a);
    expect(leerPractica("ana@x.mx", a)).toBe("stress_together");
    expect(leerPractica("beto@x.mx", a)).toBe(null);
    borrarPractica("ana@x.mx", a);
    expect(leerPractica("ana@x.mx", a)).toBe(null);
  });
  it("lo de quien prueba sin cuenta se borra con lo demás", () => {
    const a = almacen();
    guardarPractica(null, "lesson8", a);
    borrarInvitado(a);
    expect(leerPractica("guest", a)).toBe(null);
  });
  it("si el teléfono no deja guardar, no truena", () => {
    const roto = { getItem() { throw new Error("x"); }, setItem() { throw new Error("x"); }, removeItem() { throw new Error("x"); } };
    expect(() => { guardarPractica("a", "b", roto); borrarPractica("a", roto); }).not.toThrow();
    expect(leerPractica("a", roto)).toBe(null);
  });
});
