import { describe, it, expect } from "vitest";
import { SEMILLA_CONTACTO as S } from "../lessons/semilla5.config";
import { CONTACTO_ANTERIOR } from "../lessons/semilla5Anterior.config";
import { TODAS_SEMILLAS, SEMILLAS_RETIRADAS } from "../lessons/LenguajesSerie";
import { responderMomento, saltarMomento, gestoElegido, detalleGesto, compararCobijas, retomarAnterior, primerMomento } from "./cobija";
import { alternarOpcion, opcionDesactivada, puedeContinuar, siguientePantalla, respuestasCompartibles } from "./leccionFlow";
import { crearHabitoSemilla, agregarHabitoSemilla, decidirHabitoSemilla, habitoVencido } from "./raices";

const P = S.pantallas;
const listo = {
  contactoFavorito: ["abrazos", "mano"], momentos: { respuestas: { antes_dormir: "una", enojo: "dos", publico: "depende", triste: "saltar" } },
  frasePregunta: "cerquita", fraseNo: "gracias", fraseRecibir: "aqui_ando", comoSeSiente: "quisiera_mas", gesto: "preguntar_abrazo", momentoGesto: "llegar",
};
const recorrer = r => {
  const orden = [S.inicio];
  while (siguientePantalla(S, orden.at(-1), r)) orden.push(siguientePantalla(S, orden.at(-1), r));
  return orden;
};
const antes = ["portada", "parches", "momentos", "pregunta", "decir_no", "recibir_no", "chimenea"];

describe("caminos de la cobija", () => {
  it("Me gusta así va directo al gesto", () => expect(recorrer({ comoSeSiente: "me_gusta_asi" })).toEqual([...antes, "gesto", "final"]));
  it("Quisiera más y menos pasan por su consejo", () => {
    for (const comoSeSiente of ["quisiera_mas", "quisiera_menos"]) {
      expect(recorrer({ comoSeSiente })).toEqual([...antes, "consejo", "gesto", "final"]);
      expect(P.consejo.textos[comoSeSiente].frase).toBeTruthy();
    }
  });
  it("Es complicado cierra sin gesto y deja la puerta a terapia", () => {
    expect(recorrer({ comoSeSiente: "es_complicado" })).toEqual([...antes, "cierre"]);
    expect(P.cierre.fin).toBe(true);
    expect(P.cierre.parrafos[2]).toMatch(/psicóloga o un psicólogo/);
  });
  it("el botón se prende hasta que hay respuesta", () => {
    for (const id of ["parches", "momentos", "pregunta", "decir_no", "recibir_no", "chimenea", "gesto"]) expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
    for (const id of ["parches", "pregunta", "decir_no", "recibir_no", "chimenea", "gesto"]) expect(puedeContinuar(P[id], { respuestas: listo }), id).toBe(true);
    expect(puedeContinuar(P.gesto, { respuestas: { gesto: "preguntar_abrazo" } })).toBe(false);
  });
});

describe("parches y momentos", () => {
  it("máximo 5 y «Prefiero poco contacto» va solo", () => {
    const cinco = P.parches.opciones.slice(0, 5).map(o => o.id);
    expect(alternarOpcion(P.parches, cinco, "pelo")).toEqual(cinco);
    expect(opcionDesactivada(P.parches, cinco, "pelo")).toBe(true);
    expect(alternarOpcion(P.parches, cinco, "poco_contacto")).toEqual(["poco_contacto"]);
    expect(alternarOpcion(P.parches, ["poco_contacto"], "mano")).toEqual(["mano"]);
  });
  it("son 4 momentos y se puede cambiar de opinión", () => {
    expect(P.momentos.escenas).toHaveLength(4);
    let r = responderMomento(P.momentos, {}, "enojo", "una");
    expect(puedeContinuar(P.momentos, { respuestas: r })).toBe(false); // el primero sigue sin respuesta
    r = { ...r, ...responderMomento(P.momentos, r, "enojo", "dos") };
    expect(r.momentos.respuestas).toEqual({ enojo: "dos" });
    r = { ...r, ...responderMomento(P.momentos, r, P.momentos.escenas[0].id, "saltar") };
    expect(puedeContinuar(P.momentos, { respuestas: r })).toBe(true);
  });
  it("quien iba a la mitad de la versión anterior no pierde lo que eligió", () => {
    const r = retomarAnterior({ pantalla: "espacio", respuestas: { contactoFavorito: ["mano"], momentosDisfruta: ["despertar", "triste"], momentosEspacio: ["triste", "publico"] } });
    expect(r).toEqual({ contactoFavorito: ["mano"], momentos: { respuestas: { despertar: "una", triste: "depende", publico: "dos" } } });
    expect(retomarAnterior(null)).toEqual({});
    expect(retomarAnterior({ respuestas: listo })).toBe(listo);
    for (const id of ["contacto", "disfrutas", "espacio", "como_te_sientes", "razones", "complicado", "elige", "sembrada"]) expect(P[id], id).toBeUndefined();
  });
});

describe("quien ya la había empezado o terminado con 8 momentos", () => {
  it("sigue en el primer momento que le falta, con lo que ya contestó", () => {
    const r = { momentos: { idx: 3, respuestas: { reencontrarnos: "una", publico: "dos", despertar: "una" } } };
    expect(S.retomar({ respuestas: r })).toEqual({ momentos: { ...r.momentos, idx: 1 } });
    const lleno = { momentos: { idx: 7, respuestas: { publico: "una", dia_pesado: "una", enojo: "dos", antes_dormir: "una" } } };
    expect(primerMomento(P.momentos, lleno)).toBe(lleno);
    expect(primerMomento(P.momentos, {})).toEqual({});
  });
  it("los momentos que se quitaron conservan su nombre", () => {
    for (const id of ["reencontrarnos", "despertar", "viendo_algo", "triste"]) expect(S.momentosAntes[id], id).toBeTruthy();
  });
});

describe("privacidad", () => {
  it("a la pareja solo le llegan los parches y los momentos", () => {
    expect(respuestasCompartibles(S, S.resultado(listo))).toEqual({ contactoFavorito: ["abrazos", "mano"], momentosDisfruta: ["antes_dormir"], momentosEspacio: ["enojo"], momentosDepende: ["publico"] });
  });
  it("las pantallas compartidas avisan que se van a ver", () => {
    expect(P.parches.subtitulo).toMatch(/verá/);
    expect(P.momentos.privacidad).toMatch(/verá/);
    expect(P.chimenea.privado).toBe("Solo tú lo ves");
  });
});

describe("el gesto va a la rutina Yo", () => {
  const de = r => S.habitoYo(S.resultado(r));
  it("14 días, con su momento, y nunca a acuerdos", () => {
    const h = crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: de(listo) }, "2026-12-24");
    expect(h).toMatchObject({ id: "s_semilla5", texto: "Preguntarle si quiere un abrazo", detalle: "Al llegar a casa", para: "yo", hasta: "2027-01-07", sinAcuerdo: true });
    expect(JSON.stringify(h)).not.toMatch(/quisiera|undefined/);
    expect(S.acuerdo).toBeUndefined();
    expect(S.habito).toBeUndefined();
    expect(habitoVencido(h, "2027-01-07")).toBe(true);
    const d = agregarHabitoSemilla({ introVisto: true }, h);
    expect(d).toMatchObject({ introVisto: true, seleccion: ["s_semilla5"] });
    expect(decidirHabitoSemilla(d, h.id, "soltar").seleccion).toEqual([]);
  });
  it("con Es complicado no se agrega nada, aunque antes haya elegido un gesto", () => expect(de({ ...listo, comoSeSiente: "es_complicado" })).toBeNull());
  it("la mano al caminar tiene sus propios momentos", () => {
    const x = r => detalleGesto(gestoElegido(P.gesto, { gesto: "mano_caminar", ...r }).momento);
    expect(["despertar", "llegar", "noche"].map(momentoGesto => x({ momentoGesto }))).toEqual(["Al salir de casa", "De regreso a casa", "En la noche"]);
  });
  it("todos los gestos ofrecen, preguntan o respetan", () => {
    for (const g of P.gesto.gestos) expect(g.label).toMatch(/^(Preguntarle|Ofrecerle|Respetar)/);
  });
  it("las misiones de la versión anterior siguen teniendo su check-in", () => {
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "contacto_fisico")).toBe(CONTACTO_ANTERIOR);
  });
});

describe("las dos cobijas", () => {
  it("encuentra lo que comparten; «poco contacto» no cuenta como parche en común", () => {
    const a = { contactoFavorito: ["mano", "abrazos"], momentosDisfruta: ["despertar"], momentosEspacio: ["enojo"] };
    expect(compararCobijas(a, { contactoFavorito: ["abrazos", "pelo"], momentosDisfruta: ["triste"], momentosEspacio: ["enojo"] })).toEqual({ parches: ["abrazos"], una: [], dos: ["enojo"] });
    expect(compararCobijas({ contactoFavorito: ["poco_contacto"] }, { contactoFavorito: ["poco_contacto"] }).parches).toEqual([]);
    expect(compararCobijas(a, null)).toEqual({ parches: [], una: [], dos: [] });
  });
});

describe("saltar un momento", () => {
  it("pasa solo al siguiente sin borrar lo demás; en el último se queda y deja continuar", () => {
    const [a, b] = P.momentos.escenas, fin = P.momentos.escenas.at(-1);
    expect(saltarMomento(P.momentos, { momentos: { idx: 1, respuestas: { [a.id]: "una" } } }, b.id).momentos).toEqual({ idx: 2, respuestas: { [a.id]: "una", [b.id]: "saltar" } });
    const r = saltarMomento(P.momentos, { momentos: { idx: 3, respuestas: Object.fromEntries(P.momentos.escenas.slice(0, 3).map(e => [e.id, "una"])) } }, fin.id);
    expect(r.momentos.idx).toBe(3);
    expect(puedeContinuar(P.momentos, { respuestas: r })).toBe(true);
  });
});
