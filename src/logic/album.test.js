import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { PAGINAS } from "../content/album";
import { GARDEN_ITEMS } from "../content/tienda";
import { DAILY_LESSONS } from "../content/lecciones";
import { LETRERO_LECCION } from "../content/objetivos";
import { TODAS_SEMILLAS, leccionCaminoId } from "../lessons/LenguajesSerie";
import { contarAlbum, nivelGanado, sobresPendientes, pegar, paginaLlena, premioPorRecoger, entregarPremio, sinVer, totalPegadas, TOTAL_ESTAMPAS } from "./album";

const todas = PAGINAS.flatMap(p => p.estampas);
const de = id => todas.find(e => e.id === id);
const vacio = { pegadas: {}, premios: {} };
const llena = p => p.estampas.reduce((a, e) => pegar(a, e.id, 1), vacio);

describe("contenido del álbum", () => {
  it("son 25 estampas únicas, 6 o 7 por página, con dibujos que existen", () => {
    expect(TOTAL_ESTAMPAS).toBe(25);
    expect(new Set(todas.map(e => e.id)).size).toBe(25);
    for (const p of PAGINAS) expect([6, 7]).toContain(p.estampas.length);
    for (const x of [...todas, ...PAGINAS.map(p => p.premio)]) expect(existsSync(`public${x.img}`), x.img).toBe(true);
  });
  it("cada lección existe en el Camino y el número de semilla es el suyo", () => {
    const semillas = Object.fromEntries(TODAS_SEMILLAS.map(s => [leccionCaminoId(s), s]));
    for (const e of todas.filter(x => x.gana.leccion)) {
      const n = e.como.match(/no\.(\d+)/)?.[1];
      if (n) expect(semillas[e.gana.leccion]?.portada.etiqueta, e.id).toBe(`Semilla no.${n}`);
      else expect(DAILY_LESSONS.some(l => l.id === e.gana.leccion), e.id).toBe(true);
    }
  });
  it("nombra las lecciones igual que el letrero del Camino", () => {
    for (const [clave, letrero] of Object.entries(LETRERO_LECCION))
      expect(todas.find(e => e.gana.leccion === clave)?.como).toBe(`Terminen "${letrero}" en el Camino`);
  });
  it("los premios son objetos del jardín", () => {
    for (const p of PAGINAS) expect(GARDEN_ITEMS.some(i => i.id === p.premio.item)).toBe(true);
  });
});

describe("ganar estampas", () => {
  it("una lección se gana con una persona y se dora con las dos", () => {
    const con = l => nivelGanado(de("cafecito"), { lessonsDone: { couples_communication: l } });
    expect([con(undefined), con({ respuestas: {} }), con({ partner: true }), con({ owner: true, partner: true })]).toEqual([0, 0, 1, 2]);
  });
  it("cuenta lo de la pareja sin tronar si falta algo", () => {
    expect(contarAlbum()).toEqual({ mensajes: 0, acuerdos: 0, preguntas: 0, gracias: 0, momentos: 0, dias: 0 });
    expect(contarAlbum({ messages: null, burbuja: { a: { status: "approved" }, b: { status: "pending" } }, conoce: { x: { owner: "sí" }, y: {} } })).toMatchObject({ acuerdos: 1, preguntas: 1 });
  });
  it("los días se juntan aunque haya huecos y nadie pierde lo que ya llevaba", () => {
    const dia = (date, completed = true) => ({ date, completed });
    const dias = [dia("2026-11-01"), dia("2026-11-01"), dia("2026-11-09"), dia("2026-12-20"), dia("2026-12-21", false)];
    expect(contarAlbum({ dias }).dias).toBe(3);
    expect(contarAlbum({ dias, rachaMasLarga: 7 }).dias).toBe(7);
    expect(nivelGanado(de("semana"), { cuentas: { dias: 7 } })).toBe(1);
  });
  it("sin lo guardado no hay sobres", () => expect(sobresPendientes(null, { cuentas: { gracias: 3 } })).toEqual([]));
  it("un sobre por estampa: nuevas primero y directo a dorada si ya alcanza", () => {
    const datos = { cuentas: { gracias: 30, mensajes: 25, momentos: 1 } };
    const s = sobresPendientes(pegar(vacio, "mensajera", 1), datos);
    expect(s.map(x => [x.estampa.id, x.nivel])).toEqual([["gracias", 2], ["recuerdo", 1], ["mensajera", 2]]);
  });
  it("lo pegado no se pierde aunque se borre lo que lo ganó", () => {
    const a = pegar(pegar(vacio, "recuerdo", 2), "recuerdo", 1);
    expect(a.pegadas.recuerdo).toBe(2);
    expect(sobresPendientes(a, { cuentas: {} })).toEqual([]);
    expect(totalPegadas(a)).toBe(1);
  });
});

describe("premio de página", () => {
  const p = PAGINAS[0];
  it("se recoge una sola vez y solo con la página llena", () => {
    expect(premioPorRecoger(p, vacio)).toBe(false);
    const a = llena(p);
    expect(paginaLlena(p, a)).toBe(true);
    expect(premioPorRecoger(p, a)).toBe(true);
    expect(premioPorRecoger(p, { ...a, premios: { [p.id]: true } })).toBe(false);
    expect(entregarPremio({ album: { premios: { [p.id]: true } } }, p.id)).toBe(null);
  });
  it("si ya tienen el objeto, puesto o guardado, reciben bambú", () => {
    expect(entregarPremio({ garden: {} }, p.id)).toEqual({ bambu: 0, item: "rainbow" });
    for (const v of [true, "owned"]) expect(entregarPremio({ garden: { rainbow: v } }, p.id)).toEqual({ bambu: 120, item: null });
  });
});

it("la pareja ve como nueva la estampa que no ha visto", () => {
  const a = pegar(pegar(vacio, "mensajera", 2), "trato", 1);
  expect(sinVer(PAGINAS[0], a, { mensajera: 1, trato: 1 })).toEqual(["mensajera"]);
});
