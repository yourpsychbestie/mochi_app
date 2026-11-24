import { describe, it, expect } from "vitest";
import { toggleRaiz, diasCuidando, rutinaRaices, mensajeRaices, RAICES_PREMIOS_DIA } from "./raices";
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
