import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, TODAS_SEMILLAS, semillaDeLeccion, leccionCaminoId } from "../lessons/LenguajesSerie";
import { SEMILLA_OFERTAS as S } from "../lessons/semilla7.config";
import { respuestasCompartibles, soltarTarjeta, juegoTerminado, reprogramarReto, crearRetoRutina, retosEnRutina, puedeContinuar, alternarOpcion } from "./leccionFlow";
import { TODO_TEXTO } from "../lessons/textos";

const P = S.pantallas;
const completas = {
  clasificar: { terminado: true }, tablero: { hacia: "hacia" },
  comoHagoOfertas: ["memes", "otra"], otraOferta: " Le canto ",
  meVoltea: 2, cuandoNoPuedo: "aja", escuchado: { texto: " cuando le conté… ", compartido: false },
};

describe("Semilla no.7 conectada al Camino", () => {
  it("ocupa la parada vieja 'Las ofertas de conexión'", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(leccionCaminoId(S)).toBe("bids_connection");
    expect(semillaDeLeccion("bids_connection")).toBe(S);
  });
  it("su reto de rutina se encuentra por tipo", () => {
    expect(TODAS_SEMILLAS.filter(s => s.reto?.rutina && s.reto.tipo === "ofertas")).toEqual([S]);
  });
  it("todas las pantallas apuntan a pantallas que existen; 5 pasos con punto", () => {
    expect(P[S.inicio]).toBeTruthy();
    for (const p of Object.values(P)) if (p.siguiente) expect(P[p.siguiente]).toBeTruthy();
    expect(Object.values(P).map(p => p.paso).filter(Boolean)).toEqual([1, 2, 3, 4, 5]);
    expect(S.totalPasos).toBe(5);
    expect(S.bambu).toBe(20);
  });
});

describe("Semilla no.7 · privacidad", () => {
  it("por defecto solo comparte cómo hace ofertas", () => {
    expect(respuestasCompartibles(S, S.resultado(completas))).toEqual({ comoHagoOfertas: ["memes", "otra"], otraOferta: "Le canto" });
  });
  it("comparte el momento solo con el interruptor encendido y texto escrito", () => {
    const si = S.resultado({ ...completas, escuchado: { texto: "cuando le conté", compartido: true } });
    expect(respuestasCompartibles(S, si).escuchado).toEqual({ texto: "cuando le conté", compartido: true });
    const vacio = S.resultado({ ...completas, escuchado: { texto: "  ", compartido: true } });
    expect(vacio.escuchado).toEqual({ texto: null, compartido: false });
    expect(respuestasCompartibles(S, vacio).escuchado).toBeUndefined();
  });
  it("si desmarca «Otra», lo que escribió ahí no se guarda ni se comparte", () => {
    const r = S.resultado({ ...completas, comoHagoOfertas: ["memes"] });
    expect(r.otraOferta).toBeUndefined();
  });
  it("«Otra» sin texto no se guarda", () => {
    expect(S.resultado({ comoHagoOfertas: ["memes", "otra"], otraOferta: " " }).comoHagoOfertas).toEqual(["memes"]);
  });
  it("todo saltado: valores vacíos, sin undefined (Firestore los rechaza)", () => {
    const r = S.resultado({});
    expect(r).toMatchObject({ clasificar: { terminado: false }, comoHagoOfertas: [], meVoltea: null, cuandoNoPuedo: null, escuchado: { texto: null, compartido: false } });
    expect(Object.values(r)).not.toContain(undefined);
  });
  it("el tablero a medias no se guarda", () => expect(S.soloLocal).toContain("tablero"));
});

describe("Juego de clasificar", () => {
  const p = P.clasificar;
  it("caja correcta: coloca la tarjeta y da su retroalimentación", () => {
    const t = soltarTarjeta(p, {}, "cuentame", "hacia");
    expect(t).toMatchObject({ colocadas: { cuentame: "hacia" }, ultima: { tarjeta: "cuentame", ok: true } });
  });
  it("caja equivocada: no la coloca y deja intentar otra vez", () => {
    const t = soltarTarjeta(p, {}, "cuentame", "lejos");
    expect(t.colocadas).toEqual({});
    expect(t.ultima).toMatchObject({ tarjeta: "cuentame", ok: false });
    expect(soltarTarjeta(p, t, "cuentame", "hacia").colocadas).toEqual({ cuentame: "hacia" });
  });
  it("termina al colocar las tres; solo entonces se puede continuar", () => {
    let t = {};
    p.tarjetas.forEach((x, i) => {
      expect(juegoTerminado(p, t)).toBe(false);
      t = soltarTarjeta(p, t, x.id, x.caja);
    });
    expect(juegoTerminado(p, t)).toBe(true);
    expect(puedeContinuar(p, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(p, { respuestas: { clasificar: { terminado: true } } })).toBe(true);
  });
});

describe("Pasos y misión", () => {
  it("máximo 3 chips", () => {
    let v = [];
    for (const o of P.ofertas.opciones.slice(0, 4)) v = alternarOpcion(P.ofertas, v, o.id);
    expect(v).toHaveLength(3);
  });
  it("cada paso pide respuesta para Continuar", () => {
    expect(puedeContinuar(P.ofertas, { respuestas: { comoHagoOfertas: ["otra"] } })).toBe(false);
    expect(puedeContinuar(P.ofertas, { respuestas: { comoHagoOfertas: ["otra"], otraOferta: "canto" } })).toBe(true);
    expect(puedeContinuar(P.voltea, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.voltea, { respuestas: { meVoltea: 1 } })).toBe(true);
    expect(puedeContinuar(P.no_puedo, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.escuchado, { respuestas: { escuchado: { texto: " " } } })).toBe(false);
    expect(puedeContinuar(P.escuchado, { respuestas: { escuchado: { texto: "x" } } })).toBe(true);
  });
  it("la misión necesita acción y cuándo", () => {
    expect(puedeContinuar(P.mision, { eleccion: { accion: "tres_ofertas" } })).toBe(false);
    expect(puedeContinuar(P.mision, { eleccion: { accion: "tres_ofertas", cuando: "hoy" } })).toBe(true);
  });
  it("«No pude» se puede reprogramar: vuelve a pendiente con nueva fecha", () => {
    const lunes = new Date(2026, 11, 7, 10).getTime();
    const reto = crearRetoRutina({ tipo: "ofertas", campoTexto: "accion", texto: "x", cuando: "hoy", vence: S.reto.vence, ahora: lunes });
    const martes = lunes + 24 * 3600 * 1000;
    expect(retosEnRutina([reto], "2026-12-08", martes)[0].vencido).toBe(true);
    const nuevo = reprogramarReto(reto, "esta_semana", { vence: S.reto.vence, ahora: martes });
    expect(nuevo).toMatchObject({ id: reto.id, accion: "x", cuando: "esta_semana", estado: "pendiente", creadoEn: reto.creadoEn });
    expect(nuevo.venceEn).toBe(nuevo.fechaLimite);
    expect(retosEnRutina([nuevo], "2026-12-08", martes)[0].vencido).toBe(false);
  });
  it("lo único que falta de texto es el mensaje de caja equivocada", () => {
    expect(P.clasificar.tarjetas.every(t => t.equivocada === TODO_TEXTO)).toBe(true);
    expect(JSON.stringify(S).split(TODO_TEXTO).length - 1).toBe(P.clasificar.tarjetas.length);
  });
});
