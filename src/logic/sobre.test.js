import { describe, it, expect } from "vitest";
import { nuevaLlave, enlaceSobre, llaveDeEnlace, mensajeSobre, opcionesSobre, fraseElegida, nombreSobre, nombresAlUnirse, MAX_FRASE } from "./sobre";

describe("invitación con sobrecito", () => {
  it("la llave es larga, distinta cada vez y se lee igual del enlace", () => {
    const l = nuevaLlave();
    expect(l).toMatch(/^[A-Za-z2-9]{22}$/);
    expect(nuevaLlave()).not.toBe(l);
    expect(llaveDeEnlace(new URL(enlaceSobre(l)).search)).toBe(l);
    expect(mensajeSobre(l)).toContain(enlaceSobre(l));
    for (const mala of ["", "?sobre=", "?sobre=../codes", "?sobre=abc", "?otra=1"]) expect(llaveDeEnlace(mala)).toBeNull();
  });
  it("la frase de la jacaranda solo sale si ya la hizo", () => {
    expect(opcionesSobre(undefined).map(o => o.id)).toEqual(["s0", "s1"]);
    const con = opcionesSobre("Me encanta cuando te ríes");
    expect(con[0]).toMatchObject({ id: "jacaranda", texto: "Me encanta cuando te ríes" });
    expect(opcionesSobre("a".repeat(MAX_FRASE + 1)).map(o => o.id)).toEqual(["s0", "s1"]);
    expect(fraseElegida(con, "propia", "  hola   tú ")).toBe("hola tú");
    expect(fraseElegida(con, "propia", "   ")).toBe("");
  });
  it("no enseña nombres de relleno", () => {
    for (const n of ["?", "Persona A", "", undefined]) expect(nombreSobre(n)).toBe("");
    expect(nombreSobre(" Ana ")).toBe("Ana");
  });
  it("al unirse se completa el nombre, sin tocar el que escribieron a mano", () => {
    expect(nombresAlUnirse("Ana & ?", "Ana & Beto")).toBe("Ana & Beto");
    expect(nombresAlUnirse("Anita & Betito", "Ana & Beto")).toBeNull();
    expect(nombresAlUnirse("Ana & ?", "Ana & ?")).toBeNull();
  });
});
