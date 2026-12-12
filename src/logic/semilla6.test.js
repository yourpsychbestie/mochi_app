import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, TODAS_SEMILLAS, semillaDeLeccion, leccionCaminoId } from "../lessons/LenguajesSerie";
import { SEMILLA_APEGO as S } from "../lessons/semilla6.config";
import { opcionesElegidas, respuestasCompartibles } from "./leccionFlow";

describe("Semilla no.6 conectada al Camino", () => {
  it("ocupa la parada vieja 'Estilos de Apego'", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(leccionCaminoId(S)).toBe("attachment_styles");
    expect(semillaDeLeccion("attachment_styles")).toBe(S);
  });

  it("su reto de rutina se encuentra por tipo (check-in en la rutina)", () => {
    expect(TODAS_SEMILLAS.find(s => s.reto?.rutina && s.reto.tipo === "apego")).toBe(S);
  });

  it("todas las pantallas apuntan a pantallas que existen", () => {
    expect(S.pantallas[S.inicio]).toBeTruthy();
    for (const p of Object.values(S.pantallas)) if (p.siguiente) expect(S.pantallas[p.siguiente]).toBeTruthy();
  });

  it("el mochi solo comparte baile y meAyuda, nunca el test ni conQuienSeguro", () => {
    const r = { baile: "depende", meAyuda: ["abrace"], resultado: "seguro", respuestasTest: { a1: 3 }, conQuienSeguro: "mi hermana" };
    expect(respuestasCompartibles(S, r)).toEqual({ baile: "depende", meAyuda: ["abrace"] });
  });

  it("el baile (opción grande, un solo id) se lee en el mochi", () => {
    expect(opcionesElegidas(S.pantallas.baile, { baile: "los_dos_buscamos" }).map(o => o.label)).toEqual(["Los dos buscamos"]);
    expect(opcionesElegidas(S.pantallas.me_ayuda, { meAyuda: ["abrace", "escuche"] })).toHaveLength(2);
  });
});
