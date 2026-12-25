import { describe, it, expect } from "vitest";
import { LECCION_PALABRAS as L } from "../lessons/leccion1.config";
import { conInicio, listonesColgados, alternarListon, colgarPropio, opcionesDePieza, fraseCompleta, armarFrase, frasesNuevas, retomarAnterior, ideaDelDia, tocaAvisar, MAX_LISTONES } from "./jacaranda";
import { enlaceWhatsApp } from "./whatsapp";
import { crearRetoDiario, actualizarRetoDiario, seguirRetoDiario, registrarDiario, retosEnRutina, puedeContinuar, siguientePantalla } from "./leccionFlow";

const P = L.pantallas;
const completas = {
  listones: ["cuida", "x1"], propios: [{ id: "x1", texto: "Sus chistes" }],
  frase: { inicio: "Me encanta", hace: "cuando me preparas café", siento: "porque siento que me cuidas" },
  nudos: ["pena"], momento: "despertar", canal: "persona",
};
const FRASE = "Me encanta cuando me preparas café porque siento que me cuidas";

describe("listones", () => {
  it("se cuelgan en orden, se quitan y hay un máximo", () => {
    let r = {};
    for (const id of ["risa", "escucha"]) r = { ...r, ...alternarListon(r, id) };
    expect(listonesColgados(P.listones, r).map(x => x.label)).toEqual(["Su risa", "Me escucha"]);
    r = { ...r, ...alternarListon(r, "risa") };
    expect(r.listones).toEqual(["escucha"]);
    const llenos = { listones: Array.from({ length: MAX_LISTONES }, (_, i) => `a${i}`) };
    expect(alternarListon(llenos, "risa")).toEqual({});
    expect(colgarPropio(P.listones, llenos, "Su voz")).toEqual({});
  });
  it("uno propio: limpio, sin repetir, y al quitarlo se va", () => {
    const r = colgarPropio(P.listones, {}, "  sus   chistes. ", "x1");
    expect(r).toEqual({ listones: ["x1"], propios: [{ id: "x1", texto: "Sus chistes" }] });
    expect(colgarPropio(P.listones, r, "SUS CHISTES")).toEqual({});
    expect(colgarPropio(P.listones, r, "su risa").listones).toEqual(["x1", "risa"]);
    expect(colgarPropio(P.listones, r, "   ")).toEqual({});
    expect(alternarListon(r, "x1")).toEqual({ listones: [], propios: [] });
  });
});

describe("la frase", () => {
  it("lo que escribe embona con las demás piezas", () => {
    expect(conInicio("Me abrazas. ", "cuando")).toBe("cuando me abrazas");
    expect(conInicio("Cuando me abrazas", "cuando")).toBe("cuando me abrazas");
    expect(conInicio("me gusta", "")).toBe("Me gusta");
    expect(conInicio("  ", "porque")).toBe("");
  });
  it("cada listón propone su propia pieza", () => {
    const hace = P.arma.piezas[1];
    for (const o of P.listones.opciones) expect(opcionesDePieza(hace, { listones: [o.id] })[0]).toBe(hace.deListones[o.id]);
    expect(opcionesDePieza(hace, {}).length).toBe(3);
  });
  it("todas las opciones empiezan como su pieza", () => {
    const [, hace, siento] = P.arma.piezas;
    [...hace.opciones, ...Object.values(hace.deListones)].forEach(t => expect(t).toMatch(/^cuando /));
    siento.opciones.forEach(t => expect(t).toMatch(/^porque /));
  });
  it("se arma solo con las tres piezas", () => {
    expect(fraseCompleta(P.arma, { frase: { inicio: "Me encanta" } })).toBe(false);
    expect(fraseCompleta(P.arma, completas)).toBe(true);
    expect(armarFrase(P.arma, completas)).toBe(FRASE);
  });
});

describe("recorrido", () => {
  it("las 7 pantallas en orden", () => {
    const orden = [L.inicio];
    while (orden.length < 20 && siguientePantalla(L, orden.at(-1), completas)) orden.push(siguientePantalla(L, orden.at(-1), completas));
    expect(orden).toEqual(["portada", "listones", "juego", "arma", "nudos", "momento", "final"]);
  });
  it("cada botón pide lo suyo", () => {
    for (const id of ["listones", "juego", "arma", "nudos", "momento"]) expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
    for (const id of ["portada", "listones", "arma", "nudos", "momento", "final"]) expect(puedeContinuar(P[id], { respuestas: completas }), id).toBe(true);
    expect(puedeContinuar(P.momento, { respuestas: { momento: "dormir" } })).toBe(false);
  });
  it("quien iba a media versión anterior conserva sus frases", () => {
    const r = retomarAnterior({ pantalla: "por_que", respuestas: { seLoDice: "no" }, frases: [{ id: "f1", texto: "Cómo me mira " }, { id: "f2", texto: " " }] });
    expect(listonesColgados(P.listones, r).map(x => x.label)).toEqual(["Cómo me mira"]);
    expect(retomarAnterior(undefined)).toEqual({});
    expect(retomarAnterior({ respuestas: { listones: ["risa"] }, frases: [{ id: "f", texto: "x" }] }).listones).toEqual(["risa"]);
  });
});

describe("resultado y misión", () => {
  const res = L.resultado(completas);
  it("guarda la frase y los listones, y todo va al frasquito sin repetir", () => {
    expect(res).toMatchObject({ frase: FRASE, listones: ["Me cuida", "Sus chistes"], nudos: ["pena"], momento: "despertar", canal: "persona" });
    const f = frasesNuevas([{ id: "z", texto: "me cuida" }], L.alFrasquito(res), 0);
    expect(f.map(x => x.texto)).toEqual([FRASE, "Sus chistes"]);
    expect(new Set(f.map(x => x.id)).size).toBe(2);
  });
  it("14 días completos desde mañana, y hoy ya se ve", () => {
    const ahora = new Date(2026, 11, 23, 22, 0).getTime();
    const reto = crearRetoDiario({ ...L.reto, datos: L.reto.datos(res), ahora });
    expect(reto).toMatchObject({ diario: true, tipo: "decir_bonito", momento: "despertar", canal: "persona", texto: "Decirle algo bonito" });
    const venc = d => retosEnRutina([reto], "x", d.getTime())[0].vencido;
    expect(venc(new Date(2026, 11, 23, 23))).toBe(false);
    expect(venc(new Date(2027, 0, 6, 23, 59))).toBe(false);
    expect(venc(new Date(2027, 0, 7, 0, 1))).toBe(true);
    const mas = seguirRetoDiario(registrarDiario(reto, "2027-01-02", { hecho: true }), new Date(2027, 0, 7, 9).getTime());
    expect(retosEnRutina([mas], "x", new Date(2027, 0, 20, 23).getTime())[0].vencido).toBe(false);
    expect(retosEnRutina([mas], "x", new Date(2027, 0, 21, 1).getTime())[0].vencido).toBe(true);
    expect(mas.registros["2027-01-02"]).toBeTruthy();
  });
  it("cada día una idea: primero la frase y luego por turnos", () => {
    const reto = { creadoEn: new Date(2026, 11, 23, 22).toISOString(), ideas: ["F", "a", "b"] };
    expect(["2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27"].map(f => ideaDelDia(reto, f))).toEqual(["F", "F", "a", "b", "F"]);
    expect(ideaDelDia({ creadoEn: reto.creadoEn }, "2026-12-24")).toBe("");
  });
  it("repetir la semilla actualiza la misma misión", () => {
    const a = registrarDiario(crearRetoDiario({ ...L.reto, datos: { momento: "dormir" }, ahora: 0 }), "1970-01-02", { hecho: true });
    const b = actualizarRetoDiario(a, { ...L.reto, datos: L.reto.datos(res), ahora: 5 * 864e5 });
    expect(b.id).toBe(a.id);
    expect(b.momento).toBe("despertar");
    expect(b.registros).toEqual(a.registros);
    expect(b.fechaLimite > a.fechaLimite).toBe(true);
  });
  it("avisa a la pareja máximo una vez por semana", () => {
    expect(tocaAvisar({}, "2026-12-24")).toBe(true);
    expect(tocaAvisar({ avisadoEn: "2026-12-24" }, "2026-12-30")).toBe(false);
    expect(tocaAvisar({ avisadoEn: "2026-12-24" }, "2026-12-31")).toBe(true);
  });
});

describe("mandarla por WhatsApp al terminar", () => {
  it("lleva solo la frase, con acentos y signos intactos", () => {
    expect(P.final.mandar.texto(completas)).toBe(FRASE);
    const url = new URL(enlaceWhatsApp("¿Café & pan? Sí, 100%"));
    expect(url.origin).toBe("https://wa.me");
    expect(url.searchParams.get("text")).toBe("¿Café & pan? Sí, 100%");
  });
  it("antes invita a mandarla; después ya habla de la rutina", () => {
    expect(P.final.subtitulo(completas)).toContain("¿Se la mandas a {pareja}?");
    expect(P.final.subtitulo({ ...completas, mandada: true })).toContain("mañana al despertar");
  });
});
