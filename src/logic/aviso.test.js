import { describe, it, expect, beforeEach } from "vitest";
import { AVISO_VERSION, aceptoVigente, faltaAcepto, nuevoAcepto, recordarAcepto } from "./aviso";

beforeEach(() => {
  const m = new Map();
  globalThis.localStorage = { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
});

describe("aviso de privacidad y edad", () => {
  it("se pide a toda cuenta que no lo ha aceptado", () => {
    expect(faltaAcepto({ uid: "a" })).toBe(true);
    expect(faltaAcepto({ uid: "a", acepto: nuevoAcepto() })).toBe(false);
  });
  it("no se pide sin cuenta", () => {
    expect(faltaAcepto(null)).toBe(false);
    expect(faltaAcepto({ isGuest: true })).toBe(false);
  });
  it("se vuelve a pedir si cambió la versión o falta una de las dos casillas", () => {
    expect(aceptoVigente({ ...nuevoAcepto(), version: AVISO_VERSION - 1 })).toBe(false);
    expect(aceptoVigente({ ...nuevoAcepto(), mayorDeEdad: false })).toBe(false);
    expect(aceptoVigente({ ...nuevoAcepto(), datosSensibles: undefined })).toBe(false);
  });
  it("sin internet vale lo que aceptó esa misma cuenta en el teléfono", () => {
    recordarAcepto("a", nuevoAcepto());
    expect(faltaAcepto({ uid: "a" })).toBe(false);
    expect(faltaAcepto({ uid: "b" })).toBe(true);
  });
});
