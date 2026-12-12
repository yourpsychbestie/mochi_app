import { describe, it, expect } from "vitest";
import { armarDonacion, puedeDonar, limpiarDemo, CONSENTIMIENTO_VERSION, NO_DECIR, TESTS_INVESTIGACION } from "./investigacion";
import { MINI_IPIP, ESPERAN_PERMISO } from "../content/tests";

// Consentimiento único al instalar (aviso + casilla de investigación)
const conTodo = { version: CONSENTIMIENTO_VERSION, aviso: true, investigacion: true, demo: { edad: "25–29", genero: "Mujer" } };
const bigfive = Object.fromEntries(MINI_IPIP.map((_, i) => [i, "3"]));

describe("consentimiento", () => {
  it("sin consentimiento, o de otra versión, no se dona", () => {
    expect(puedeDonar(null)).toBe(false);
    expect(puedeDonar({ ...conTodo, investigacion: false })).toBe(false); // aceptó el aviso pero no la investigación
    expect(puedeDonar({ ...conTodo, aviso: false })).toBe(false);
    expect(puedeDonar({ ...conTodo, version: 0 })).toBe(false);
    expect(puedeDonar(conTodo)).toBe(true);
  });
  it("armarDonacion devuelve null sin permiso o con test incompleto", () => {
    expect(armarDonacion({ testId: "attachment", respuestas: {}, consentimiento: conTodo, fecha: "2026-12-03" })).toBeNull();
    expect(armarDonacion({ testId: "bigfive", respuestas: { 0: "3" }, consentimiento: conTodo, fecha: "2026-12-03" })).toBeNull();
  });
});

describe("anonimato", () => {
  const doc = armarDonacion({
    testId: "bigfive",
    respuestas: bigfive,
    consentimiento: { ...conTodo, uid: "abc", email: "x@y.z", demo: { ...conTodo.demo, nombre: "Ana" } },
    fecha: "2026-12-03",
  });
  it("solo lleva campos permitidos", () => {
    expect(Object.keys(doc).sort()).toEqual(["consentimiento", "demo", "mes", "puntaje", "respuestas", "test"]);
    expect(Object.keys(doc.demo).sort()).toEqual(["convivencia", "edad", "genero", "tiempo"]);
    expect(JSON.stringify(doc)).not.toMatch(/abc|x@y\.z|Ana/);
  });
  it("fecha solo por mes y respuestas como números", () => {
    expect(doc.mes).toBe("2026-12");
    expect(doc.respuestas).toHaveLength(20);
    expect(doc.respuestas.every((n) => n === 3)).toBe(true);
    expect(doc.puntaje.E).toBe(50);
  });
  it("valores de datos generales fuera de la lista se vuelven 'prefiero no decir'", () => {
    expect(limpiarDemo({ edad: "27", genero: "Mujer" })).toEqual({ edad: NO_DECIR, tiempo: NO_DECIR, genero: "Mujer", convivencia: NO_DECIR });
  });
});

describe("tests que esperan permiso", () => {
  it("no aparecen en el consentimiento ni se donan", () => {
    ESPERAN_PERMISO.forEach((id) => expect(TESTS_INVESTIGACION.map((t) => t.id)).not.toContain(id));
    const d = armarDonacion({ testId: "csi", respuestas: { 0: "4", 1: "4", 2: "3", 3: "4" }, consentimiento: conTodo, fecha: "2026-12-03" });
    expect(d).toBeNull();
    expect(TESTS_INVESTIGACION.map((t) => t.id)).toEqual(["bigfive", "strengths", "autocompasion"]);
  });
});
