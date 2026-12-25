import { describe, it, expect } from "vitest";
import { pedirEnlaceClave } from "./clave";
import { CLAVE } from "../content/clave";
const falla = code => async () => { throw { code }; };

describe("olvidé mi contraseña", () => {
  it("limpia el correo antes de mandarlo", async () => {
    let a; const r = await pedirEnlaceClave("  Ana@Correo.com ", async c => { a = c; });
    expect([a, r.ok]).toEqual(["ana@correo.com", true]);
  });
  it("no revela si un correo tiene cuenta", async () => {
    expect(await pedirEnlaceClave("a@b.com", falla("auth/user-not-found"))).toEqual(await pedirEnlaceClave("a@b.com", async () => {}));
  });
  it("sin correo no manda nada y los errores se explican", async () => {
    expect(await pedirEnlaceClave(" ", () => { throw new Error("no debía mandar"); })).toEqual({ ok: false, texto: CLAVE.faltaCorreo });
    expect((await pedirEnlaceClave("ana", () => { throw new Error("no debía mandar"); })).texto).toBe(CLAVE.correoMal);
    expect((await pedirEnlaceClave("a@b.com", falla("auth/invalid-email"))).texto).toBe(CLAVE.correoMal);
    expect((await pedirEnlaceClave("a@b.com", falla("auth/network-request-failed"))).texto).toBe(CLAVE.sinRed);
    expect((await pedirEnlaceClave("a@b.com", falla("raro"))).texto).toBe(CLAVE.falla);
  });
});
