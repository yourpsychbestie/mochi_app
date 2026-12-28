import { describe, it, expect } from "vitest";
import { CUALIDADES, textoGracias, florDe, campoPorMes, esMia, paginas, POR_PAGINA, floresJardin, porBrotar } from "./gratitud";

const g = (iso, extra = {}) => ({ id: iso, time: new Date(iso).toISOString(), ...extra });
const hoy = new Date("2026-12-21T12:00");

describe("gratitud", () => {
  it("arma la frase sin repetir 'gracias por'", () => {
    expect(textoGracias("  escucharme  ")).toBe("Gracias por escucharme");
    expect(textoGracias("Gracias por escucharme")).toBe("Gracias por escucharme");
    expect(textoGracias("gracias  por… escucharme")).toBe("Gracias por escucharme");
    expect(textoGracias("  ")).toBe("");
    expect(textoGracias("gracias por")).toBe("");
  });

  it("la cualidad da la flor; las de antes son rosas y sin cualidad", () => {
    expect(florDe({ cualidad: "paciencia" })).toEqual({ color: "amarilla", cualidad: "paciencia" });
    expect(florDe({ text: "vieja" })).toEqual({ color: "rosa", cualidad: null });
    expect(florDe({ cualidad: "inventada" })).toEqual({ color: "rosa", cualidad: null });
  });

  it("solo se eligen tres cualidades; las de antes conservan su flor", () => {
    expect(CUALIDADES.map(c => c.label)).toEqual(["Paciencia", "Esfuerzo", "Consideración"]);
    expect(florDe({ cualidad: "humor" })).toEqual({ color: "coral", cualidad: "humor" });
    expect(florDe({ cualidad: "apoyo" })).toEqual({ color: "lila", cualidad: "apoyo" });
  });

  it("siempre empieza con el campo de este mes, aunque esté vacío", () => {
    const c = campoPorMes([g("2026-11-03T12:00")], hoy);
    expect(c.map(x => [x.titulo, x.items.length])).toEqual([["Diciembre", 0], ["Noviembre", 1]]);
    expect(campoPorMes([], hoy)).toHaveLength(1);
    expect(campoPorMes([g("2026-12-02T12:00")], hoy)).toHaveLength(1);
  });

  it("dice el año solo si es otro", () => {
    expect(campoPorMes([g("2025-12-03T12:00")], hoy)[1].titulo).toBe("Diciembre 2025");
  });

  it("separa las mías de las de mi pareja", () => {
    const user = { uid: "a" };
    expect(esMia({ authorUid: "a" }, user, "Ana")).toBe(true);
    expect(esMia({ authorUid: "b", authorName: "Ana" }, user, "Ana")).toBe(false);
    expect(esMia({ authorName: "Ana" }, {}, "Ana")).toBe(true);
    expect(esMia({}, user, "Ana")).toBe(false);
  });

  it("reparte en páginas", () => {
    const l = Array.from({ length: POR_PAGINA + 1 }, (_, i) => i);
    expect(paginas(l).map(p => p.length)).toEqual([POR_PAGINA, 1]);
    expect(paginas([])).toEqual([[]]);
  });

  it("jardín: cada gracias tiene su flor y una nueva no mueve a las demás", () => {
    const dos = [g("2026-12-02T12:00", { cualidad: "humor" }), g("2026-12-01T12:00")];
    const antes = floresJardin(dos, 40);
    expect(antes.map(f => [f.lugar, f.color])).toEqual([[0, "rosa"], [1, "coral"]]);
    expect(floresJardin([g("2026-12-03T12:00"), ...dos], 40).slice(0, 2)).toEqual(antes);
    expect(floresJardin([], 40)).toEqual([]);
    expect(floresJardin(undefined, 40)).toEqual([]);
  });

  it("jardín lleno: la nueva toma el lugar de la más vieja", () => {
    const l = ["01", "02", "03", "04"].map(d => g(`2026-12-${d}T12:00`));
    const f = floresJardin(l, 3);
    expect(f.map(x => [x.id.slice(8, 10), x.lugar])).toEqual([["02", 1], ["03", 2], ["04", 0]]);
  });

  it("brotan solo las que no se han visto, y una sola vez aunque cambie su hora", () => {
    const f = [{ id: "a", t: 10 }, { id: "b", t: 20 }, { id: "c", t: 30 }];
    expect(porBrotar(f, { t: 10, id: "a" }).map(x => x.id)).toEqual(["b", "c"]);
    expect(porBrotar(f, { t: 25, id: "c" })).toEqual([]);
  });
});
