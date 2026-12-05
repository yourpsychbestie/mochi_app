import { describe, it, expect } from "vitest";
import {
  calcularBigFive, calcularApego, calcularFortalezas, calcularAutocompasion,
  calcularCSI, agregarCheckinCSI, tocaCheckinCSI, completo,
} from "./tests";
import { MINI_IPIP, ECR_RS, IPIP_VIA, SCS_SF, CSI_4, CSI_MAX } from "../content/tests";

const todas = (items, v) => Object.fromEntries(items.map((_, i) => [i, String(v)]));
// Responde "como el rasgo": 5 en las directas y 1 en las invertidas
const alMaximo = (items) => Object.fromEntries(items.map((q, i) => [i, q.key === "reverse" ? "1" : "5"]));

describe("contenido", () => {
  it("tiene el número oficial de preguntas", () => {
    expect(MINI_IPIP).toHaveLength(20);
    expect(ECR_RS).toHaveLength(9);
    expect(SCS_SF).toHaveLength(12);
    expect(CSI_4).toHaveLength(4);
    expect(IPIP_VIA).toHaveLength(24);
  });
  it("Mini-IPIP: 4 preguntas por rasgo", () => {
    ["E", "A", "C", "N", "O"].forEach((d) => expect(MINI_IPIP.filter((q) => q.domain === d)).toHaveLength(4));
  });
  it("ECR-RS: evitación 1–6 (1–4 invertidas), ansiedad 7–9", () => {
    expect(ECR_RS.map((q) => q.dim)).toEqual([...Array(6).fill("avoidance"), ...Array(3).fill("anxiety")]);
    expect(ECR_RS.map((q) => q.key === "reverse")).toEqual([true, true, true, true, false, false, false, false, false]);
  });
  it("SCS-SF: invertidas 1, 4, 8, 9, 11 y 12", () => {
    const inv = SCS_SF.map((q, i) => (q.key === "reverse" ? i + 1 : null)).filter(Boolean);
    expect(inv).toEqual([1, 4, 8, 9, 11, 12]);
  });
  it("CSI-4: máximo 21", () => {
    expect(CSI_4.reduce((s, q) => s + Number(q.options.at(-1).id), 0)).toBe(CSI_MAX);
  });
});

describe("Big Five", () => {
  it("todo neutral da 50% en cada rasgo", () => {
    const r = calcularBigFive(todas(MINI_IPIP, 3));
    Object.values(r).forEach((v) => expect(v.score).toBe(50));
  });
  it("invierte las preguntas al revés", () => {
    const r = calcularBigFive(alMaximo(MINI_IPIP));
    Object.values(r).forEach((v) => { expect(v.score).toBe(100); expect(v.level).toBe("alto"); });
  });
});

describe("Apego", () => {
  it("cercanía y sin miedo = seguro", () => {
    const r = calcularApego({ 0: 5, 1: 5, 2: 5, 3: 5, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 });
    expect(r).toEqual({ anxiety: 0, avoidance: 0, style: "secure" });
  });
  it("miedo alto y cercanía = ansioso", () => {
    expect(calcularApego({ 0: 5, 1: 5, 2: 5, 3: 5, 4: 1, 5: 1, 6: 5, 7: 5, 8: 4 }).style).toBe("anxious");
  });
  it("distancia sin miedo = evitativo", () => {
    expect(calcularApego({ 0: 1, 1: 2, 2: 1, 3: 1, 4: 5, 5: 4, 6: 1, 7: 1, 8: 1 }).style).toBe("avoidant");
  });
  it("las dos altas = temeroso", () => {
    expect(calcularApego(alMaximo(ECR_RS)).style).toBe("fearful");
  });
});

describe("Fortalezas", () => {
  it("las 3 con más puntos van arriba", () => {
    const resp = todas(IPIP_VIA, 2);
    IPIP_VIA.forEach((q, i) => { if (["perdon", "humor", "valentia"].includes(q.strength)) resp[i] = "5"; });
    expect(calcularFortalezas(resp).top.sort()).toEqual(["humor", "perdon", "valentia"]);
  });
});

describe("Autocompasión", () => {
  it("niveles de Neff", () => {
    expect(calcularAutocompasion(alMaximo(SCS_SF))).toEqual({ media: 5, nivel: "alta" });
    expect(calcularAutocompasion(todas(SCS_SF, 3)).nivel).toBe("media");
    const dura = Object.fromEntries(SCS_SF.map((q, i) => [i, q.key === "reverse" ? "5" : "1"]));
    expect(calcularAutocompasion(dura)).toEqual({ media: 1, nivel: "baja" });
  });
});

describe("CSI-4", () => {
  it("suma y corte de 13.5", () => {
    expect(calcularCSI({ 0: "6", 1: "5", 2: "5", 3: "5" })).toEqual({ total: 21, bajo: false });
    expect(calcularCSI({ 0: "3", 1: "3", 2: "3", 3: "4" })).toEqual({ total: 13, bajo: true });
    expect(completo(CSI_4, { 0: "0", 1: "0", 2: "0", 3: "0" })).toBe(true);
    expect(completo(CSI_4, { 0: "0", 1: "0", 2: "0" })).toBe(false);
  });
  it("un check-in por mes, el nuevo reemplaza", () => {
    let h = agregarCheckinCSI([], 15, "2026-11-02");
    h = agregarCheckinCSI(h, 18, "2026-11-20");
    h = agregarCheckinCSI(h, 17, "2026-12-01");
    expect(h).toEqual([{ fecha: "2026-11-20", total: 18 }, { fecha: "2026-12-01", total: 17 }]);
    expect(tocaCheckinCSI(h, "2026-12-15")).toBe(false);
    expect(tocaCheckinCSI(h, "2027-01-01")).toBe(true);
    expect(tocaCheckinCSI([], "2027-01-01")).toBe(true);
  });
});
