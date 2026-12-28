import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { SEMILLA_OFERTAS as S } from "../lessons/semilla7.config";
import { OFERTAS_ANTERIOR } from "../lessons/semilla7Anterior.config";
import { SEMILLAS_SUELTAS, TODAS_SEMILLAS, SEMILLAS_RETIRADAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import LessonFlow from "../lessons/LessonFlow";
import { mundoDe, piezaDe } from "../lessons/mundos";
import { descubrir, porDescubrir, estadoNido, contestar, siguienteGolondrina, alternarLlamadito, escribirLlamadito, llamaditosDe, avisoArmado } from "./golondrinas";
import { puedeContinuar, siguientePantalla, respuestasCompartibles, valor, textoBoton } from "./leccionFlow";
import { crearHabitoSemilla } from "./raices";
import { RAICES_TEXTO_MAX, RAICES_CUSTOM_ICONS } from "../content/raices";

const P = S.pantallas, N = P.nido, L = P.llamaditos;
const listo = { descubiertas: ["meme", "pesado", "comiste"], comoHagoOfertas: ["memes", "otra"], otraOferta: " Le canto ", avisoQue: "junta", avisoCuando: "diez", habito: "voltear", momentoHabito: "llegar" };
const jugar = (r, id) => ({ ...r, ...contestar(N, r, id) });
const seguir = r => ({ ...r, ...siguienteGolondrina(N, r) });

describe("recorrido", () => {
  it("son 7 pantallas en orden, en la misma parada del Camino", () => {
    const orden = [S.inicio];
    while (siguientePantalla(S, orden.at(-1), listo)) orden.push(siguientePantalla(S, orden.at(-1), listo));
    expect(orden).toEqual(["portada", "descubrir", "nido", "llamaditos", "aviso", "habito", "final"]);
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("bids_connection")).toBe(S);
    expect(S.bambu).toBe(20);
  });
  it("el botón se prende hasta que hay respuesta", () => {
    for (const id of ["descubrir", "nido", "llamaditos", "aviso", "habito"]) expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
    for (const id of ["descubrir", "llamaditos", "aviso", "habito"]) expect(puedeContinuar(P[id], { respuestas: listo }), id).toBe(true);
    expect(puedeContinuar(P.aviso, { respuestas: { avisoQue: "junta" } })).toBe(false);
    expect(puedeContinuar(P.habito, { respuestas: { habito: "voltear" } })).toBe(false);
  });
});

describe("descubrir", () => {
  it("el botón cuenta lo que falta y tocar dos veces la misma no cuenta doble", () => {
    let r = {};
    expect(valor(P.descubrir.boton, r)).toBe("Te faltan 3 por descubrir");
    r = descubrir(descubrir(r, "meme"), "meme");
    expect(porDescubrir(P.descubrir, r)).toBe(2);
    r = descubrir(r, "pesado");
    expect(valor(P.descubrir.boton, r)).toBe("Te falta 1 por descubrir");
    expect(valor(P.descubrir.boton, descubrir(r, "comiste"))).toBe("Llenar el nido");
  });
});

describe("llenar el nido", () => {
  it("son 5, y en cada una voltear y avisar cuentan igual", () => {
    expect(N.golondrinas).toHaveLength(5);
    for (const g of N.golondrinas) {
      expect(g.opciones.filter(o => o.alNido), g.id).toHaveLength(2);
      for (const o of g.opciones) expect(o.retro.startsWith(o.alNido ? "¡Al nido!" : "Se fue volando"), `${g.id} ${o.id}`).toBe(true);
    }
  });
  it("la que no se atiende vuelve a pasar al final", () => {
    let r = seguir(jugar({}, "aja"));
    expect(estadoNido(N, r)).toMatchObject({ dentro: [], vuelta: 1, elegida: null });
    expect(estadoNido(N, r).cola).toEqual(["pesado", "comiste", "cielo", "suspiro", "meme"]);
  });
  it("puede cambiar de respuesta antes de seguir, sin contar doble", () => {
    let r = jugar({}, "ver");
    expect(estadoNido(N, r).dentro).toEqual(["meme"]);
    r = jugar(r, "cinco");
    expect(estadoNido(N, r).dentro).toEqual(["meme"]);
    expect(estadoNido(N, jugar(r, "aja")).dentro).toEqual([]);
  });
  it("sin contestar no avanza; al llenarse pasa a la siguiente pantalla y al regresar sigue lleno", () => {
    expect(siguienteGolondrina(N, {})).toBeNull();
    let r = {}, pasos = 0;
    while (!estadoNido(N, r).lleno) {
      const { golondrina } = estadoNido(N, r);
      r = seguir(jugar(r, golondrina.opciones.find(o => o.alNido).id));
      if (++pasos > 5) throw new Error("no termina");
    }
    expect(estadoNido(N, r).dentro).toHaveLength(5);
    expect(N.avanzar(r)).toBeNull();
    expect(puedeContinuar(N, { respuestas: r })).toBe(true);
    expect(valor(N.boton, r)).toBe("¡Nido lleno! Seguir");
  });
});

describe("sus llamaditos", () => {
  it("máximo 3, y «otra» se escribe y se quita", () => {
    let r = { comoHagoOfertas: ["memes", "bromas"] };
    r = { ...r, ...escribirLlamadito(L, r, "  le   canto ") };
    expect(r).toEqual({ comoHagoOfertas: ["memes", "bromas", "otra"], otraOferta: "Le canto" });
    expect(alternarLlamadito(L, r, "suspiro")).toEqual({});
    expect(alternarLlamadito(L, r, "otra")).toEqual({ comoHagoOfertas: ["memes", "bromas"], otraOferta: "" });
    expect(escribirLlamadito(L, {}, "  ")).toEqual({});
    expect(escribirLlamadito(L, { comoHagoOfertas: ["memes", "bromas", "suspiro"] }, "x")).toEqual({});
  });
  it("dibuja también los de quien terminó la versión anterior", () => {
    expect(llamaditosDe(L, { comoHagoOfertas: ["abrazo", "memes", "otra"], otraOferta: "Bailo" }).map(x => x.label)).toEqual(["Abrazo o toco", "Mando memes", "Bailo"]);
    expect(llamaditosDe(L, { comoHagoOfertas: ["otra", "zzz"] })).toEqual([]);
    expect(llamaditosDe(L, null)).toEqual([]);
  });
});

describe("resultados", () => {
  it("a la pareja solo le llegan los llamaditos", () => {
    expect(respuestasCompartibles(S, S.resultado(listo))).toEqual({ comoHagoOfertas: ["memes", "otra"], otraOferta: "Le canto" });
    expect(respuestasCompartibles(S, S.resultado({ ...listo, comoHagoOfertas: ["memes"] }))).toEqual({ comoHagoOfertas: ["memes"] });
    expect(L.nota).toMatch(/verá/);
  });
  it("sin undefined (Firestore los rechaza)", () => {
    for (const r of [{}, listo]) expect(Object.values(S.resultado(r))).not.toContain(undefined);
  });
  it("el hábito va a la rutina Yo, 14 días, y nunca a acuerdos", () => {
    const de = r => S.habitoYo(S.resultado(r));
    expect(crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: de(listo) }, "2026-12-24"))
      .toMatchObject({ id: "s_semilla7", texto: "Voltear cuando me hable", detalle: "Al llegar a casa", para: "yo", hasta: "2027-01-07", sinAcuerdo: true });
    expect(de({})).toBeNull();
    for (const k of ["acuerdo", "habito", "reto"]) expect(S[k], k).toBeUndefined();
    for (const x of P.habito.habitos) {
      expect(x.label.length).toBeLessThanOrEqual(RAICES_TEXTO_MAX);
      expect(RAICES_CUSTOM_ICONS).toContain(x.icon);
    }
  });
});

describe("quien venía de la versión anterior", () => {
  const nada = () => {};
  const viejo = { pantalla: "voltea", historial: ["lectura", "clasificar", "ofertas"], respuestas: { lecturaIdx: 5, clasificar: { terminado: true }, comoHagoOfertas: ["memes", "abrazo", "otra"], otraOferta: "" } };
  it("empieza en la portada y conserva lo que sigue existiendo", () => {
    expect(S.retomar(viejo)).toEqual({ comoHagoOfertas: ["memes"], otraOferta: "" });
    expect(S.retomar(null)).toEqual({});
    for (const id of Object.keys(OFERTAS_ANTERIOR.pantallas)) expect(P[id], id).toBeUndefined();
    expect(renderToStaticMarkup(h(LessonFlow, { config: S, guardado: viejo, onGuardarProgreso: nada, onCerrar: nada }))).toContain("Notar cuando tu pareja te busca y responderle."); // la portada empieza por el objetivo
  });
  it("sus misiones siguen teniendo su check-in", () => {
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "ofertas")).toBe(OFERTAS_ANTERIOR);
  });
});

describe("se dibuja", () => {
  const nada = () => {};
  it("cada pantalla, con respuestas y sin ellas, con nombre y sin él", () => {
    const jugando = { ...listo, ...jugar(seguir(jugar({}, "ver")), "peor") };
    for (const respuestas of [listo, jugando, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(P)) {
      expect(piezaDe(S, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(textoBoton(p, respuestas));
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("terminada: los llamaditos de la pareja salen hasta que terminan los dos, y el hábito nunca", () => {
    const { Completada } = mundoDe(S);
    const mia = S.resultado(listo), suya = { comoHagoOfertas: ["suspiro", "abrazo"], escuchado: { texto: "cuando le conté", compartido: true } };
    const ver = (abierto, x = suya) => renderToStaticMarkup(h(Completada, { config: S, mias: mia, mochi: { mia, suya: x, abierto }, nombrePareja: "Dani", onCerrar: nada }));
    expect(ver(false)).toContain("cuando Dani termine");
    expect(ver(false)).toContain("Le canto");
    expect(ver(false)).not.toMatch(/Suspiro|Abrazo/);
    for (const t of ["Así te busca Dani", "Suspiro fuerte", "Abrazo o toco", "cuando le conté"]) expect(ver(true)).toContain(t);
    expect(ver(true, { comoHagoOfertas: [] })).toContain("No eligió ninguno");
    for (const x of [true, false]) expect(ver(x)).not.toMatch(/Voltear cuando me hable|En junta|undefined|\{pareja\}/);
  });
});
