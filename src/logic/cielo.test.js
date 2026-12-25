import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_REGLA as S, subtituloGesto } from "../lessons/semilla9.config";
import { RAICES_CUSTOM_ICONS } from "../content/raices";
import LessonFlow from "../lessons/LessonFlow";
import { mundoDe, piezaDe } from "../lessons/mundos";
import { puedeContinuar, respuestasCompartibles, siguientePantalla, textoBoton } from "./leccionFlow";
import { agregarHabitoSemilla, crearHabitoSemilla, rutinaRaices } from "./raices";
import { DEL_DIA, alternarGesto, cieloFinal, cieloTerminado, estrellasDe, gestoElegido, hayLuz, momentoSugerido, responder, retomarAnterior } from "./cielo";

const P = S.pantallas;
const valor = (x, r) => (typeof x === "function" ? x(r) : x);
const dia = x => ({ dia: { respuestas: x } });
const R = {
  nube: ["escuchar", "perdon", "reir", "gracias", "entiendo"],
  dia: { idx: 3, respuestas: { salir: "siempre", dia: "siempre", volver: "a_veces", dormir: "todavia_no" } },
  semana: { cita: "siempre", platica: "a_veces" }, juego: { idx: 1, respuestas: { cielo: "luego" } },
  favorito: "mi_dia", miGesto: "contar",
};

describe("Semilla no.9 · De sol a luna", () => {
  it("conserva su parada del Camino y va de la portada al final sin saltos", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("lesson8")).toBe(S);
    const camino = [S.inicio];
    while (P[camino.at(-1)].siguiente) camino.push(siguientePantalla(S, camino.at(-1), R));
    expect(camino).toEqual(["portada", "nube", "dia", "semana", "juego", "favorito", "gesto", "final"]);
  });
  it("sin besos, caricias, abrazos, acuerdos ni barras de género", () => {
    expect(JSON.stringify(S)).not.toMatch(/beso|caricia|abraz|acuerdo|o\/a\b/i);
  });
  it("la nube se despeja con los 5 gestos y se puede quitar uno", () => {
    const con = nube => ({ respuestas: { nube } });
    expect(P.nube.boton({ nube: R.nube.slice(0, 3) })).toBe("Te faltan 2");
    expect(P.nube.boton({ nube: R.nube.slice(0, 4) })).toBe("Te falta 1");
    expect(puedeContinuar(P.nube, con(R.nube.slice(1)))).toBe(false);
    expect(puedeContinuar(P.nube, con(R.nube))).toBe(true);
    expect(alternarGesto(["a", "b"], "a")).toEqual(["b"]);
  });
  it("cada momento guarda su respuesta y se puede cambiar", () => {
    let r = responder(P.dia, {}, "salir", "a_veces");
    r = responder(P.dia, r, "salir", "siempre");
    expect(estrellasDe(r)).toEqual({ salir: "siempre" });
    expect(puedeContinuar(P.dia, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.semana, { respuestas: { semana: { cita: "a_veces" } } })).toBe(false);
    expect(hayLuz({ salir: "todavia_no" })).toBe(false);
  });
  it("sugiere el momento sin estrella; luego el que va a la mitad; con todas prendidas, ninguno", () => {
    expect(momentoSugerido(R)).toBe("dormir");
    expect(subtituloGesto(R)).toContain("Marcamos la noche");
    expect(momentoSugerido(dia({ salir: "siempre", dia: "a_veces" }))).toBe("dia");
    const llenas = dia(Object.fromEntries(DEL_DIA.map(id => [id, "siempre"])));
    expect(momentoSugerido(llenas)).toBe(null);
    expect(subtituloGesto(llenas)).toContain("elige el momento");
    expect(puedeContinuar(P.gesto, { respuestas: { ...llenas, miGesto: "gracias" } })).toBe(false);
    expect(puedeContinuar(P.gesto, { respuestas: { ...llenas, miGesto: "gracias", momento: "dia" } })).toBe(true);
  });
  it("el gesto tiene sentido en el momento que eligió", () => {
    expect(gestoElegido(P.gesto, R).gesto.label).toBe("Contarnos algo bueno del día");
    expect(gestoElegido(P.gesto, { ...R, momento: "salir" }).gesto.label).toBe("Preguntarle qué tiene hoy");
  });
  it("lo suyo propio necesita texto", () => {
    expect(puedeContinuar(P.favorito, { respuestas: { favorito: "propio", favoritoPropio: "  " } })).toBe(false);
    expect(S.resultado({ ...R, favorito: "propio", favoritoPropio: " Que me canten " })).toMatchObject({ gesto: "propio", gestoPropio: "Que me canten" });
  });
  it("el final enseña cinco estrellas y la nueva toma el lugar del momento elegido", () => {
    expect(cieloFinal("dormir")).toEqual(["salir", "dia", "volver", "cita", "platica"]);
    for (const m of DEL_DIA) { expect(cieloFinal(m)).toHaveLength(5); expect(cieloFinal(m)).not.toContain(m); }
  });
});

describe("rutina y privacidad", () => {
  it("el gesto entra a su rutina privada por 14 días y no se vuelve acuerdo", () => {
    const hab = S.habitoYo(S.resultado(R));
    expect(hab).toMatchObject({ texto: "Contarnos algo bueno del día", detalle: "Al dormir", para: "yo", dias: 14, sinAcuerdo: true });
    const data = agregarHabitoSemilla(null, crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: hab }, "2026-12-24"));
    expect(rutinaRaices("yo", data).at(-1)).toMatchObject({ id: "s_semilla9", hasta: "2027-01-07" });
    for (const g of P.gesto.gestos) expect(RAICES_CUSTOM_ICONS).toContain(g.icon);
    expect(S.habito || S.acuerdo || S.reto).toBeUndefined();
  });
  it("solo comparte las estrellas y lo que más le llena", () => {
    const r = S.resultado(R);
    expect(Object.keys(respuestasCompartibles(S, r))).toEqual(["estrellas", "gesto", "gestoPropio"]);
    expect(JSON.stringify(r)).not.toMatch(/nube|juego/);
    expect(JSON.parse(JSON.stringify(S.resultado({})))).toEqual({ ...S.resultado({}), completadaEn: expect.any(String) });
  });
});

describe("quien venía de la versión anterior", () => {
  const horas = { despedidas: "ya", reencuentros: "a_veces", admiracion: "todavia_no", carino: "ya", cita: "ya", charla: "a_veces" };
  const estrellas = { salir: "siempre", dia: "todavia_no", volver: "a_veces", dormir: "siempre", cita: "siempre", platica: "a_veces" };
  it("conserva lo que contestó, a la mitad o terminado", () => {
    expect(estrellasDe(retomarAnterior({ respuestas: { horas, gesto: "gracias" } }))).toEqual(estrellas);
    expect(retomarAnterior({ respuestas: R })).toBe(R);
    expect(retomarAnterior(null)).toEqual({});
    expect(cieloTerminado({ horas, gesto: "gracias" })).toEqual({ estrellas, gesto: "gracias", gestoPropio: "" });
    expect(cieloTerminado({ horas: null, gesto: null }).estrellas).toEqual({});
  });
  it("al reabrir: lo de la pareja solo sale cuando terminan los dos, y lo privado nunca", () => {
    const { Completada } = mundoDe(S);
    const mia = S.resultado(R), suya = { horas, gesto: "gracias" };
    const ver = (abierto, nombrePareja = "Dani") => renderToStaticMarkup(h(Completada, { config: S, mias: mia, mochi: { mia, suya, abierto }, nombrePareja, onCerrar() {} }));
    expect(ver(false)).toContain("cuando Dani termine");
    expect(ver(false)).not.toContain("me den las gracias");
    for (const t of ["Lo que le llena a Dani", "Me llena que me den las gracias", "Me llena que me pregunten cómo me fue", "Su plática"]) expect(ver(true)).toContain(t);
    for (const html of [ver(true), ver(false), ver(true, ""), ver(false, "Persona B")]) expect(html).not.toMatch(/Contarnos|undefined|NaN|\{pareja\}/);
  });
});

it("cada pantalla se dibuja, con respuestas y sin ellas, con nombre y sin él", () => {
  const nada = () => {};
  for (const respuestas of [R, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(P)) {
    expect(piezaDe(S, p), pantalla).toBeTruthy();
    const html = renderToStaticMarkup(h(LessonFlow, { config: S, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
    expect(html, pantalla).toContain(textoBoton(p, respuestas));
    expect(html, pantalla).not.toMatch(/undefined|NaN|\{\w+\}|\[object|TODO|italic|\. tu pareja/);
  }
});
