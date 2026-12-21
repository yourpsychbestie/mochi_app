import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, SEMILLAS_RETIRADAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_TCC10 as S, DISTORSIONES, misionesTcc, retroIntensidad, investigacion, DIARIO_DETECTIVE } from "../lessons/semilla10.config";
import { SEMILLA_COGNITIVA } from "../lessons/semillaCognitiva.config";
import { configRepetir } from "../lessons/componentes/SemillaCompletadaPrivada";
import { DIARIO_TYPES } from "../content/diario";
import { respuestasCompartibles, puedeContinuar, crearRetoRutina, siguientePantalla, estadoEscenas, responderEscena } from "./leccionFlow";

const P = S.pantallas;
const escrito = texto => ({ texto, compartido: false });

describe("Semilla no.10 conectada al Camino", () => {
  it("reemplaza a la semilla TCC anterior en su parada", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(SEMILLAS_SUELTAS).not.toContain(SEMILLA_COGNITIVA);
    expect(semillaDeLeccion("cognitive_restructuring")).toBe(S);
    expect(TODAS_SEMILLAS.filter(s => s.caminoId === "cognitive_restructuring")).toEqual([S]);
  });
  it("los retos diarios de la versión anterior se siguen encontrando", () => {
    expect(SEMILLAS_RETIRADAS).toContain(SEMILLA_COGNITIVA);
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "tcc_pensamiento")).toBe(SEMILLA_COGNITIVA);
    expect(TODAS_SEMILLAS.filter(s => s.reto?.tipo === "tcc")).toEqual([S]);
  });
  it("todas las pantallas existen y son 6 pasos", () => {
    for (const p of Object.values(P)) {
      const sig = typeof p.siguiente === "function" ? null : p.siguiente;
      if (sig) expect(P[sig]).toBeTruthy();
    }
    expect([...new Set(Object.values(P).map(p => p.paso).filter(Boolean))]).toEqual([1, 2, 3, 4, 5, 6]);
    expect(S.totalPasos).toBe(6);
  });
  it("sin REFLEXIONEN JUNTOS ni nada compartido", () => {
    expect(JSON.stringify(S)).not.toMatch(/reflexionen/i);
    expect(S.compartir).toBeUndefined();
    expect(S.mochi).toBeUndefined();
    expect(Object.values(P).some(p => p.mochi || p.compartir)).toBe(false);
  });
});

describe("Semilla no.10 · pasos", () => {
  it("paso 1: hay que elegir un camino", () => {
    expect(puedeContinuar(P.triangulo, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.triangulo, { respuestas: { triangulo: "ocupado" } })).toBe(true);
    expect(P.triangulo.opciones.map(o => o.camino)).toEqual([
      ["Me está ignorando", "Enojo", "Le contesto seco"],
      ["Seguro está ocupado", "Calma", "Le escribo más tarde"],
    ]);
  });
  it("paso 2: cinco frases; un error dice cuál era y deja seguir", () => {
    expect(P.distorsion.escenas).toHaveLength(5);
    let r = {};
    r = { ...r, ...responderEscena(P.distorsion, r, "etiquetado") };
    const e = estadoEscenas(P.distorsion, r);
    expect(e.acerto).toBe(false);
    expect(e.escena.correcta).toBe("generalizacion");
    expect(puedeContinuar(P.distorsion, { respuestas: r })).toBe(true);
    for (const [i, esc] of P.distorsion.escenas.entries()) {
      r = { ...r, quiz: { ...r.quiz, idx: i } };
      r = { ...r, ...responderEscena(P.distorsion, r, esc.correcta) };
    }
    expect(r.quiz.terminado).toBe(true);
    expect(P.distorsion.opciones.every(o => o.retro.texto)).toBe(true);
  });
  it("paso 3: máximo 3 distorsiones", () => {
    expect(P.mias.max).toBe(3);
    expect(P.mias.opciones.map(o => o.id)).toEqual(DISTORSIONES.map(d => d.id));
  });
  it("paso 4: el pensamiento y su intensidad son necesarios; lo demás se puede saltar", () => {
    expect(P.pensamiento.saltar).toBeUndefined();
    expect(puedeContinuar(P.pensamiento, { respuestas: { pensamiento: escrito("No le importa") } })).toBe(false);
    expect(puedeContinuar(P.pensamiento, { respuestas: { pensamiento: escrito("No le importa"), intensidadAntes: 4 } })).toBe(true);
    for (const id of ["a_favor", "en_contra", "amiga", "otra"]) {
      expect(P[id].saltar).toBeTruthy();
      expect(P[id].citar).toBe("pensamiento");
    }
  });
  it("paso 5: si bajó lo dice; si no, el cuidado importante", () => {
    expect(retroIntensidad({ intensidadAntes: 4, intensidadDespues: 2 })).toEqual({ texto: "Mira, bajó de 4 a 2." });
    expect(retroIntensidad({ intensidadAntes: 3, intensidadDespues: 3 }).titulo).toBe("⚠️ Un cuidado importante");
    expect(retroIntensidad({ intensidadAntes: 2, intensidadDespues: 5 }).titulo).toBe("⚠️ Un cuidado importante");
    expect(retroIntensidad({ intensidadAntes: 2 })).toBe(null);
  });
});

describe("Semilla no.10 · misión", () => {
  it("la tercera misión depende de \"¿Qué fue esto?\"", () => {
    expect(misionesTcc({ tipo: "hablar" }).map(m => m.id)).toEqual(["diario", "preguntar", "hablar"]);
    expect(misionesTcc({ tipo: "malentendido" }).map(m => m.id)).toEqual(["diario", "preguntar", "nombrar"]);
    expect(misionesTcc({}).map(m => m.id)).toEqual(["diario", "preguntar", "nombrar"]);
  });
  it("el diario fija \"Esta semana\" y abre el Diario privado", () => {
    const [diario] = misionesTcc({});
    expect(diario.fija).toEqual({ cuando: "esta_semana" });
    const ahora = new Date(2026, 11, 16, 10).getTime();
    const reto = crearRetoRutina({ tipo: S.reto.tipo, campoTexto: S.reto.campoTexto, texto: diario.label, cuando: "esta_semana", extra: S.reto.extra(diario), vence: S.reto.vence, ahora });
    expect(reto).toMatchObject({ tipo: "tcc", accion: "Diario del detective por una semana", cuando: "esta_semana", abreDiario: "detective", estado: "pendiente" });
    expect(new Date(reto.venceEn).getTime()).toBe(ahora + 7 * 24 * 60 * 60 * 1000);
    expect(S.reto.extra(misionesTcc({})[1])).toEqual({});
  });
  it("\"Agregar a mi rutina\" necesita misión y cuándo", () => {
    expect(puedeContinuar(P.mision, { eleccion: { accion: "preguntar" } })).toBe(false);
    expect(puedeContinuar(P.mision, { eleccion: { accion: "preguntar", cuando: "hoy" } })).toBe(true);
  });
});

describe("Semilla no.10 · privacidad y datos", () => {
  const r = {
    triangulo: "ignorando", quiz: { terminado: true, idx: 4, respuestas: {} }, misDistorsiones: ["generalizacion"],
    pensamiento: escrito("  No le importa lo que siento "), intensidadAntes: 4, aFavor: escrito("No contestó"), enContra: null,
    amiga: escrito(""), otraExplicacion: escrito("Estaba en junta"), intensidadDespues: 2, tipo: "malentendido",
  };
  it("guarda la investigación con fecha y nada se comparte", () => {
    const v = S.resultado(r);
    expect(respuestasCompartibles(S, v)).toEqual({});
    expect(v).toMatchObject({ triangulo: "ignorando", quiz: { terminado: true }, misDistorsiones: ["generalizacion"] });
    expect(v.investigaciones).toHaveLength(1);
    expect(v.investigaciones[0]).toMatchObject({
      pensamiento: "No le importa lo que siento", intensidadAntes: 4, aFavor: "No contestó", enContra: null, amiga: null,
      otraExplicacion: "Estaba en junta", intensidadDespues: 2, tipo: "malentendido",
    });
    expect(typeof v.investigaciones[0].fecha).toBe("string");
  });
  it("sin undefined (Firestore)", () => {
    const v = S.resultado({ pensamiento: escrito("x"), intensidadAntes: 1 });
    expect(JSON.parse(JSON.stringify(v))).toEqual(v);
    expect(v.investigaciones[0]).toMatchObject({ intensidadDespues: null, tipo: null, aFavor: null });
  });
});

describe("Semilla no.10 · investigar otro pensamiento", () => {
  const sub = configRepetir(S);
  it("repite los pasos 4, 5 y 6 como un recorrido de 3 pasos que termina", () => {
    expect(sub.inicio).toBe("pensamiento");
    expect(sub.totalPasos).toBe(3);
    expect(Object.keys(sub.pantallas)).toEqual(S.repetir);
    expect(sub.pantallas.tipo).toMatchObject({ fin: true, siguiente: null, paso: 3 });
    expect(sub.pantallas.despues.paso).toBe(2);
    expect(siguientePantalla(sub, "otra", {})).toBe("despues");
    expect(sub.resultado({ pensamiento: escrito("Otra vez"), intensidadAntes: 3 })).toMatchObject({ pensamiento: "Otra vez", intensidadAntes: 3 });
  });
  it("no toca la configuración original", () => {
    expect(P.tipo.fin).toBeUndefined();
    expect(P.tipo.siguiente).toBe("mision");
  });
  it("una investigación nueva siempre trae su fecha", () => {
    expect(investigacion({}, Date.UTC(2026, 11, 16)).fecha).toBe("2026-12-16T00:00:00.000Z");
  });
});

describe("Diario privado · La técnica del detective", () => {
  it("está entre los tipos del diario y solo aparece con la Semilla no.10", () => {
    expect(DIARIO_TYPES).toContain(DIARIO_DETECTIVE);
    expect(DIARIO_DETECTIVE.soloConSemilla).toBe(S.id);
    expect(DIARIO_TYPES.filter(t => t.soloConSemilla)).toEqual([DIARIO_DETECTIVE]);
  });
  it("usa las preguntas de la lección", () => {
    expect(DIARIO_DETECTIVE.prompts.slice(1).map(p => p.label)).toEqual([
      "¿Qué evidencia tengo a favor?", "¿Y en contra?", "¿Qué le diría a una amiga en esta situación?", "¿Hay otra explicación posible?",
    ]);
  });
});
