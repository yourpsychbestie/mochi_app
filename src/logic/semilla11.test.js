import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_ACT as S, VALORES, valoresDeMision, misionesAct, DEFUSION_CAMPOS } from "../lessons/semilla11.config";
import { configPractica } from "../lessons/componentes/SemillaCompletada";
import { respuestasCompartibles, puedeContinuar, crearRetoRutina, suyaVisible, siguientePantalla, textoReto, sinCamposLocales, valor } from "./leccionFlow";
import { sinQueInicial, fraseDefusion, bajo, textoDefusion, guardarDefusion, leerDefusion, borrarDefusion } from "./defusion";
import { TODO_TEXTO } from "../lessons/textos";

const P = S.pantallas;
const memoria = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, m }; };

describe("Semilla no.11 conectada al Camino", () => {
  it("ocupa la parada vieja de ACT", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("acceptance_commitment")).toBe(S);
    expect(TODAS_SEMILLAS.filter(s => s.reto?.tipo === "act")).toEqual([S]);
  });
  it("todas las pantallas existen y son 6 pasos (la lectura y la misión no cuentan)", () => {
    for (const p of Object.values(P)) if (typeof p.siguiente === "string") expect(P[p.siguiente]).toBeTruthy();
    expect([...new Set(Object.values(P).map(p => p.paso).filter(Boolean))]).toEqual([1, 2, 3, 4, 5, 6]);
    expect(P.lectura.paso).toBeUndefined();
    expect(P.mision.paso).toBeUndefined();
  });
  it("sin textos pendientes y sin cursivas", () => {
    const todo = JSON.stringify([S, misionesAct({ valores: ["humor", "lealtad"] })]);
    expect(todo).not.toContain(TODO_TEXTO);
    expect(todo).not.toMatch(/italic|<i>|<em>/);
  });
  it("la lección tiene los 6 bloques en orden", () => {
    expect(P.lectura.tarjetas.map(t => t.titulo)).toEqual([
      "🌊 Aceptación y Compromiso", "🌊 Luchar contra la marea", "💭 Defusión cognitiva", "🎯 Valores y metas", "⏳ El ejercicio de los 5 años", "🤔 REFLEXIONEN JUNTOS",
    ]);
    expect(P.lectura.tarjetas[0].autor).toBe("ACT · Terapia de Aceptación y Compromiso");
  });
});

describe("Semilla no.11 · privacidad", () => {
  it("solo comparte los valores de la brújula", () => {
    const r = S.resultado({ pelota: "hecho", emocion: "celos", valores: ["carino", "humor"], cincoAnos: { texto: "Alguien que escucha" }, metaValor: { terminado: true } });
    expect(respuestasCompartibles(S, r)).toEqual({ valores: ["carino", "humor"] });
    expect(r).toMatchObject({ pelota: "hecho", emocion: "celos", cincoAnos: "Alguien que escucha", metaValor: { terminado: true } });
  });
  it("la defusión nunca va a la cuenta: ni en el avance ni en el resultado", () => {
    const r = { defusionPensamiento: { texto: "que no me quiere" }, defusionAntes: 4, defusionDespues: 2, emocion: "miedo" };
    expect(Object.keys(sinCamposLocales(r, S.soloLocal))).toEqual(["emocion"]);
    expect(JSON.stringify(S.resultado(r))).not.toMatch(/no me quiere|defusion/);
    for (const c of DEFUSION_CAMPOS) expect(S.soloLocal).toContain(c);
  });
  it("todo saltado: sin undefined", () => {
    const v = S.resultado({ pelota: "saltado", emocion: "prefiero_no", valores: null, cincoAnos: null });
    expect(JSON.parse(JSON.stringify(v))).toEqual(v);
    expect(v).toMatchObject({ pelota: "saltado", emocion: "prefiero_no", valores: null, cincoAnos: null });
  });
  it("'Otra' guarda su texto; las demás no", () => {
    expect(S.resultado({ emocion: "otra", otraEmocion: " Frustración " }).otraEmocion).toBe("Frustración");
    expect(S.resultado({ emocion: "enojo", otraEmocion: "x" })).not.toHaveProperty("otraEmocion");
  });
  it("los valores de la pareja se ven solo si los dos contestaron", () => {
    expect(suyaVisible(P.brujula, {}, { valores: ["humor"] })).toBe(null);
    expect(suyaVisible(P.brujula, { valores: ["carino"] }, { valores: ["humor"] })).toEqual(["humor"]);
  });
  it("las preguntas personales se pueden saltar", () => {
    for (const id of ["pelota", "pensamiento", "brujula", "cincoAnos"]) expect(P[id].saltar).toBe("Saltar");
    expect(P.emocion.opciones.map(o => o.id)).toContain("prefiero_no");
  });
});

describe("Semilla no.11 · pasos", () => {
  it("la pelota: se sigue al terminarla y al saltar guarda 'saltado'", () => {
    expect(puedeContinuar(P.pelota, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.pelota, { respuestas: { pelota: "hecho" } })).toBe(true);
    expect(P.pelota.valorSaltar).toBe("saltado");
    expect(P.pelota.segundos).toBe(5);
  });
  it("si salta el pensamiento pasa directo al paso 4", () => {
    expect(siguientePantalla(S, "pensamiento", { defusionPensamiento: null })).toBe("metaValor");
    expect(siguientePantalla(S, "pensamiento", { defusionPensamiento: { texto: "  " } })).toBe("metaValor");
    expect(siguientePantalla(S, "pensamiento", { defusionPensamiento: { texto: "no me quiere" } })).toBe("jala_antes");
  });
  it("quita el 'que' repetido y arma la frase", () => {
    expect(sinQueInicial("que mi pareja no me quiere")).toBe("mi pareja no me quiere");
    expect(sinQueInicial("  Que mi pareja…")).toBe("mi pareja…");
    expect(sinQueInicial("quedarme sola")).toBe("quedarme sola");
    const e = valor(P.jala_despues.encabezado, { defusionPensamiento: { texto: "que mi pareja no me quiere" } });
    expect(e.grande).toBe("Estoy teniendo el pensamiento de que mi pareja no me quiere");
    expect(e.debajo).toBe("Léelo despacio, en voz alta o en tu mente.");
  });
  it("la tarjeta dice si bajó o no", () => {
    expect(bajo(4, 2)).toBe(true);
    expect(bajo(3, 3)).toBe(false);
    expect(valor(P.jala_despues.retro, { defusionAntes: 4, defusionDespues: 2 }).texto).toBe("Esa pequeña frase crea distancia.");
    expect(valor(P.jala_despues.retro, { defusionAntes: 2, defusionDespues: 4 }).texto).toBe("A veces cuesta. Practicarlo lo hace más fácil.");
  });
  it("la defusión se guarda solo en este teléfono y solo la última vez", () => {
    const m = memoria();
    guardarDefusion("ana@x.mx", { pensamiento: "uno", antes: 5, despues: 3 }, Date.UTC(2026, 11, 16), m);
    guardarDefusion("ana@x.mx", { pensamiento: "dos", antes: 4, despues: 4 }, Date.UTC(2026, 11, 17), m);
    expect(leerDefusion("ana@x.mx", m)).toEqual({ pensamiento: "dos", antes: 4, despues: 4, fecha: "2026-12-17T00:00:00.000Z" });
    expect(Object.keys(m.m)).toHaveLength(1);
    expect(leerDefusion("otra@x.mx", m)).toBe(null);
    borrarDefusion("ana@x.mx", m);
    expect(leerDefusion("ana@x.mx", m)).toBe(null);
  });
  it("al continuar la defusión, la guarda en el teléfono", () => {
    const m = memoria();
    const antes = globalThis.localStorage;
    globalThis.localStorage = m;
    try {
      P.jala_despues.alContinuar({ defusionPensamiento: { texto: " no me quiere " }, defusionAntes: 5, defusionDespues: 2 }, { claveLocal: "yo" });
      expect(leerDefusion("yo", m)).toMatchObject({ pensamiento: "no me quiere", antes: 5, despues: 2 });
    } finally { globalThis.localStorage = antes; }
  });
  it("meta o valor: 3 metas y 2 valores, con la explicación al equivocarse", () => {
    expect(P.metaValor.tarjetas.filter(t => t.caja === "meta")).toHaveLength(3);
    expect(P.metaValor.tarjetas.filter(t => t.caja === "valor")).toHaveLength(2);
    for (const t of P.metaValor.tarjetas) expect(t.equivocada).toBe(t.caja === "meta" ? "Depende del otro." : "Depende de ti.");
  });
  it("brújula: máximo 3 de 10 valores", () => {
    expect(P.brujula.max).toBe(3);
    expect(P.brujula.opciones).toHaveLength(10);
  });
  it("practicar la defusión: las mismas 3 pantallas, sin 'Saltar', y la última termina", () => {
    const c = configPractica(S);
    expect(c.inicio).toBe("pensamiento");
    expect(Object.keys(c.pantallas)).toEqual(["pensamiento", "jala_antes", "jala_despues"]);
    expect(Object.values(c.pantallas).some(p => p.saltar)).toBe(false);
    expect(c.pantallas.jala_despues.fin).toBe(true);
    expect(c.resultado()).toBe(null);
    expect(textoDefusion({ texto: "x" })).toBe("x");
  });
});

describe("Semilla no.11 · misiones", () => {
  const ids = v => valoresDeMision(v);
  it("las de los 2 primeros valores elegidos", () => {
    expect(ids(["humor", "lealtad", "ternura"])).toEqual(["humor", "lealtad"]);
  });
  it("con 1 valor: Paciencia, o Cariño si ya eligió Paciencia", () => {
    expect(ids(["humor"])).toEqual(["humor", "paciencia"]);
    expect(ids(["paciencia"])).toEqual(["paciencia", "carino"]);
  });
  it("sin valores: Paciencia y Cariño", () => {
    expect(ids(null)).toEqual(["paciencia", "carino"]);
    expect(ids([])).toEqual(["paciencia", "carino"]);
  });
  it("cada misión dice de qué valor sale; la acción propia va al final", () => {
    const m = misionesAct({ valores: ["paciencia"] });
    expect(m.map(o => o.etiqueta)).toEqual(["Desde la paciencia", "Desde el cariño", undefined]);
    expect(m[0]).toMatchObject({ label: "Esperar a que termine de hablar antes de contestar", detalle: '"Respira y escucha hasta el final."' });
    expect(m[2]).toMatchObject({ id: "propia", label: "Una acción que cuesta", abreCampo: true });
    expect(VALORES.every(v => v.desde && v.mision && v.ejemplo)).toBe(true);
  });
  it("el reto va a la rutina personal con su valor y su acción propia", () => {
    const [valorOp, , propia] = misionesAct({ valores: ["humor"] });
    const a = crearRetoRutina({ tipo: S.reto.tipo, campoTexto: S.reto.campoTexto, texto: valorOp.label, cuando: "hoy", extra: S.reto.extra(valorOp, {}), vence: S.reto.vence });
    expect(a).toMatchObject({ tipo: "act", valor: "humor", accion: "Hacerle reír cuando tenga un día pesado", cuando: "hoy", estado: "pendiente" });
    expect(a).not.toHaveProperty("accionPropia");
    const b = crearRetoRutina({ tipo: "act", campoTexto: "accion", texto: propia.label, cuando: "esta_semana", extra: S.reto.extra(propia, { accionPropia: " Pedirle perdón " }), vence: S.reto.vence });
    expect(b).toMatchObject({ valor: null, accion: "Una acción que cuesta", accionPropia: "Pedirle perdón" });
    expect(textoReto(b)).toBe("Pedirle perdón");
    expect(textoReto(a)).toBe("Hacerle reír cuando tenga un día pesado");
  });
  it("'Agregar a mi rutina' pide misión y cuándo", () => {
    expect(puedeContinuar(P.mision, { eleccion: { accion: "valor_humor" } })).toBe(false);
    expect(puedeContinuar(P.mision, { eleccion: { accion: "valor_humor", cuando: "hoy" } })).toBe(true);
    expect(P.mision.grupos[0].opciones.map(o => o.label)).toEqual(["Hoy", "Este finde", "Esta semana"]);
  });
});
