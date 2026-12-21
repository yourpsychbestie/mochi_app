import { describe, it, expect } from "vitest";
import { agruparPorMes, semanasSeguidas, momentoParaRevivir, momentosDelMes, contarCorazones, leDiCorazon, adornoDe } from "./momentos";

const m = (iso, extra = {}) => ({ time: new Date(iso).toISOString(), title: iso, ...extra });

describe("momentos", () => {
  it("agrupa por mes, del más nuevo al más viejo", () => {
    const g = agruparPorMes([m("2026-11-03T12:00"), m("2026-12-12T12:00"), m("2026-12-02T12:00")]);
    expect(g.map(x => x.titulo)).toEqual(["Diciembre 2026", "Noviembre 2026"]);
    expect(g[0].items.map(x => x.title)).toEqual(["2026-12-12T12:00", "2026-12-02T12:00"]);
  });

  it("entiende createdAt de Firestore", () => {
    const g = agruparPorMes([{ createdAt: { seconds: new Date("2026-05-10T12:00").getTime() / 1000 } }]);
    expect(g[0].titulo).toBe("Mayo 2026");
  });

  it("cuenta los del mes", () => {
    expect(momentosDelMes([m("2026-12-01T12:00"), m("2026-11-30T12:00")], new Date("2026-12-16T12:00"))).toBe(1);
  });

  it("cuenta semanas seguidas sin castigar la semana en curso", () => {
    const hoy = new Date("2026-12-16T12:00"); // miércoles
    const lista = [m("2026-12-09T12:00"), m("2026-12-02T12:00"), m("2026-11-18T12:00")];
    expect(semanasSeguidas(lista, hoy)).toBe(2);
    expect(semanasSeguidas([...lista, m("2026-12-14T12:00")], hoy)).toBe(3);
    expect(semanasSeguidas([m("2026-11-01T12:00")], hoy)).toBe(0);
  });

  it("revive un aniversario o, si no hay, uno viejo", () => {
    const hoy = new Date("2026-12-16T12:00");
    const r = momentoParaRevivir([m("2025-12-16T20:00", { title: "tacos" }), m("2026-10-01T12:00")], hoy);
    expect(r.momento.title).toBe("tacos");
    expect(r.etiqueta).toBe("UN DÍA COMO HOY, HACE 1 AÑO");
    expect(momentoParaRevivir([m("2026-10-01T12:00", { title: "viejo" })], hoy).momento.title).toBe("viejo");
    expect(momentoParaRevivir([m("2026-12-10T12:00")], hoy)).toBeNull();
  });

  it("cuenta corazones", () => {
    const x = { hearts: { a: true, b: false, c: true } };
    expect(contarCorazones(x)).toBe(2);
    expect(leDiCorazon(x, "a")).toBe(true);
    expect(leDiCorazon(x, "b")).toBe(false);
  });

  it("sin foto muestra brillito o corazón, siempre el mismo", () => {
    expect(adornoDe({ adorno: "corazon" }).emoji).toBe("💗");
    expect(adornoDe({ adorno: "brillito" }).emoji).toBe("✨");
    expect(adornoDe({ id: "a", sticker: "comida" }).emoji).toBe("💗");
    expect(adornoDe({ id: "b" }).emoji).toBe("✨");
    expect(adornoDe({}).emoji).toBe("✨");
  });
});
