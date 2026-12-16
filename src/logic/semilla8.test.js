import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_BANCO as S, retroSaldo, misionesBanco } from "../lessons/semilla8.config";
import { respuestasCompartibles, puedeContinuar, alternarOpcion, crearRetoRutina, suyaVisible, conSaldoHoy } from "./leccionFlow";
import { TODO_TEXTO } from "../lessons/textos";

const P = S.pantallas;
const completas = {
  clasificar: { terminado: true }, saldo: 4, interpretacion: "nunca_le_importa", depositos: ["abrazo"],
  mapas: { preocupa: { mia: " la renta ", adivinanza: "el trabajo", atine: false }, risa: { mia: "un meme" } },
};

describe("Semilla no.8 conectada al Camino", () => {
  it("ocupa la parada vieja del banco emocional", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("positive_sentiment")).toBe(S);
    expect(TODAS_SEMILLAS.filter(s => s.reto?.rutina && s.reto.tipo === "banco")).toEqual([S]);
  });
  it("todas las pantallas existen; 5 pasos (los mapas son uno solo)", () => {
    for (const p of Object.values(P)) if (p.siguiente) expect(P[p.siguiente]).toBeTruthy();
    expect(Object.values(P).map(p => p.paso).filter(Boolean)).toEqual([1, 2, 3, 3, 3, 4, 5]);
  });
  it("lo único que falta de texto es el mensaje de caja equivocada", () => {
    expect(JSON.stringify(S).split(TODO_TEXTO).length - 1).toBe(5);
  });
});

describe("Semilla no.8 · privacidad", () => {
  const r = S.resultado(completas);
  it("no comparte el juego, lo que pensó, lo que adivinó ni si le atinó", () => {
    expect(respuestasCompartibles(S, r)).toEqual({
      saldo: 4, historialSaldo: r.historialSaldo, depositos: ["abrazo"],
      mapas: { preocupa: { mia: "la renta" }, risa: { mia: "un meme" }, sueno: { mia: null } },
    });
  });
  it("en su cuenta sí guarda lo que adivinó", () => expect(r.mapas.preocupa).toEqual({ mia: "la renta", adivinanza: "el trabajo", atine: false }));
  it("todo saltado: sin undefined (Firestore los rechaza)", () => {
    const v = S.resultado({ saldo: null, depositos: null });
    expect(JSON.parse(JSON.stringify(v))).toEqual(v);
    expect(v).toMatchObject({ saldo: null, historialSaldo: [], depositos: [], interpretacion: null });
    expect(Object.values(v)).not.toContain(undefined);
  });
  it("la respuesta de la pareja se ve solo si los dos contestaron esa pregunta", () => {
    const suyas = { saldo: 2, depositos: [], mapas: { preocupa: { mia: "su mamá" }, risa: { mia: null } } };
    expect(suyaVisible(P.saldo, {}, suyas)).toBe(null);
    expect(suyaVisible(P.saldo, { saldo: 3 }, null)).toBe(null);
    expect(suyaVisible(P.saldo, { saldo: 3 }, suyas)).toBe(2);
    expect(suyaVisible(P.mapa_preocupa, completas, suyas)).toBe("su mamá");
    expect(suyaVisible(P.mapa_risa, completas, suyas)).toBe(null);
    expect(suyaVisible(P.depositos, completas, suyas)).toBe(null);
    expect(suyaVisible(P.olvido, completas, { interpretacion: "dia_pesado" })).toBe(null);
  });
});

describe("Pasos", () => {
  it("retro del saldo: la primera regla que aplique", () => {
    expect(retroSaldo(1, 2)).toBe("Es momento de depositar, sin buscar culpables.");
    expect(retroSaldo(2, 4)).toBe("Cada quien lo vive distinto. Vale la pena preguntarse por qué.");
    expect(retroSaldo(5, 1)).toBe("Cada quien lo vive distinto. Vale la pena preguntarse por qué.");
    expect(retroSaldo(2, 3)).toBe("Sigan así: cada día cuenta.");
  });
  it("el mapa pide su respuesta; adivinar es opcional", () => {
    expect(puedeContinuar(P.mapa_risa, { respuestas: { mapas: { preocupa: { mia: "x" } } } })).toBe(false);
    expect(puedeContinuar(P.mapa_risa, { respuestas: { mapas: { risa: { adivinanza: "x" } } } })).toBe(false);
    expect(puedeContinuar(P.mapa_risa, { respuestas: { mapas: { risa: { mia: "x" } } } })).toBe(true);
  });
  it("máximo 3 depósitos", () => {
    let v = [];
    for (const o of P.depositos.opciones) v = alternarOpcion(P.depositos, v, o.id);
    expect(v).toHaveLength(3);
  });
  it("la cuenta de hoy cambia el valor y agrega una fecha sin borrar las anteriores", () => {
    const c = conSaldoHoy({ saldo: 2, historialSaldo: [{ valor: 2, fecha: "a" }] }, "saldo", "historialSaldo", 5, 0);
    expect(c).toEqual({ saldo: 5, historialSaldo: [{ valor: 2, fecha: "a" }, { valor: 5, fecha: "1970-01-01T00:00:00.000Z" }] });
  });
});

describe("Misión según lo que eligió la pareja", () => {
  const ids = suyas => misionesBanco({}, suyas).map(m => [m.id, m.leLlena]);
  it("sin pareja: las tres generales, sin etiqueta", () => {
    expect(ids(null)).toEqual([["gracias", false], ["te_acuerdes", false], ["buenos_dias", false]]);
    expect(misionesBanco({}, null).some(m => m.etiqueta)).toBe(false);
  });
  it("con 3: solo las suyas", () => expect(ids({ depositos: ["reirnos", "detalle", "mi_dia"] })).toEqual([["reirnos", true], ["detalle", true], ["mi_dia", true]]));
  it("con menos de 3: completa en orden y sin repetir", () => {
    expect(ids({ depositos: ["abrazo", "gracias"] })).toEqual([["abrazo", true], ["gracias", true], ["te_acuerdes", false]]);
  });
  it("el reto guarda si le llena a la pareja", () => {
    const [op] = misionesBanco({}, { depositos: ["abrazo"] });
    expect(crearRetoRutina({ tipo: "banco", campoTexto: "accion", texto: op.label, cuando: "hoy", vence: S.reto.vence, extra: S.reto.extra(op) }))
      .toMatchObject({ tipo: "banco", accion: "Darle un abrazo largo", leLlena: true, cuando: "hoy", estado: "pendiente" });
  });
});
