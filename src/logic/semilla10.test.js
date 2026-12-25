import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, SEMILLAS_RETIRADAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_TCC10 as S, DIARIO_DETECTIVE } from "../lessons/semilla10.config";
import { SEMILLA_COGNITIVA } from "../lessons/semillaCognitiva.config";
import { configRepetir } from "../lessons/componentes/SemillaCompletadaPrivada";
import { DIARIO_TYPES } from "../content/diario";
import { respuestasCompartibles, siguientePantalla } from "./leccionFlow";

// La lógica de las pantallas se prueba en detective.test.js
describe("Semilla no.10 conectada al Camino", () => {
  it("ocupa la parada de la semilla TCC anterior", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("cognitive_restructuring")).toBe(S);
    expect(TODAS_SEMILLAS.filter(s => s.caminoId === "cognitive_restructuring")).toEqual([S]);
  });
  it("los retos diarios de la primera versión se siguen encontrando", () => {
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "tcc_pensamiento")).toBe(SEMILLA_COGNITIVA);
  });
  it("nada se comparte", () => {
    expect(respuestasCompartibles(S, S.resultado({ pensamiento: "No le importo", tipo: "hablar" }))).toEqual({});
  });
});

describe("Semilla no.10 · investigar otra idea", () => {
  const sub = configRepetir(S);
  it("repite solo las pantallas del caso y termina", () => {
    expect(Object.keys(sub.pantallas)).toEqual(["caso", "pistas", "sobres", "cierre"]);
    expect(sub.inicio).toBe("caso");
    expect(sub.pantallas.cierre).toMatchObject({ fin: true, siguiente: null });
    expect(siguientePantalla(sub, "sobres", {})).toBe("cierre");
    expect(sub.resultado({ pensamiento: "Otra vez", intensidadAntes: 3 })).toMatchObject({ pensamiento: "Otra vez", intensidadAntes: 3 });
  });
  it("no toca la configuración original", () => {
    expect(S.pantallas.cierre.fin).toBeUndefined();
    expect(S.pantallas.cierre.siguiente).toBe("rutina");
  });
});

describe("Diario privado · La técnica del detective", () => {
  it("está entre los tipos del diario y solo aparece con la Semilla no.10", () => {
    expect(DIARIO_TYPES).toContain(DIARIO_DETECTIVE);
    expect(DIARIO_DETECTIVE.soloConSemilla).toBe(S.id);
    expect(DIARIO_TYPES.filter(t => t.soloConSemilla)).toEqual([DIARIO_DETECTIVE]);
  });
});
