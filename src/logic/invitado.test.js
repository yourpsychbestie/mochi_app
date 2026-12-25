import { describe, it, expect } from "vitest";
import { leerInvitado, guardarInvitado, guardarFotoInvitado, leerFotoInvitado, borrarInvitado, CLAVE_INVITADO } from "./invitado";

const almacen = (inicial = {}) => {
  const m = new Map(Object.entries(inicial));
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), key: i => [...m.keys()][i] ?? null, get length() { return m.size; } };
};

describe("probar sin cuenta", () => {
  it("lo guardado se recupera igual", () => {
    const a = almacen(), p = { names: "Ana & Dani", bamboo: 25, garden: { cherry: true } };
    expect(guardarInvitado(p, a)).toBe(true);
    expect(leerInvitado(a)).toEqual(p);
  });
  it("sin nada guardado o con datos dañados empieza de cero", () => {
    expect(leerInvitado(almacen())).toBeNull();
    expect(leerInvitado(almacen({ [CLAVE_INVITADO]: "{roto" }))).toBeNull();
    expect(leerInvitado(almacen({ [CLAVE_INVITADO]: "[]" }))).toBeNull();
  });
  it("sin espacio avisa que no guardó y no truena", () => {
    const lleno = { setItem: () => { throw new Error("QuotaExceededError"); } };
    expect(guardarInvitado({}, lleno)).toBe(false);
    expect(guardarFotoInvitado(1, "x", lleno)).toBe(false);
  });
  it("borrar quita todo lo del invitado y nada de otras cuentas", () => {
    const a = almacen({ mochi_raices_yo_guest: "1", mochi_hoy_guest: "1", "mochi_prog_ana@guest.com": "1", "mochi_yo_ana@correo.com": "1", mochi_garden_sky: "auto" });
    guardarInvitado({ bamboo: 1 }, a); guardarFotoInvitado(7, "foto", a);
    expect(leerFotoInvitado(7, a)).toBe("foto");
    borrarInvitado(a);
    expect(Array.from({ length: a.length }, (_, i) => a.key(i))).toEqual(["mochi_prog_ana@guest.com", "mochi_yo_ana@correo.com", "mochi_garden_sky"]);
  });
});
