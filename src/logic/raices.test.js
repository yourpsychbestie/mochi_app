import { describe, it, expect } from "vitest";
import { toggleRaiz, diasCuidando, rutinaRaices, mensajeRaices, RAICES_PREMIOS_DIA,
  crearHabitoSemilla, agregarHabitoSemilla, diasRestantes, habitoVencido, decidirHabitoSemilla, catalogoRaices } from "./raices";
import { RAICES_HABITOS } from "../content/raices";

const F = "2026-11-23";

describe("toggleRaiz", () => {
  it("marcar la primera vez da premio; desmarcar y volver a marcar no", () => {
    const a = toggleRaiz({}, "y_ducha", F);
    expect(a.marcado).toBe(true);
    expect(a.premio).toBe(true);
    const b = toggleRaiz(a.data, "y_ducha", F);
    expect(b.marcado).toBe(false);
    expect(b.data.dias[F]).toEqual([]);
    const c = toggleRaiz(b.data, "y_ducha", F);
    expect(c.marcado).toBe(true);
    expect(c.premio).toBe(false);
  });

  it("respeta el tope diario de premios", () => {
    expect(toggleRaiz({}, "y_ducha", F, RAICES_PREMIOS_DIA).premio).toBe(false);
  });
});

describe("diasCuidando", () => {
  it("cuenta los días del mes con algo marcado, sin reiniciar por días vacíos", () => {
    const dias = { "2026-11-01": ["a"], "2026-11-02": [], "2026-11-20": ["b"], "2026-10-31": ["c"] };
    expect(diasCuidando({ dias }, F)).toBe(2);
  });
});

describe("rutinaRaices", () => {
  it("incluye hábitos propios y omite ids que ya no existen", () => {
    const data = { seleccion: ["y_ducha", "c1", "borrado"], custom: [{ id: "c1", texto: "Regar", icon: "maceta" }] };
    expect(rutinaRaices("yo", data).map(h => h.id)).toEqual(["y_ducha", "c1"]);
  });
});

describe("catálogo", () => {
  it("los ids son únicos y los textos caben en la tarjeta", () => {
    const todos = [...RAICES_HABITOS.yo, ...RAICES_HABITOS.nosotros];
    expect(new Set(todos.map(h => h.id)).size).toBe(todos.length);
    todos.forEach(h => expect(h.texto.length).toBeLessThanOrEqual(34));
  });
});

describe("mensajeRaices", () => {
  it("cambia según el progreso", () => {
    expect(mensajeRaices(0, 4)).toMatch(/una sola cosa/);
    expect(mensajeRaices(2, 4)).toMatch(/Vas muy bien/);
    expect(mensajeRaices(4, 4)).toMatch(/feliz/);
  });
});

describe("hábitos de semilla", () => {
  const def = { semillaId: "semilla4", etiqueta: "Semilla no.4", habito: { texto: "Repartirnos una tarea", icon: "manos-juntas", color: "#f8cfe0" } };

  it("caduca a los 14 días y se agrega aunque la rutina esté llena", () => {
    const h = crearHabitoSemilla(def, "2026-12-25");
    expect(h.hasta).toBe("2027-01-08");
    expect(h.para).toBe("juntos");
    const llena = { seleccion: ["a", "b", "c", "d", "e", "f", "g", "h"] };
    const d = agregarHabitoSemilla(llena, h);
    expect(d.seleccion).toContain("s_semilla4");
    expect(rutinaRaices("nosotros", d).map(x => x.id)).toContain("s_semilla4");
  });

  it("no se duplica si se repite la semilla; renueva la fecha", () => {
    const a = agregarHabitoSemilla({}, crearHabitoSemilla(def, "2026-12-01"));
    const b = agregarHabitoSemilla(a, crearHabitoSemilla(def, "2026-12-10"));
    expect(b.custom).toHaveLength(1);
    expect(b.seleccion).toEqual(["s_semilla4"]);
    expect(b.custom[0].hasta).toBe("2026-12-24");
  });

  it("cuenta días restantes y vence el día de `hasta`", () => {
    const h = crearHabitoSemilla(def, "2026-12-12");
    expect(diasRestantes(h, "2026-12-12")).toBe(14);
    expect(diasRestantes(h, "2026-12-25")).toBe(1);
    expect(habitoVencido(h, "2026-12-25")).toBe(false);
    expect(habitoVencido(h, "2026-12-26")).toBe(true);
    expect(habitoVencido({ id: "c_1" }, "2030-01-01")).toBe(false);
  });

  it("seguir lo vuelve hábito normal; soltar y acuerdo lo quitan", () => {
    const d = agregarHabitoSemilla({ seleccion: ["n_abrazo"] }, crearHabitoSemilla(def, "2026-12-12"));
    const seguir = decidirHabitoSemilla(d, "s_semilla4", "seguir");
    expect(seguir.custom[0].hasta).toBeUndefined();
    expect(seguir.custom[0].semilla).toBeUndefined();
    expect(seguir.seleccion).toContain("s_semilla4");
    expect(catalogoRaices("nosotros", seguir).find(x => x.id === "s_semilla4").propio).toBe(true);
    for (const dec of ["soltar", "acuerdo"]) {
      const x = decidirHabitoSemilla(d, "s_semilla4", dec);
      expect(x.custom).toEqual([]);
      expect(x.seleccion).toEqual(["n_abrazo"]);
    }
  });
});
