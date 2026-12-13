import { describe, it, expect } from "vitest";
import { venceReto, checkinDesde } from "./fechas";

// Fechas locales: diciembre 2026 → lunes 7, sábado 12, domingo 13
const local = (d, h = 10, m = 0) => new Date(2026, 11, d, h, m).getTime();
const partes = iso => { const x = new Date(iso); return [x.getDate(), x.getHours(), x.getMinutes()]; };

describe("venceReto (Semilla no.6 en adelante)", () => {
  it("hoy → final del mismo día", () => {
    expect(partes(venceReto("hoy", local(7, 10)))).toEqual([7, 23, 59]);
    expect(partes(venceReto("hoy", local(7, 20, 59)))).toEqual([7, 23, 59]);
  });
  it("hoy, elegido desde las 9 pm → final del día siguiente", () => {
    expect(partes(venceReto("hoy", local(7, 21)))).toEqual([8, 23, 59]);
    expect(partes(venceReto("hoy", local(7, 23, 30)))).toEqual([8, 23, 59]);
  });
  it("este_fin → final del próximo domingo", () => {
    expect(partes(venceReto("este_fin", local(7)))).toEqual([13, 23, 59]); // lunes
    expect(partes(venceReto("este_fin", local(11)))).toEqual([13, 23, 59]); // viernes
  });
  it("este_fin en sábado o domingo → el domingo siguiente", () => {
    expect(partes(venceReto("este_fin", local(12)))).toEqual([20, 23, 59]); // sábado
    expect(partes(venceReto("este_fin", local(13)))).toEqual([20, 23, 59]); // domingo
  });
  it("esta_semana → 7 días después de creadoEn", () => {
    const ahora = local(7, 15, 20);
    expect(new Date(venceReto("esta_semana", ahora)).getTime() - ahora).toBe(7 * 24 * 3600 * 1000);
  });
  it("cuando desconocido → error", () => {
    expect(() => venceReto("mañana", local(7))).toThrow();
  });
  it("el check-in empieza al día siguiente de venceEn", () => {
    expect(partes(checkinDesde(venceReto("hoy", local(7))))).toEqual([8, 0, 0]);
    expect(partes(checkinDesde(venceReto("este_fin", local(11))))).toEqual([14, 0, 0]);
  });
});
