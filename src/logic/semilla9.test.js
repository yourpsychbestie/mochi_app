import { describe, it, expect } from "vitest";
// La versión anterior de la Semilla no.9: ya no se abre, pero sus misiones en curso siguen. La nueva: cielo.test.js
import { SEMILLAS_RETIRADAS, TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { REGLA_ANTERIOR as S, HORAS, misionesRegla, horasPorEmpezar } from "../lessons/semilla9Anterior.config";
import { respuestasCompartibles, puedeContinuar, crearRetoRutina, suyaVisible, conSaldoHoy, pantallaResuelta, compararFilas, conteoAnterior, estadoEscenas, responderEscena, respuestasAlTerminar } from "./leccionFlow";
import { TODO_TEXTO } from "../lessons/textos";

const P = S.pantallas;
const todas = v => Object.fromEntries(HORAS.map(h => [h.id, v]));

describe("Semilla no.9 anterior", () => {
  it("ya no se abre; las misiones que alguien tenía encuentran su check-in", () => {
    expect(TODAS_SEMILLAS).not.toContain(S);
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].filter(s => s.reto?.tipo === "regla_oro")).toEqual([S]);
  });
  it("todas las pantallas existen y son 4 pasos", () => {
    for (const p of Object.values(P)) if (p.siguiente) expect(P[p.siguiente]).toBeTruthy();
    expect(Object.values(P).map(p => p.paso).filter(Boolean)).toEqual([1, 2, 3, 4]);
  });
  it("sin besos ni caricias y sin textos pendientes", () => {
    const todo = JSON.stringify([S, HORAS, misionesRegla({ horaElegida: "reencuentros" }, null)]);
    expect(todo).not.toMatch(/beso|caricia/i);
    expect(todo).not.toContain(TODO_TEXTO);
  });
});

describe("Semilla no.9 · privacidad", () => {
  it("solo comparte las horas, su historial y el gesto", () => {
    const r = S.resultado({ horas: todas("ya"), gesto: "reirnos", horaElegida: "cita", quiz: { terminado: true } });
    expect(Object.keys(respuestasCompartibles(S, r))).toEqual(["horas", "historialHoras", "gesto"]);
    expect(r).toMatchObject({ horaElegida: "cita", quiz: { terminado: true } });
  });
  it("todo saltado: sin undefined", () => {
    const v = S.resultado({ horas: null, gesto: null });
    expect(JSON.parse(JSON.stringify(v))).toEqual(v);
    expect(v).toMatchObject({ horas: null, historialHoras: [], gesto: null });
  });
  it("las horas de la pareja se ven solo si los dos contestaron", () => {
    expect(suyaVisible(P.horas, {}, { horas: todas("ya") })).toBe(null);
    expect(suyaVisible(P.horas, { horas: todas("ya") }, { horas: null })).toBe(null);
    expect(suyaVisible(P.horas, { horas: todas("ya") }, { horas: todas("a_veces") })).toEqual(todas("a_veces"));
    expect(suyaVisible(P.hora, { horaElegida: "cita" }, { horaElegida: "cita" })).toBe(null);
  });
});

describe("Paso 1 · las 6 horas", () => {
  it("pide las 6 respuestas", () => {
    const { charla, ...cinco } = todas("ya");
    expect(puedeContinuar(P.horas, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.horas, { respuestas: { horas: cinco } })).toBe(false);
    expect(puedeContinuar(P.horas, { respuestas: { horas: { ...cinco, charla } } })).toBe(true);
  });
  it("cuenta las que los dos ya hacen; la marca sale solo si uno dijo que ya y el otro no", () => {
    const c = compararFilas(P.horas, { ...todas("a_veces"), cita: "ya", carino: "ya" }, { ...todas("todavia_no"), cita: "ya" });
    expect(c).toEqual({ n: 1, distintas: ["carino"] });
    expect(P.horas.mochi.conteo(2)).toBe("¡Ya tienen 2 de 6!");
    expect(P.horas.mochi.conteo(0)).toBe("Hoy empiezan a sumar.");
  });
  it("'La vez pasada' junta los dos historiales y sale solo si subió", () => {
    const dos = { ...todas("a_veces"), cita: "ya", carino: "ya" };
    const mia = [{ horas: dos, fecha: "2026-12-01" }, { horas: todas("ya"), fecha: "2026-12-10" }];
    expect(conteoAnterior(P.horas, mia, [{ horas: todas("ya"), fecha: "2026-12-02" }])).toBe(2);
    expect(conteoAnterior(P.horas, mia, [{ horas: dos, fecha: "2026-12-02" }])).toBe(null); // sigue igual
    expect(conteoAnterior(P.horas, [...mia].reverse().map((x, i) => ({ ...x, fecha: `2026-12-0${i + 1}` })), [{ horas: todas("ya"), fecha: "2026-12-01" }])).toBe(null); // bajó
    expect(conteoAnterior(P.horas, mia, [])).toBe(null);
  });
  it("volver a contestar agrega una fecha sin borrar las anteriores", () => {
    const c = conSaldoHoy({ horas: todas("a_veces"), historialHoras: [{ horas: todas("a_veces"), fecha: "a" }] }, "horas", "historialHoras", todas("ya"), 0, "horas");
    expect(c.horas).toEqual(todas("ya"));
    expect(c.historialHoras).toEqual([{ horas: todas("a_veces"), fecha: "a" }, { horas: todas("ya"), fecha: "1970-01-01T00:00:00.000Z" }]);
  });
});

describe("Paso 2 · escenas", () => {
  it("una por una; equivocarse deja seguir y no cambia la respuesta", () => {
    let r = responderEscena(P.quiz, {}, "cita");
    expect(r.quiz).toMatchObject({ respuestas: { salir: "cita" }, terminado: false });
    expect(estadoEscenas(P.quiz, r)).toMatchObject({ idx: 0, elegida: "cita", acerto: false, ultima: false });
    expect(responderEscena(P.quiz, r, "despedidas")).toEqual(r);
    expect(puedeContinuar(P.quiz, { respuestas: r })).toBe(true);
    P.quiz.escenas.slice(1).forEach((e, i) => {
      r = { quiz: { ...r.quiz, idx: i + 1 } };
      expect(puedeContinuar(P.quiz, { respuestas: r })).toBe(false);
      r = responderEscena(P.quiz, r, e.correcta);
      expect(estadoEscenas(P.quiz, r).acerto).toBe(true);
    });
    expect(r.quiz.terminado).toBe(true);
    expect(S.resultado(r).quiz).toEqual({ terminado: true });
  });
  it("la respuesta correcta de cada escena existe", () => {
    for (const e of P.quiz.escenas) expect(HORAS.some(h => h.id === e.correcta)).toBe(true);
  });
});

describe("Paso 4 · qué hora empezar", () => {
  const ids = r => horasPorEmpezar(r).map(o => o.id);
  it("solo las que marcó 'A veces' o 'Todavía no'", () => {
    const r = { horas: { ...todas("ya"), cita: "a_veces", charla: "todavia_no" } };
    expect(ids(r)).toEqual(["cita", "charla"]);
    expect(pantallaResuelta(P.hora, r).titulo).toBe("¿Qué hora mágica quieres empezar esta semana?");
  });
  it("con las 6 en 'Ya lo hacemos' salen todas, con otro título; si saltó el paso 1, todas con el normal", () => {
    expect(ids({ horas: todas("ya") })).toHaveLength(6);
    expect(pantallaResuelta(P.hora, { horas: todas("ya") }).titulo).toBe("¿Cuál quieres cuidar más esta semana?");
    expect(ids({ horas: null })).toHaveLength(6);
    expect(pantallaResuelta(P.hora, { horas: null }).titulo).toBe("¿Qué hora mágica quieres empezar esta semana?");
  });
  it("si regresa y cambia el paso 1, una hora que ya no está en la lista no cuenta", () => {
    const r = { horas: { ...todas("ya"), cita: "a_veces" }, horaElegida: "charla" };
    expect(puedeContinuar(P.hora, { respuestas: r })).toBe(false);
    expect(puedeContinuar(P.hora, { respuestas: { ...r, horaElegida: "cita" } })).toBe(true);
  });
});

describe("Semilla completada", () => {
  it("la hora elegida se sigue viendo aunque vuelva a contestar las 6 horas", () => {
    const r = S.resultado({ horas: { ...todas("ya"), cita: "a_veces", carino: "a_veces" }, horaElegida: "cita" });
    const luego = { ...r, ...conSaldoHoy(r, "horas", "historialHoras", { ...todas("ya"), carino: "a_veces" }, Date.now() + 5000, "horas") };
    const p = pantallaResuelta(P.hora, respuestasAlTerminar(luego, "horas", "historialHoras"));
    expect(p.opciones.map(o => o.id)).toContain("cita");
    expect(respuestasAlTerminar({ ...S.resultado({ horas: null }), horas: todas("ya") }, "horas", "historialHoras").horas).toBe(null);
  });
});

describe("Misión", () => {
  it("hora elegida, gesto de la pareja con etiqueta y alarma", () => {
    const m = misionesRegla({ horaElegida: "carino" }, { gesto: "reirnos" });
    expect(m.map(x => x.label)).toEqual(["Un abrazo antes de dormir", "Hacer algo para reírnos juntos", "Poner una alarma diaria llamada 5:1"]);
    expect(m.map(x => x.etiqueta)).toEqual([undefined, "Le llena a {pareja}", undefined]);
  });
  it("sin la semilla de la pareja: mensaje de 'te pienso', sin etiqueta", () => {
    const g = misionesRegla({ horaElegida: "cita" }, null)[1];
    expect(g).toEqual({ id: "gesto_te_pienso", origen: "gesto", label: 'Mandarle un mensaje de "te pienso"', leLlena: false });
  });
  it("el reto guarda de dónde salió y si le llena a la pareja", () => {
    const op = misionesRegla({ horaElegida: "cita" }, { gesto: "gracias" })[1];
    expect(crearRetoRutina({ tipo: S.reto.tipo, campoTexto: S.reto.campoTexto, texto: op.label, cuando: "hoy", vence: S.reto.vence, extra: S.reto.extra(op) }))
      .toMatchObject({ tipo: "regla_oro", origen: "gesto", accion: "Darle las gracias mirándole a los ojos", leLlena: true, cuando: "hoy", estado: "pendiente" });
  });
});
