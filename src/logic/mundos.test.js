import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { SEMILLA_13 as S } from "../lessons/semilla13.config";
import { LECCION_PALABRAS as S1 } from "../lessons/leccion1.config";
import { SEMILLA_TIEMPO as S2 } from "../lessons/semilla2.config";
import { SEMILLA_REGALOS as S3 } from "../lessons/semilla3.config";
import { SEMILLA_SERVICIO as S4 } from "../lessons/semilla4.config";
import { SEMILLA_CONTACTO as S5 } from "../lessons/semilla5.config";
import { SEMILLA_APEGO as S6 } from "../lessons/semilla6.config";
import { SEMILLA_BANCO as S8 } from "../lessons/semilla8.config";
import { SEMILLA_REGLA as S9 } from "../lessons/semilla9.config";
import SemillaCompletada, { configArmar } from "../lessons/componentes/SemillaCompletada";
import LessonFlow from "../lessons/LessonFlow";
import { mundoDe, piezaDe } from "../lessons/mundos";
import { DIBUJOS } from "../lessons/mundos/cocina/piezas";
import { sinEmoji, lineasHojita } from "../logic/mundos";

const P = S.pantallas;

describe("mundos de las semillas", () => {
  it("solo las Semillas no.1, no.2, no.3, no.4, no.5, no.6, no.8, no.9 y no.13 tienen mundo; las demás se dibujan como siempre", () => {
    for (const s of TODAS_SEMILLAS.filter(x => x !== S && x !== S1 && x !== S2 && x !== S3 && x !== S4 && x !== S5 && x !== S6 && x !== S8 && x !== S9)) {
      expect(mundoDe(s)).toBeNull();
      for (const p of Object.values(s.pantallas)) expect(piezaDe(s, p)).toBeNull();
    }
    expect(mundoDe(S)).toBeTruthy();
  });
  it("toda la Semilla no.1 pasa en la jacaranda y cada pantalla se dibuja", () => {
    const r = { listones: ["risa", "x1"], propios: [{ id: "x1", texto: "Sus chistes" }], frase: { inicio: "Me encanta", hace: "cuando te ríes conmigo", siento: "porque me da calma" },
      nudos: ["pena"], momento: "dormir", canal: "nota", juego: { idx: 0, respuestas: { especifico: "a" } } };
    const nada = () => {};
    for (const [pantalla, p] of Object.entries(S1.pantallas)) {
      expect(piezaDe(S1, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S1, guardado: { pantalla, respuestas: r }, nombrePareja: "Dani", onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.boton);
      expect(html, pantalla).not.toMatch(/undefined|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.2 pasa en el fuerte y cada pantalla se dibuja", () => {
    const r = { cojines: ["platicar", "x1"], propios: [{ id: "x1", texto: "Armar legos" }], dormidos: ["rosa"], freno: "cansancio", que: "platicar", cuando: "cenar", juego: { idx: 0, respuestas: { cel: "a" } } };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const [pantalla, p] of Object.entries(S2.pantallas)) {
      expect(piezaDe(S2, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S2, guardado: { pantalla, respuestas }, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.boton);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.3 pasa en la cómoda y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { cajon: "gustos", pistas: [{ id: "concha", cajon: "menciono" }, { id: "x1", cajon: "gustos", texto: "Sus tenis" }, { id: "viaje", cajon: "recuerdos" }], juego: { idx: 0, respuestas: { atencion: "a" } },
      regalo: "x1", papel: "lila", frenos: ["dinero"], presupuesto: "nada", dia: 4 };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S3.pantallas)) {
      expect(piezaDe(S3, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S3, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.boton);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.4 pasa en la casita y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { ayudas: ["cocinar", "limpiar", "x1"], ayudasPropias: [{ id: "x1", texto: "Sacar al perro" }], carga: ["no_se"], volteadas: ["cita"], enLaCabeza: "pareja", reparto: -2, deseo: "soltar", cuando: "cenar", encargo: "pasar", conPareja: true };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S4.pantallas)) {
      expect(piezaDe(S4, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S4, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.boton);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.5 pasa en la cobija y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { contactoFavorito: ["abrazos", "mano", "cerca"], momentos: { idx: 2, respuestas: { despertar: "una" } }, frasePregunta: "cerquita", fraseNo: "gracias", fraseRecibir: "espacio", comoSeSiente: "quisiera_menos", gesto: "mano_caminar", momentoGesto: "llegar" };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S5.pantallas)) {
      expect(piezaDe(S5, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S5, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.boton);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("Semilla no.5 terminada: las respuestas de la pareja solo salen cuando terminan los dos, y lo privado nunca", () => {
    const { Completada } = mundoDe(S5);
    const mia = { contactoFavorito: ["abrazos"], momentosDisfruta: ["despertar"], comoSeSiente: "quisiera_menos", gesto: { texto: "Respetar su ratito de espacio" } };
    const suya = { contactoFavorito: ["abrazos", "pelo"], momentosEspacio: ["abruma", "otro"], espacioOtro: "Al manejar" }; // terminó la versión anterior
    const ver = abierto => renderToStaticMarkup(h(Completada, { config: S5, mias: mia, mochi: { mia, suya, abierto }, nombrePareja: "Dani", onCerrar() {} }));
    expect(ver(false)).toContain("Se abre para los dos cuando Dani termine");
    expect(ver(false)).not.toMatch(/Caricias|Al manejar/);
    for (const t of ["Les gusta a los dos", "La cobija de Dani", "Caricias en el pelo", "Cuando algo me abruma · Al manejar"]) expect(ver(true)).toContain(t);
    for (const x of [true, false]) expect(ver(x)).not.toMatch(/Quisiera|Respetar|undefined/);
  });
  it("toda la Semilla no.6 pasa en el puente y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const orden = S6.pantallas.rio.escenas.map(e => e.id);
    const r = { alarma: ["preocupo", "reviso"], rio: { idx: 9, respuestas: Object.fromEntries(orden.map(id => [id, id[0] === "a" ? 5 : 1])) }, juego: { idx: 1, respuestas: { haz: "igual", ahorita: "castigo" } }, meAyuda: ["abrace", "escuche", "pregunte"], gesto: "lugar_seguro", momentoGesto: "noche" };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S6.pantallas)) {
      expect(piezaDe(S6, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S6, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.titulo);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\{cosas\}|\[object|TODO|italic/);
    }
  });
  it("Semilla no.6 terminada: las tablas de la pareja solo salen cuando terminan los dos, y el resultado nunca", () => {
    const { Completada } = mundoDe(S6);
    const mia = { meAyuda: ["abrace"], resultado: "busca", gesto: "nombrar" };
    const suya = { meAyuda: ["rato_solas"], baile: "depende" }; // terminó la versión anterior
    const ver = abierto => renderToStaticMarkup(h(Completada, { config: S6, mias: mia, mochi: { mia, suya, abierto }, nombrePareja: "Dani", onCerrar() {} }));
    expect(ver(false)).toContain("Falta el puente de Dani");
    expect(ver(false)).not.toContain("Un rato a solas");
    for (const t of ["Sus dos puentes", "Un rato a solas", "Un abrazo"]) expect(ver(true)).toContain(t);
    for (const x of [true, false]) expect(ver(x)).not.toMatch(/Tiendes|undefined/);
  });
  it("Semilla no.1: sin nombre dice «tu pareja»; el avance de la versión anterior abre en la portada", () => {
    const abrir = x => renderToStaticMarkup(h(LessonFlow, { config: S1, onGuardarProgreso() {}, onCerrar() {}, ...x }));
    for (const nombrePareja of [undefined, "", "Persona B"]) expect(abrir({ nombrePareja, guardado: { pantalla: "listones" } })).toContain("¿Qué te encanta de tu pareja?");
    expect(abrir({ guardado: { pantalla: "por_que", respuestas: { seLoDice: "no", motivos: [] }, frases: [{ id: "a", texto: "x" }] } })).toContain("La jacaranda de los deseos");
  });
  it("cada pieza que pide la config existe", () => {
    const pedidas = Object.values(P).filter(p => p.pieza);
    expect(pedidas).toContain(P.lectura);
    expect(pedidas).toContain(P.c_siento);
    for (const p of pedidas) expect(piezaDe(S, p)).toBeTruthy();
  });
  it("toda la Semilla no.13 pasa en la cocina, también al armar otro mensaje", () => {
    for (const [id, p] of Object.entries(P)) expect(piezaDe(S, p), id).toBeTruthy();
    const c = configArmar(S);
    for (const [id, p] of Object.entries(c.pantallas)) expect(piezaDe(c, p), id).toBeTruthy();
  });
  it("cada caja de los juegos tiene su dibujo", () => {
    for (const id of ["observacion", "sentimiento", "peticion"]) {
      const dibujos = P[id].cajas.map(c => c.dibujo);
      expect(new Set(dibujos).size).toBe(2);
      for (const d of dibujos) expect(DIBUJOS[d], d).toBeTruthy();
    }
  });
  it("«Armar otro mensaje» conserva el mundo y la hojita", () => {
    const c = configArmar(S);
    expect(mundoDe(c)).toBe(mundoDe(S));
    expect(c.hojita).toBe(S.hojita);
  });
});

describe("lectura de la cocina", () => {
  it("siguen siendo 7 tarjetas y los pedacitos dicen lo mismo que la lección, en orden", () => {
    expect(P.lectura.tarjetas).toHaveLength(7);
    for (const t of P.lectura.tarjetas) {
      let resto = t.texto, desde = 0;
      for (const x of t.partes.flatMap(x => (typeof x === "string" ? [x] : x.t ? [x.t] : [x.antes, x.despues]))) {
        const i = t.texto.indexOf(x, desde);
        expect(i, `"${x}" en ${t.titulo}`).toBeGreaterThanOrEqual(0);
        desde = i + x.length;
        resto = resto.replace(x, "");
      }
      // Lo único que queda fuera son los conectores, que se ven como etiquetas al voltear
      expect(resto.replace(/En lugar de|prueba con|puede significar que/g, "").replace(/[\s.,"]/g, "")).toBe("");
    }
  });
  it("quita el emoji del título solo al dibujarlo", () => {
    expect(sinEmoji("👁️ Observar sin evaluar")).toBe("Observar sin evaluar");
    expect(sinEmoji("🙏 Pedir algo concreto")).toBe("Pedir algo concreto");
    expect(sinEmoji("¿Y ahora?")).toBe("¿Y ahora?");
    for (const t of P.lectura.tarjetas) expect(sinEmoji(t.titulo)).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

describe("hojita «Mi mensaje»", () => {
  it("se llena conforme contesta", () => {
    expect(lineasHojita({}, "sentimiento").map(l => [l.texto, l.estado])).toEqual([
      ["Lo que pasó", "falta"], ["Cómo me siento", "actual"], ["Lo que necesito", "falta"], ["Lo que pido", "falta"]]);
    const l = lineasHojita(S.hojita({ cPaso: { texto: "Los platos" }, cSiento: "frustración" }), "sentimiento");
    expect(l.map(x => [x.texto, x.estado])).toEqual([
      ["Lo que pasó", "listo"], ["Siento frustración", "actual"], ["Lo que necesito", "falta"], ["Lo que pido", "falta"]]);
  });
  it("con «Otro» usa lo que escribió", () => {
    expect(lineasHojita(S.hojita({ cSiento: "otro", cSientoOtro: "nostalgia" }), "sentimiento")[1].texto).toBe("Siento nostalgia");
  });
});

describe("respuesta compartida y «Mis mensajes» en la cocina", () => {
  const nada = () => {};
  const mias = { meCuesta: "sentir", mensajes: [{ id: "a", frase: "Ayer llegaste tarde.", fecha: "2026-12-20T10:00:00.000Z", dicho: false }] };
  const alVolver = (abierto, suya = { meCuesta: "pedir" }, yo = mias) => renderToStaticMarkup(h(SemillaCompletada, {
    config: S, mias: yo, mochi: { mia: yo, suya, abierto }, nombreYo: "Ana", nombrePareja: "Dani", onActualizar: nada, onCerrar: nada }));

  it("mientras falta su pareja no se ve nada de lo que contestó", () => {
    const t = alVolver(false);
    expect(t).toContain("mundo-cocina");
    expect(t).toContain("Esperando a Dani");
    expect(t).not.toContain("Pedir algo concreto");
    expect(t).toContain("Decir lo que siento");
    expect(t).toContain("Ayer llegaste tarde.");
    expect(t).toContain("Armar otro mensaje");
  });
  it("cuando los dos terminan se ven las dos respuestas", () => {
    const t = alVolver(true);
    expect(t).toContain("A Dani le cuesta más…");
    expect(t).toContain("Pedir algo concreto");
    expect(t).toContain("Decir lo que siento");
    expect(t).not.toContain("Esperando a");
  });
  it("si alguien saltó la pregunta, no se rompe", () => {
    expect(alVolver(true, { meCuesta: null })).not.toContain("A Dani le cuesta más…");
    expect(alVolver(true, { meCuesta: "pedir" }, { meCuesta: null })).toContain("Pedir algo concreto");
    expect(alVolver(false, null, { meCuesta: null })).toContain("Armar otro mensaje");
  });
  it("dentro de la semilla, las dos ollitas salen solo cuando ya se juntaron", () => {
    const paso = respuestas => renderToStaticMarkup(h(LessonFlow, { config: S, guardado: { pantalla: "cuesta", respuestas }, suyas: { meCuesta: "pedir" }, nombreYo: "Ana", nombrePareja: "Dani", onGuardarProgreso: nada }));
    expect(paso({ meCuesta: "sentir" })).not.toContain("A Dani le cuesta más…");
    const t = paso({ meCuesta: "sentir", juntas: { cuesta: true } });
    expect(t).toContain("mundo-cocina");
    expect(t).toContain("A Dani le cuesta más…");
    expect(t).toContain("Ténganse paciencia en ese paso.");
  });
});
