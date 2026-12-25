import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { MONEDAS, monedasDe, SEMILLA_BANCO as S } from "../lessons/semilla8.config";
import { BANCO_ANTERIOR } from "../lessons/semilla8Anterior.config";
import { SEMILLAS_SUELTAS, SEMILLAS_RETIRADAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import LessonFlow from "../lessons/LessonFlow";
import { mundoDe, piezaDe } from "../lessons/mundos";
import { DIBUJOS } from "../lessons/mundos/cochinito/dibujos";
import { alternarOpcion, puedeContinuar, responderEscena, respuestasCompartibles, valor } from "./leccionFlow";
import { atinadas, fraseDelPlan, monedasJuego, planElegido, retomarAnterior, retroCochinitos } from "./cochinito";
import { crearHabitoSemilla, agregarHabitoSemilla, decidirHabitoSemilla } from "./raices";
import { RAICES_CUSTOM_ICONS, RAICES_TEXTO_MAX } from "../content/raices";

const P = S.pantallas;
const listo = { juego: { idx: 5, respuestas: { entrevista: "saca" } }, gestos: ["escuchar", "razon", "perdon", "preguntar", "chiste"], saldo: 2, depositos: ["cafecito", "gracias", "serie"], adivino: ["mensaje", "mi_dia", "trastes"], accion: "preguntar", momento: "tarde" };

describe("Semilla no.8 en el Camino", () => {
  it("ocupa la parada del banco emocional y todas sus pantallas se siguen", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("positive_sentiment")).toBe(S);
    const vistas = [];
    for (let id = S.inicio; id; id = P[id].siguiente) vistas.push(id);
    expect(vistas).toEqual(["portada", "juego", "cinco", "hoy", "favoritas", "adivina", "moneda", "final"]);
    expect(Object.keys(P)).toEqual(vistas);
  });
  it("las misiones de la versión anterior siguen teniendo su check-in", () => {
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "banco")).toBe(BANCO_ANTERIOR);
  });
});

describe("los juegos", () => {
  it("las monedas suben o bajan por lo que pasó, no por lo que contestó", () => {
    expect(monedasJuego(P.juego, {})).toBe(5);
    let r = responderEscena(P.juego, {}, "saca"); // la primera mete
    expect(monedasJuego(P.juego, r)).toBe(6);
    r = responderEscena(P.juego, { juego: { ...r.juego, idx: 1 } }, "saca");
    expect(monedasJuego(P.juego, r)).toBe(5);
    expect(monedasJuego(P.juego, { juego: { ...r.juego, idx: 0 } })).toBe(6); // al regresar, como estaba ahí
  });
  it("tiene de las dos y cada una explica por qué", () => {
    expect(P.juego.escenas).toHaveLength(6);
    expect(new Set(P.juego.escenas.map(e => e.correcta))).toEqual(new Set(["mete", "saca"]));
    for (const e of P.juego.escenas) expect(e.porque.length).toBeGreaterThan(20);
    for (const e of P.juego.escenas.filter(x => x.correcta === "saca")) expect(e.texto).not.toContain("{pareja}");
  });
  it("el botón dice cuántas faltan", () => {
    expect(valor(P.cinco.boton, {})).toBe("Te faltan 5 monedas");
    expect(valor(P.adivina.boton, { adivino: ["serie", "risa"] })).toBe("Te falta 1 moneda");
    expect(valor(P.cinco.boton, listo)).toBe("Siguiente");
    expect(puedeContinuar(P.cinco, { respuestas: { gestos: ["escuchar"] } })).toBe(false);
    expect(puedeContinuar(P.cinco, { respuestas: listo })).toBe(true);
  });
  it("las favoritas son exactamente tres", () => {
    let v = [];
    for (const o of MONEDAS) v = alternarOpcion(P.favoritas, v, o.id);
    expect(v).toHaveLength(3);
    expect(puedeContinuar(P.favoritas, { respuestas: { depositos: v.slice(1) } })).toBe(false);
  });
});

describe("privacidad", () => {
  it("a la pareja solo le llega qué tan lleno lo siente y sus tres monedas", () => {
    expect(respuestasCompartibles(S, S.resultado(listo))).toEqual({ saldo: 2, depositos: listo.depositos });
    expect(P.hoy.privacidad).toMatch(/verá/);
    expect(P.favoritas.secreto).toMatch(/verá/);
  });
});

describe("la moneda va a la rutina Yo, no a acuerdos", () => {
  const habito = r => S.habitoYo(S.resultado({ ...listo, ...r }));
  it("14 días, con su momento", () => {
    const x = crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: habito() }, "2026-12-24");
    expect(x).toMatchObject({ id: "s_semilla8", texto: "Preguntarle cómo le fue", detalle: "Al vernos en la tarde", para: "yo", hasta: "2027-01-07", sinAcuerdo: true });
    const d = agregarHabitoSemilla({}, x);
    expect(d.seleccion).toEqual(["s_semilla8"]);
    expect(decidirHabitoSemilla(d, x.id, "soltar").seleccion).toEqual([]);
    for (const k of ["acuerdo", "habito", "reto"]) expect(S[k]).toBeUndefined();
  });
  it("la idea propia necesita texto y va tal cual", () => {
    const con = idea => ({ accion: "propia", idea });
    expect(puedeContinuar(P.moneda, { respuestas: { ...listo, ...con("  ") } })).toBe(false);
    expect(habito(con(" "))).toBeNull();
    expect(habito(con(" dejarle  una notita "))).toMatchObject({ texto: "Dejarle una notita", icon: "regalo" });
    expect(fraseDelPlan(planElegido(P.moneda, { momento: "dormir", ...con("dejarle una notita") }))).toEqual(["Antes de dormir:", "Dejarle una notita"]);
    expect(fraseDelPlan(planElegido(P.moneda, listo))).toEqual(["Al vernos en la tarde,", "le voy a preguntar cómo le fue"]);
    expect(fraseDelPlan(planElegido(P.moneda, {}))).toBeNull();
  });
  it("los textos caben en la rutina y sus íconos existen", () => {
    expect(P.moneda.propia.max).toBeLessThanOrEqual(RAICES_TEXTO_MAX);
    for (const a of [...P.moneda.acciones, P.moneda.propia]) { expect(a.label.length).toBeLessThanOrEqual(RAICES_TEXTO_MAX); expect(RAICES_CUSTOM_ICONS).toContain(a.icon); }
  });
});

describe("pantallas", () => {
  const nada = () => {};
  const ver = (guardado, nombrePareja) => renderToStaticMarkup(h(LessonFlow, { config: S, guardado, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
  it("cada una se dibuja en el mundo del cochinito, con respuestas y sin ellas", () => {
    for (const respuestas of [listo, {}]) for (const nombre of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(P)) {
      expect(piezaDe(S, p), pantalla).toBeTruthy();
      const html = ver({ pantalla, respuestas }, nombre);
      expect(html, pantalla).toContain(p.titulo);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\{n\}|\[object|TODO|italic/);
    }
  });
  it("en el juego, el porqué y el botón salen hasta que contesta", () => {
    const antes = ver({ pantalla: "juego", respuestas: {} }, "Dani"), despues = ver({ pantalla: "juego", respuestas: { juego: { idx: 0, respuestas: { entrevista: "saca" } } } }, "Dani");
    expect(antes).toContain("Dani se acordó de tu entrevista");
    expect(antes).not.toMatch(/me importas|Siguiente/);
    expect(despues).toMatch(/me importas/);
    expect(despues).toContain("Siguiente");
  });
  it("cada moneda tiene su dibujo", () => { for (const m of MONEDAS) expect(DIBUJOS[m.icono], m.icono).toBeTruthy(); });
  it("quien iba a la mitad de la versión anterior empieza en la portada, sin regresar a pantallas que ya no existen", () => {
    const viejo = { pantalla: "mapa_risa", historial: ["lectura", "clasificar"], respuestas: { clasificar: { terminado: true }, saldo: 4, depositos: ["abrazo"] } };
    expect(retomarAnterior(viejo)).toEqual({ saldo: 4 });
    expect(retomarAnterior({ respuestas: listo })).toBe(listo);
    expect(retomarAnterior(null)).toEqual({});
    expect(ver(viejo)).toContain("El cochinito del cariño");
  });
});

describe("los dos cochinitos", () => {
  const { Completada } = mundoDe(S);
  const mia = { saldo: 2, depositos: ["cafecito", "gracias", "serie"], adivino: ["mensaje", "mi_dia", "trastes"], moneda: { texto: "Preguntarle cómo le fue" } };
  const ver = (suya, abierto = true, yo = mia) => renderToStaticMarkup(h(Completada, { config: S, mias: yo, mochi: { mia: abierto ? yo : null, suya: abierto ? suya : null, abierto }, nombrePareja: "Dani", onCerrar() {} }));
  it("mientras falta la pareja no se adelanta nada", () => {
    expect(ver(null, false)).toContain("cuando Dani termine");
    expect(ver(null, false)).not.toMatch(/Le atinaste|Preguntarle/);
  });
  it("al terminar los dos se ve lo de cada quien y a cuántas le atinó; su misión sigue siendo secreta", () => {
    const t = ver({ saldo: 5, depositos: ["mensaje", "mi_dia", "caminar"] });
    for (const x of ["Le atinaste a 2 de 3", "Las monedas favoritas de Dani", "Tus monedas favoritas", "Cada quien lo vive distinto"]) expect(t).toContain(x);
    expect(t).not.toMatch(/Preguntarle|undefined/);
  });
  it("también abre si alguien terminó la versión anterior", () => {
    const vieja = { saldo: null, depositos: ["abrazo", "reirnos"], historialSaldo: [] };
    expect(ver(vieja)).toContain("Un abrazo");
    expect(ver(vieja)).toContain("No le atinaste, y ya sabes algo nuevo");
    expect(ver({ saldo: 3, depositos: [] }, true, vieja)).not.toMatch(/atinaste|undefined/);
    expect(monedasDe(BANCO_ANTERIOR.pantallas.depositos.opciones.map(o => o.id))).toHaveLength(7);
  });
  it("lo que se dice según cómo lo sienten", () => {
    const de = (a, b) => retroCochinitos({ bajito: 1, distinto: 2, parecido: 3 }, a, b);
    expect([de(1, 2), de(2, 4), de(2, 3), de(5, 5), de(null, 3)]).toEqual([1, 2, 3, 3, null]);
    expect(atinadas(undefined, ["a"])).toEqual([]);
  });
});
