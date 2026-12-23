import { describe, expect, it } from "vitest";
import { DIARIO_TYPES, EMOCIONES } from "../content/diario";
import { armarEntrada, cajasPorMes, conclusionDe, ejerciciosPara, emocionDe, espacios, misEntradas, nombreEjercicio, resumen } from "./diario";

const hoy = new Date(2026, 11, 23, 20, 0);
const en = (mes, dia) => new Date(2026, mes, dia, 12).toISOString();

describe("entradas propias", () => {
  it("solo muestra las mías y las viejas sin autor", () => {
    const r = misEntradas({ a: { id: "a", authorUid: "yo" }, b: { id: "b", authorUid: "otra", authorEmail: "o@x" }, c: { id: "c" } }, { uid: "yo", email: "y@x" });
    expect(r.map(e => e.id)).toEqual(["a", "c"]);
  });
  it("una cuenta sin correo no ve entradas ajenas sin correo", () => {
    expect(misEntradas({ b: { id: "b", authorUid: "otra", authorEmail: null } }, { uid: "yo", email: null })).toEqual([]);
  });
});

describe("cajas por mes", () => {
  it("la de este mes siempre está, y dentro va de la más vieja a la más nueva", () => {
    const cajas = cajasPorMes([{ id: "n", ts: en(10, 9) }, { id: "v", ts: en(10, 2) }], hoy);
    expect(cajas.map(c => c.titulo)).toEqual(["Diciembre", "Noviembre"]);
    expect(cajas[0].items).toEqual([]);
    expect(cajas[1].items.map(e => e.id)).toEqual(["v", "n"]);
  });
  it("no se rompe con fechas que faltan o no sirven", () => {
    const cajas = cajasPorMes([{ id: "a" }, { id: "b", ts: "nada" }], hoy);
    expect(cajas[1].titulo).toBe("Hace tiempo");
    expect(cajas[1].items).toHaveLength(2);
  });
  it("tiene 12 espacios y crece de 4 en 4", () => {
    expect([0, 12, 13, 17].map(espacios)).toEqual([12, 12, 16, 20]);
  });
});

describe("emociones", () => {
  it("las entradas viejas llevan un mochi neutro, sin emoción inventada", () => {
    expect(emocionDe({})).toMatchObject({ id: null, nombre: "", expresion: "neutral" });
  });
  it("otra emoción usa la palabra de la persona", () => {
    expect(emocionDe({ emocion: "otra", emocionTexto: "vergüenza" })).toMatchObject({ id: "otra", nombre: "vergüenza" });
  });
});

describe("ejercicios", () => {
  it("Mi día va primero y luego el sugerido", () => {
    const segundo = Object.fromEntries([...EMOCIONES.map(e => e.id), "otra"].map(id => [id, ejerciciosPara(id)[1].id]));
    expect(segundo).toEqual({ alegria: "interpersonal", calma: "valores", cansancio: "autocompasion", tristeza: "autocompasion", ansiedad: "abcd", enojo: "discusion", otra: "autocompasion" });
    expect(ejerciciosPara("enojo")[0].id).toBe("hoy");
  });
  it("el detective solo sale con la Semilla no.10, y no se repite ninguno", () => {
    expect(ejerciciosPara("calma").some(t => t.id === "detective")).toBe(false);
    const todos = ejerciciosPara("calma", ["semilla10"]);
    expect(new Set(todos.map(t => t.id)).size).toBe(DIARIO_TYPES.length);
  });
  it("el nombre va sin emoji", () => {
    expect(DIARIO_TYPES.map(nombreEjercicio)).toEqual(["ABCD", "Discusión", "Mi día", "Mi relación", "Autocompasión", "Mis valores", "La técnica del detective"]);
  });
});

describe("armar la entrada", () => {
  it("guarda solo el mochi", () => {
    expect(armarEntrada({ emocion: "calma" }, hoy)).toEqual({ id: hoy.toISOString(), ts: hoy.toISOString(), type: "mochi", prompts: {}, emocion: "calma", keepOnlyConclusion: false });
  });
  it("otra emoción necesita palabra", () => {
    expect(armarEntrada({ emocion: "otra", emocionTexto: "  " }, hoy)).toBeNull();
    expect(armarEntrada({ emocion: "otra", emocionTexto: " culpa " }, hoy).emocionTexto).toBe("culpa");
  });
  it("sin texto queda como solo mochi y quita respuestas vacías", () => {
    expect(armarEntrada({ emocion: "calma", tipo: "hoy", prompts: { q1: " " } }, hoy).type).toBe("mochi");
    expect(armarEntrada({ emocion: "calma", tipo: "hoy", prompts: { q1: "bien", q2: "" } }, hoy).prompts).toEqual({ q1: "bien" });
  });
  it("solo la conclusión se respeta únicamente si hay conclusión", () => {
    expect(conclusionDe("abcd", { a: "x" })).toBe("");
    expect(conclusionDe("discusion", { q3: "calma" })).toBe("calma");
    expect(armarEntrada({ emocion: "enojo", tipo: "abcd", prompts: { a: "x" }, soloConclusion: true }, hoy).keepOnlyConclusion).toBe(false);
    expect(armarEntrada({ emocion: "enojo", tipo: "abcd", prompts: { a: "x", d: "y" }, soloConclusion: true }, hoy).keepOnlyConclusion).toBe(true);
  });
  it("el resumen es la primera respuesta escrita", () => {
    expect(resumen({ type: "hoy", prompts: { q2: "dos", q1: "" } })).toBe("dos");
    expect(resumen({ type: "borrado", prompts: { z: "algo" } })).toBe("algo");
    expect(resumen({ type: "mochi" })).toBe("");
  });
});
