import { describe, it, expect } from "vitest";
import { SEMILLA_DBT as S } from "../lessons/semillaDbt.config";
import {
  siguientePantalla, puedeContinuar, alternarOrden, comprobarOrden, fraseLista, agregarFraseCaja,
  momentoRespiracion, sinCamposLocales, respuestasCompartibles,
} from "./leccionFlow";

describe("semilla DBT · flujo", () => {
  it("recorre las 10 pantallas en orden, sin importar el camino elegido", () => {
    for (const sentir of ["explotar", "intensa"]) {
      const vistas = [];
      let id = S.inicio;
      while (id) { vistas.push(id); id = siguientePantalla(S, id, { sentir }); }
      expect(vistas).toEqual(["sentir", "stop", "orden", "tipp", "respira", "validar", "quiz", "frase", "juntos", "listo"]);
    }
  });

  it("la barra avanza de 1 a 10", () => {
    const pasos = Object.values(S.pantallas).map(p => p.paso);
    expect(pasos).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(S.totalPasos).toBe(10);
  });

  it("STOP y TIPP marcan como recomendada solo la herramienta de su camino", () => {
    expect(S.pantallas.stop.recomendadaSi).toBe("explotar");
    expect(S.pantallas.tipp.recomendadaSi).toBe("intensa");
  });
});

describe("semilla DBT · juego del STOP", () => {
  const p = S.pantallas.orden;

  it("tocar agrega con número y tocar otra vez quita", () => {
    let o = alternarOrden([], "S");
    o = alternarOrden(o, "T");
    expect(o).toEqual(["S", "T"]);
    expect(alternarOrden(o, "S")).toEqual(["T"]);
  });

  it("solo acepta S → T → O → P", () => {
    expect(comprobarOrden(["S", "T", "O", "P"], p.correcto).ok).toBe(true);
    expect(comprobarOrden(["S", "O", "T", "P"], p.correcto).ok).toBe(false);
    expect(comprobarOrden(["S", "T", "O"], p.correcto).ok).toBe(false);
  });

  it("al fallar marca las filas mal puestas y conserva las buenas del principio", () => {
    const c = comprobarOrden(["S", "O", "T", "P"], p.correcto);
    expect(c.mal).toEqual(["O", "T"]);
    expect(c.conservar).toEqual(["S"]);
  });

  it("Continuar solo después de acertar", () => {
    expect(puedeContinuar(p, { respuestas: { orden: ["S", "T", "O", "P"] } })).toBe(false);
    expect(puedeContinuar(p, { respuestas: { ordenOk: true } })).toBe(true);
  });

  it("las filas empiezan desordenadas", () => {
    expect(p.filas.map(f => f.id)).not.toEqual(p.correcto);
  });
});

describe("semilla DBT · respiración", () => {
  const cfg = { inhala: 4, exhala: 6, rondas: 5 };
  it("4 s inhala y 6 s exhala", () => {
    expect(momentoRespiracion(0, cfg)).toMatchObject({ fase: "inhala", cuenta: 1, ronda: 1 });
    expect(momentoRespiracion(3.9, cfg)).toMatchObject({ fase: "inhala", cuenta: 4 });
    expect(momentoRespiracion(4, cfg)).toMatchObject({ fase: "exhala", cuenta: 1, ronda: 1 });
    expect(momentoRespiracion(9.9, cfg)).toMatchObject({ fase: "exhala", cuenta: 6, ronda: 1 });
    expect(momentoRespiracion(10, cfg)).toMatchObject({ fase: "inhala", cuenta: 1, ronda: 2 });
  });
  it("termina después de 5 rondas (50 s)", () => {
    expect(momentoRespiracion(49.9, cfg).terminado).toBe(false);
    expect(momentoRespiracion(50, cfg)).toMatchObject({ terminado: true, ronda: 5 });
  });
  it("la config de la pantalla usa 4, 6 y 5", () => {
    const r = S.pantallas.respira;
    expect([r.inhala, r.exhala, r.rondas]).toEqual([4, 6, 5]);
  });
});

describe("semilla DBT · quiz y frase", () => {
  it("Continuar solo con la respuesta que valida; las otras se pueden cambiar", () => {
    const q = S.pantallas.quiz;
    expect(puedeContinuar(q, { respuestas: { quiz: "invalida" } })).toBe(false);
    expect(puedeContinuar(q, { respuestas: { quiz: "valida" } })).toBe(true);
    expect(q.opciones.filter(o => o.id !== q.correcta).every(o => o.feedback)).toBe(true);
  });

  it("Guardar se activa con al menos 3 caracteres", () => {
    const f = S.pantallas.frase;
    expect(puedeContinuar(f, { respuestas: { frase: "  ok " } })).toBe(false);
    expect(puedeContinuar(f, { respuestas: { frase: "Veo" } })).toBe(true);
    expect(fraseLista("ab")).toBe(false);
  });

  it("la caja de emergencia no repite frases", () => {
    const una = agregarFraseCaja([], " Veo que estás cansado ", 1);
    expect(una).toHaveLength(1);
    expect(una[0].texto).toBe("Veo que estás cansado");
    expect(agregarFraseCaja(una, "Veo que estás cansado", 2)).toBe(una);
    expect(agregarFraseCaja(una, "   ", 3)).toBe(una);
  });
});

describe("semilla DBT · privacidad", () => {
  it("el camino, el juego, el quiz y el medidor no van al avance guardado", () => {
    const r = { sentir: "explotar", orden: ["S"], ordenOk: true, quiz: "valida", intensidadAhora: 3, frase: "Veo que" };
    expect(sinCamposLocales(r, S.soloLocal)).toEqual({ frase: "Veo que" });
  });

  it("las respuestas de Reflexionen juntos solo se comparten si toca Compartir", () => {
    const r = { reflexionTecnica: "STOP", reflexionMomento: "domingo", reflexionValidar: "bien" };
    const sin = S.resultado({ ...r, compartirReflexion: false });
    expect(sin.reflexionTecnica).toBe("STOP"); // se queda en su cuenta
    expect(respuestasCompartibles(S, sin)).toEqual({});
    const con = S.resultado({ ...r, compartirReflexion: true });
    expect(respuestasCompartibles(S, con)).toEqual(r);
  });

  it("el resultado nunca lleva el camino, el quiz ni la intensidad", () => {
    const res = S.resultado({ sentir: "intensa", quiz: "valida", intensidadAhora: 2, ordenOk: true });
    S.soloLocal.forEach(c => expect(res).not.toHaveProperty(c));
  });

  it("el reto va a la rutina personal: 7 días, check diario sin ejercicio", () => {
    expect(S.reto).toMatchObject({ rutina: true, diario: true, sinEjercicio: true, dias: 7 });
    expect(S.bambu).toBe(5);
  });
});
