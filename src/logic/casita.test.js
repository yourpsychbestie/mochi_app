import { describe, it, expect } from "vitest";
import { SEMILLA_SERVICIO as S } from "../lessons/semilla4.config";
import { SERVICIO_ANTERIOR } from "../lessons/semilla4Anterior.config";
import { SEMILLAS_RETIRADAS, TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { RAICES_CUSTOM_ICONS, RAICES_TEXTO_MAX } from "../content/raices";
import { elegidas, estaLlena, alternar, agregarPropia, reparto, opcionesEncargo, encargo, cuandoEmpieza, retomarAnterior } from "./casita";
import { puedeContinuar, siguientePantalla } from "./leccionFlow";
import { crearHabitoSemilla, agregarHabitoSemilla, decidirHabitoSemilla } from "./raices";

const P = S.pantallas;
const listo = { ayudas: ["cocinar", "x1"], ayudasPropias: [{ id: "x1", texto: "Sacar al perro" }], carga: ["trabajo"], enLaCabeza: "pareja", reparto: -1, deseo: "soltar", cuando: "cenar", encargo: "trastes" };

describe("luces y mochila", () => {
  it("se prenden y se apagan en orden", () => {
    let r = {};
    for (const id of ["cuidarme", "pasar"]) r = { ...r, ...alternar(P.cuartos, r, id) };
    expect(elegidas(P.cuartos, r).map(x => x.label)).toEqual(["Cuidarme", "Pasar por mí"]);
    expect(alternar(P.cuartos, r, "cuidarme").ayudas).toEqual(["pasar"]);
  });
  it("una propia: limpia, sin repetir, reconoce las que ya existen y se borra al apagarla", () => {
    const r = agregarPropia(P.cuartos, {}, "  sacar  al perro. ", "x1");
    expect(r).toEqual({ ayudas: ["x1"], ayudasPropias: [{ id: "x1", texto: "Sacar al perro" }] });
    expect(agregarPropia(P.cuartos, r, "SACAR AL PERRO")).toEqual({});
    expect(agregarPropia(P.cuartos, r, "cocinar").ayudas).toEqual(["x1", "cocinar"]);
    expect(agregarPropia(P.cuartos, r, "  ")).toEqual({});
    expect(alternar(P.cuartos, r, "x1")).toEqual({ ayudas: [], ayudasPropias: [] });
  });
  it("«No sé, le pregunto» va sola, y elegir otra la quita", () => {
    const r = { carga: ["trabajo", "x1"], cargaPropias: [{ id: "x1", texto: "La mudanza" }] };
    const no = alternar(P.mochila, r, "no_se");
    expect(no).toEqual({ carga: ["no_se"], cargaPropias: [] });
    expect(alternar(P.mochila, no, "sueno").carga).toEqual(["sueno"]);
  });
  it("la mochila tiene límite, pero «No sé» siempre se puede", () => {
    const r = { carga: ["trabajo", "sueno", "trafico", "dinero", "escuela", "familia"] };
    expect(estaLlena(P.mochila, r)).toBe(true);
    expect(agregarPropia(P.mochila, r, "La mudanza")).toEqual({});
    expect(alternar(P.mochila, r, "no_se").carga).toEqual(["no_se"]);
  });
});

describe("recorrido", () => {
  it("las 8 pantallas en orden", () => {
    const orden = [S.inicio];
    while (siguientePantalla(S, orden.at(-1), {})) orden.push(siguientePantalla(S, orden.at(-1), {}));
    expect(orden).toEqual(["portada", "cuartos", "mochila", "tarjetas", "balanza", "encargo", "rutina", "final"]);
  });
  it("el botón se prende hasta que hay respuesta", () => {
    for (const id of ["cuartos", "mochila", "tarjetas", "balanza", "encargo", "rutina"]) {
      expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
      expect(puedeContinuar(P[id], { respuestas: listo }), id).toBe(true);
    }
  });
  it("el reparto empieza parejo y no se sale de la balanza", () => {
    expect([reparto({}), reparto({ reparto: -9 }), reparto({ reparto: 1 }), reparto({ reparto: "si" })]).toEqual([0, -2, 1, 0]);
  });
});

describe("yo me encargo", () => {
  it("pedir ayuda sale para quien ya hace más o quiere soltar algo", () => {
    const ids = r => opcionesEncargo(P.encargo, r).map(o => o.id);
    expect(ids({})).not.toContain("pedir");
    expect(ids({ reparto: 1, deseo: "encargarme" })).not.toContain("pedir");
    expect(ids({ reparto: -1 })).toContain("pedir");
    expect(ids({ deseo: "soltar" })).toContain("pedir");
    // Si cambió el reparto después de elegirla, hay que volver a elegir
    expect(puedeContinuar(P.encargo, { respuestas: { cuando: "cenar", encargo: "pedir", reparto: 0 } })).toBe(false);
  });
  it("una propia se lee bien en la frase, la rutina y el cierre", () => {
    const de = t => encargo(P.encargo, { cuando: "salir", encargo: "otro", encargoOtro: t }).ayuda;
    expect(de("Sacar la basura.")).toMatchObject({ frase: "me encargo de sacar la basura", habito: "Sacar la basura", encargo: "de sacar la basura" });
    expect(de("el perro").encargo).toBe("del perro");
    expect(de("  ")).toBeNull();
  });
  it("si el momento ya pasó, empieza mañana", () => {
    const a = h => new Date(2026, 11, 24, h), [despertar, cenar] = P.encargo.cuandos;
    expect(cuandoEmpieza(cenar, a(12))).toBe("Hoy, cuando termine de cenar");
    expect(cuandoEmpieza(cenar, a(22))).toBe("Mañana, cuando termine de cenar");
    expect(cuandoEmpieza(despertar, a(12))).toBe("Mañana, cuando me despierte");
  });
  it("cada ayuda tiene ícono de Raíces y cabe en la rutina", () => {
    for (const o of P.encargo.opciones) {
      expect(RAICES_CUSTOM_ICONS, o.id).toContain(o.icon);
      expect(o.habito.length).toBeLessThanOrEqual(RAICES_TEXTO_MAX);
    }
  });
});

describe("a la rutina, no a acuerdos", () => {
  const res = (r, x) => S.resultado({ ...listo, ...r }, x);
  const crear = habito => crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito }, "2026-12-24");
  it("en «Yo» quedan 14 días con su momento", () => {
    expect(crear(S.habitoYo(res()))).toMatchObject({ id: "s_semilla4", texto: "Lavar los trastes", detalle: "Cuando termine de cenar", icon: "platos", hasta: "2027-01-07", sinAcuerdo: true });
    expect(S.acuerdo).toBeUndefined();
  });
  it("con el nombre de su pareja, o «tu pareja» si no hay", () => {
    expect(S.habitoYo(res({ encargo: "pasar" }, { nombrePareja: "Dani" })).texto).toBe("Pasar por Dani");
    for (const x of [undefined, {}, { nombrePareja: "Persona B" }]) expect(S.habitoYo(res({ encargo: "pasar" }, x)).texto).toBe("Pasar por tu pareja");
  });
  it("«Nosotros» solo si lo sumó, y sin nada de lo que contestó", () => {
    expect(S.habito(res())).toBeNull();
    const h = crear(S.habito(res({ conPareja: true })));
    expect(h).toMatchObject({ id: "s_semilla4", texto: "¿Con qué te ayudo hoy?", para: "juntos", sinAcuerdo: true });
    expect(JSON.stringify(h)).not.toMatch(/trastes|perro|trabajo|soltar|cenar|undefined/);
  });
  it("Firestore no acepta undefined: el resultado siempre va completo", () => {
    for (const r of [listo, {}]) expect(Object.values(S.resultado(r))).not.toContain(undefined);
  });
  it("repetir la semilla lo actualiza sin duplicarlo; al vencer se queda o se suelta", () => {
    const h = crear(S.habitoYo(res())), otro = crear(S.habitoYo(res({ encargo: "super" })));
    const d = agregarHabitoSemilla(agregarHabitoSemilla({ introVisto: true }, h), otro);
    expect(d.custom).toEqual([otro]);
    expect(d.introVisto).toBe(true);
    expect(decidirHabitoSemilla(d, h.id, "seguir").custom[0]).toMatchObject({ texto: "Revisar qué falta del súper", detalle: "Cuando termine de cenar" });
    expect(decidirHabitoSemilla(d, h.id, "soltar").custom).toEqual([]);
  });
});

describe("lo que ya estaba en curso en la versión anterior", () => {
  it("conserva las ayudas elegidas y abre desde la portada", () => {
    expect(retomarAnterior({ pantalla: "reparto", respuestas: { ayudaFavorita: ["cocine", "trabajo", "otro"], ayudaOtra: "sacar al perro", reparto: "no" } }))
      .toEqual({ ayudas: ["cocinar", "antes_otra"], ayudasPropias: [{ id: "antes_otra", texto: "Sacar al perro" }] });
    expect(retomarAnterior(null)).toEqual({});
    for (const id of Object.keys(SERVICIO_ANTERIOR.pantallas)) expect(P[id], id).toBeUndefined();
  });
  it("su misión, su libreta y su acuerdo siguen teniendo dueño", () => {
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "actos_servicio")).toBe(SERVICIO_ANTERIOR);
    expect(SERVICIO_ANTERIOR.libreta).toBe("libretaServicio");
    expect(SERVICIO_ANTERIOR.acuerdo.id).toBe("semilla4_reparto_tareas");
  });
});
