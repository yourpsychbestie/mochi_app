import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { SEMILLA_REGALOS as S } from "../lessons/semilla3.config";
import { TODAS_SEMILLAS, SEMILLAS_RETIRADAS } from "../lessons/LenguajesSerie";
import { HAY_DIBUJO, ICONO } from "../lessons/mundos/comoda/dibujos";
import PistaDelDia from "../lessons/mundos/comoda/PistaDelDia";
import { crearRetoDiario, puedeContinuar, retosEnRutina } from "./leccionFlow";
import { ideaDelDia } from "./jacaranda";
import { alternarPista, cuandoEs, escribirPista, esProxima, fechaDeDia, fraseTarjeta, moverDetalle, pantallaDelDia, pistasGuardadas, regaloElegido, regalosPosibles, textosRegalo } from "./comoda";

const { pistas: P, envuelve: E } = S.pantallas;
const JUE = "2026-12-24";
const a = (k, hora = 12) => new Date(`${k}T${String(hora).padStart(2, "0")}:00:00`).getTime();

describe("pistas", () => {
  it("se guardan, se quitan y caben tres por cajón", () => {
    let r = {};
    for (const id of ["concha", "cafe", "libro", "tacos"]) r = { ...r, ...alternarPista(r, "menciono", id) };
    expect(pistasGuardadas(P, r).map(x => x.id)).toEqual(["concha", "cafe", "libro"]);
    expect(alternarPista(r, "menciono", "cafe").pistas.map(x => x.id)).toEqual(["concha", "libro"]);
    expect(alternarPista(r, "gustos", "flor").pistas).toHaveLength(4);
  });
  it("lo que escribe se limpia, no se repite y si ya existía usa esa", () => {
    const r = escribirPista(P, {}, "gustos", "  sus tenis   rojos. ", "x");
    expect(r.pistas).toEqual([{ id: "x", cajon: "gustos", texto: "Sus tenis rojos" }]);
    expect(escribirPista(P, r, "gustos", "sus tenis rojos")).toEqual({});
    expect(escribirPista(P, {}, "gustos", "una flor").pistas).toEqual([{ id: "flor", cajon: "gustos" }]);
    expect(escribirPista(P, {}, "gustos", "   ")).toEqual({});
  });
});

describe("el detalle", () => {
  const r = { pistas: [{ id: "concha", cajon: "menciono" }, { id: "x", cajon: "gustos", texto: "Sus tenis rojos" }, { id: "viaje", cajon: "recuerdos" }] };
  it("se elige entre sus pistas y algo que no cuesta; los recuerdos no se regalan", () => {
    expect(regalosPosibles(P, E, r).map(x => x.id)).toEqual(["concha", "x", "notita", "a_mano"]);
    expect(textosRegalo(regaloElegido(P, E, { ...r, regalo: "concha" }))).toEqual({ mision: "Darle su concha", para: "Una concha para {pareja}" });
    expect(textosRegalo(regaloElegido(P, E, { ...r, regalo: "x" })).mision).toBe("Darle un detalle: sus tenis rojos");
  });
  it("si después quita esa pista, hay que elegir otra", () => {
    expect(puedeContinuar(E, { respuestas: { ...r, regalo: "concha" } })).toBe(true);
    expect(puedeContinuar(E, { respuestas: { pistas: [], regalo: "concha" } })).toBe(false);
  });
  it("la tarjetita empieza con un recuerdo y lo que escriba manda", () => {
    expect(fraseTarjeta(P, r)).toBe("Lo vi y me acordé de ese viaje");
    expect(fraseTarjeta(P, { ...r, tarjeta: "" })).toBe("");
    expect(fraseTarjeta(P, { tarjeta: "De nuestro primer café." })).toBe("Lo vi y me acordé de nuestro primer café");
    expect(fraseTarjeta(P, { tarjeta: "el concierto" })).toBe("Lo vi y me acordé del concierto");
  });
});

describe("el día", () => {
  it("un día que ya pasó es de la próxima semana", () => {
    expect(fechaDeDia(3, JUE)).toBe("2026-12-24");
    expect(fechaDeDia(4, JUE)).toBe("2026-12-25");
    expect(fechaDeDia(0, JUE)).toBe("2026-12-28");
    expect([esProxima(0, JUE), esProxima(3, JUE)]).toEqual([true, false]);
  });
  it("se dice como se habla", () => {
    expect(["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-28", "2026-12-30"].map(x => cuandoEs(x, JUE))).toEqual(["Hoy", "Mañana", "Este sábado", "El próximo lunes", "El próximo miércoles"]);
    expect(cuandoEs("2026-12-25", "2026-12-27")).toBe("El viernes");
  });
  it("la pregunta llega al día siguiente y «Todavía no» lo cambia de día", () => {
    const m = S.mision.crear({ mision: "Darle su concha", tarjeta: "", presupuesto: "poquito", dia: "2026-12-25" }, a(JUE));
    expect(m).not.toHaveProperty("tarjeta");
    const vencido = (x, k, hora) => retosEnRutina([x], k, a(k, hora))[0].vencido;
    expect([vencido(m, "2026-12-25", 23), vencido(m, "2026-12-26", 1)]).toEqual([false, true]);
    expect(S.mision.detalles(m, JUE).join(" · ")).toBe("Mañana · tu misión · poquito");
    expect(["hoy", "manana", "este_fin"].map(c => moverDetalle(m, c, a("2026-12-28")).dia)).toEqual(["2026-12-28", "2026-12-29", "2027-01-02"]);
    expect(moverDetalle(m, "este_fin", a("2026-12-27")).dia).toBe("2026-12-27");
  });
});

describe("Semilla no.3", () => {
  const r = { pistas: [{ id: "concha", cajon: "menciono" }], regalo: "concha", dia: 4 };
  it("va de la portada al final y no toca acuerdos ni comparte nada", () => {
    let id = S.inicio; const camino = [];
    while (id) { camino.push(id); id = S.pantallas[id].siguiente; }
    expect(camino).toEqual(["portada", "pistas", "juego", "envuelve", "frenos", "cuando", "final"]);
    for (const k of ["acuerdo", "habito", "compartir", "mochi"]) expect(S).not.toHaveProperty(k);
    expect(S.reto.avisaPareja).toBeUndefined();
  });
  it("el resultado se puede guardar (sin undefined)", () => {
    for (const x of [r, {}]) expect(Object.values(S.resultado(x))).not.toContain(undefined);
    expect(S.resultado(r)).toMatchObject({ mision: "Darle su concha", pistas: [{ cajon: "menciono", texto: "Una concha" }] });
  });
  it("cada opción tiene su dibujo", () => {
    const cosas = [...P.cajones.flatMap(c => c.opciones), ...E.siempre, ...S.pantallas.juego.escenas.flatMap(e => e.opciones)];
    for (const o of cosas) expect(HAY_DIBUJO, o.label).toContain(o.dibujo);
    for (const o of S.pantallas.frenos.opciones) expect(ICONO[o.id], o.id).toBeTruthy();
  });
  it("las misiones de la versión anterior siguen encontrando su semilla", () => {
    const de = tipo => [...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].filter(s => s.reto?.tipo === tipo || s.mision?.tipo === tipo);
    expect(de("regalos")).toHaveLength(1);
    expect(de("regalos")[0].checkinRutina.si).toBeTruthy();
    expect([de("pistas"), de("detalle")]).toEqual([[S], [S]]);
  });
  it("cada noche abre el cajón que toca y no ofrece lo que ya guardó", () => {
    const reto = crearRetoDiario({ ...S.reto, datos: S.reto.datos() });
    expect(ideaDelDia(reto, JUE)).toBeTruthy();
    const p = pantallaDelDia(S.reto.pista, [{ id: "1", texto: "una flor" }], "lo que le gusta");
    expect(p.abierto).toBe("gustos");
    expect(p.cajones.find(c => c.id === "gustos").opciones.map(o => o.id)).toEqual(["playlist", "dulce"]);
    const html = renderToStaticMarkup(h(PistaDelDia, { config: S, reto, libreta: undefined, onGuardar() {}, onCerrar() {} }));
    expect(html).toContain("Hoy no noté nada");
    expect(html).not.toMatch(/undefined|NaN|\{pareja\}/);
  });
});
