import { describe, it, expect } from "vitest";
import { LECCION_PALABRAS as L, TODO_TEXTO } from "../lessons/leccion1.config";
import {
  siguientePantalla, puedeContinuar, alternarOpcion, razonesVisibles, valor,
  fusionarFrasquito, crearReto, retosParaCheckin, posponerReto, notifIdDeReto,
} from "./leccionFlow";

const conTextos = { ...L, razones: { ...L.razones, me_da_pena: "Texto pena", reaccion_poca: "Texto poca" } };

describe("caminos de la lección 1", () => {
  it("03 → 04", () => {
    expect(siguientePantalla(L, "cosas_bonitas", {})).toBe("se_lo_dices");
  });

  it("Sí → validación → reacción", () => {
    const r = { seLoDice: "si" };
    expect(siguientePantalla(L, "se_lo_dices", r)).toBe("validacion");
    expect(siguientePantalla(L, "validacion", r)).toBe("reaccion");
  });

  it("Sí + 'No dice mucho' muestra la ReasonCard solo si tiene texto", () => {
    const r = { seLoDice: "si", reaccionPareja: "poco" };
    expect(siguientePantalla(L, "reaccion", r)).toBe("elige_una");
    expect(siguientePantalla(conTextos, "reaccion", r)).toBe("razones");
    expect(siguientePantalla(conTextos, "reaccion", { seLoDice: "si", reaccionPareja: "feliz" })).toBe("elige_una");
  });

  it("A veces y No van a ¿Por qué? con su título", () => {
    expect(siguientePantalla(L, "se_lo_dices", { seLoDice: "a_veces" })).toBe("por_que");
    expect(siguientePantalla(L, "se_lo_dices", { seLoDice: "no" })).toBe("por_que");
    expect(valor(L.pantallas.por_que.titulo, { seLoDice: "a_veces" })).toBe("¿Qué hace que a veces no?");
    expect(valor(L.pantallas.por_que.titulo, { seLoDice: "no" })).toBe("¿Por qué?");
  });

  it("los motivos sin texto se saltan", () => {
    const r = { seLoDice: "no", motivos: ["me_da_pena", "ya_lo_sabe"] };
    expect(siguientePantalla(L, "por_que", r)).toBe("elige_una");
    expect(siguientePantalla(conTextos, "por_que", r)).toBe("razones");
    expect(razonesVisibles(conTextos, r)).toEqual(["me_da_pena"]);
  });

  it("06 cambia de título según el camino y termina en 07", () => {
    expect(valor(L.pantallas.elige_una.titulo, { seLoDice: "si" })).toBe("Elige una que todavía no le hayas dicho");
    expect(valor(L.pantallas.elige_una.titulo, { seLoDice: "no" })).toBe("Elige una para decírsela esta semana");
    expect(siguientePantalla(L, "elige_una", {})).toBe("listo");
    expect(siguientePantalla(L, "listo", {})).toBe(null);
  });

  it("todas las pantallas de la 03 en adelante tienen paso del 1 al 5", () => {
    Object.values(L.pantallas).forEach(p => expect(p.paso).toBeGreaterThanOrEqual(1));
    expect(L.pantallas.listo.paso).toBe(L.totalPasos);
  });

  it("los TODO quedan marcados", () => {
    expect(L.pantallas.validacion.texto).toBe(TODO_TEXTO);
  });
});

describe("botón habilitado", () => {
  it("Listo necesita al menos 1 frase", () => {
    const p = L.pantallas.cosas_bonitas;
    expect(puedeContinuar(p, { frases: [] })).toBe(false);
    expect(puedeContinuar(p, { frases: [{ id: "a", texto: "  " }] })).toBe(false);
    expect(puedeContinuar(p, { frases: [{ id: "a", texto: "Me encanta cómo te ríes" }] })).toBe(true);
  });

  it("checkbox necesita 1 selección y alterna", () => {
    const p = L.pantallas.por_que;
    expect(puedeContinuar(p, { respuestas: { motivos: [] } })).toBe(false);
    const m = alternarOpcion(p, [], "me_da_pena");
    expect(m).toEqual(["me_da_pena"]);
    expect(puedeContinuar(p, { respuestas: { motivos: m } })).toBe(true);
    expect(alternarOpcion(p, m, "me_da_pena")).toEqual([]);
  });

  it("radio reemplaza", () => {
    const p = L.pantallas.reaccion;
    expect(alternarOpcion(p, "feliz", "poco")).toBe("poco");
    expect(puedeContinuar(p, { respuestas: {} })).toBe(false);
  });

  it("Guardar en Burbuja necesita frase y canal", () => {
    const p = L.pantallas.elige_una;
    const frases = [{ id: "a", texto: "x" }];
    expect(puedeContinuar(p, { frases, eleccion: { fraseId: "a" } })).toBe(false);
    expect(puedeContinuar(p, { frases, eleccion: { fraseId: "b", canal: "nota" } })).toBe(false);
    expect(puedeContinuar(p, { frases, eleccion: { fraseId: "a", canal: "nota" } })).toBe(true);
  });
});

describe("frasquito y retos", () => {
  it("fusiona sin duplicar y conserva la fecha original", () => {
    const f1 = fusionarFrasquito([], [{ id: "a", texto: "Hola ", creadoEn: "2026-01-01" }, { id: "b", texto: "" }]);
    expect(f1).toEqual([{ id: "a", texto: "Hola", creadoEn: "2026-01-01" }]);
    const f2 = fusionarFrasquito(f1, [{ id: "a", texto: "Hola editado", creadoEn: "2026-05-05" }]);
    expect(f2).toEqual([{ id: "a", texto: "Hola editado", creadoEn: "2026-01-01" }]);
  });

  it("el reto pide check-in a los 3 días", () => {
    const ahora = Date.UTC(2026, 10, 1);
    const r = crearReto({ tipo: "palabras_afirmacion", frase: "x", canal: "persona", ahora });
    expect(r.estado).toBe("pendiente");
    expect(retosParaCheckin([r], ahora + 2 * 864e5)).toEqual([]);
    expect(retosParaCheckin([r], ahora + 3 * 864e5)).toEqual([r]);
    const p = posponerReto(r, 7, ahora + 3 * 864e5);
    expect(retosParaCheckin([p], ahora + 4 * 864e5)).toEqual([]);
  });

  it("id de notificación estable y positivo", () => {
    expect(notifIdDeReto("abc")).toBe(notifIdDeReto("abc"));
    expect(notifIdDeReto("abc")).toBeGreaterThan(0);
  });
});

// ── Semilla no.2: Tiempo de Calidad ──
import { SEMILLA_TIEMPO as S2 } from "../lessons/semilla2.config";
import { opcionDesactivada, opcionesElegidas, finPeriodo, crearPlan, planesParaCheckin, planPorResponder } from "./leccionFlow";

describe("caminos de la Semilla no.2", () => {
  const P = S2.pantallas;
  it("02 → 03", () => expect(siguientePantalla(S2, "momentos", {})).toBe("ultima_vez"));

  it("Esta semana / Este mes → 04 → 06 → 07", () => {
    for (const ultimaVez of ["esta_semana", "este_mes"]) expect(siguientePantalla(S2, "ultima_vez", { ultimaVez })).toBe("especial");
    expect(siguientePantalla(S2, "especial", { ultimaVez: "esta_semana" })).toBe("plan");
    expect(siguientePantalla(S2, "plan", {})).toBe("sembrada");
  });

  it("Hace meses / No me acuerdo → 05 → ReasonCard (si tiene texto) → 06", () => {
    for (const ultimaVez of ["hace_meses", "no_recuerdo"]) expect(siguientePantalla(S2, "ultima_vez", { ultimaVez })).toBe("impide");
    const r = { ultimaVez: "hace_meses", impide: ["impide_trabajo", "otra"] };
    expect(siguientePantalla(S2, "impide", r)).toBe("plan");
    const conTexto = { ...S2, razones: { ...S2.razones, impide_trabajo: "Texto" } };
    expect(siguientePantalla(conTexto, "impide", r)).toBe("razones");
    expect(razonesVisibles(conTexto, r)).toEqual(["impide_trabajo"]);
  });

  it("máximo 5 momentos: la 6ª no entra y las demás se desactivan", () => {
    const cinco = ["peliculas", "caminar", "platicar_comiendo", "bailar", "cenar"];
    expect(alternarOpcion(P.momentos, cinco, "conciertos")).toEqual(cinco);
    expect(opcionDesactivada(P.momentos, cinco, "conciertos")).toBe(true);
    expect(opcionDesactivada(P.momentos, cinco, "caminar")).toBe(false);
    expect(alternarOpcion(P.momentos, cinco, "caminar")).toHaveLength(4);
  });

  it("'Otro' solo cuenta con texto y en el plan sale lo que escribió", () => {
    expect(puedeContinuar(P.momentos, { respuestas: { momentosFavoritos: ["otro"] } })).toBe(false);
    const r = { momentosFavoritos: ["otro", "caminar"], momentoOtro: " Ir al mercado " };
    expect(puedeContinuar(P.momentos, { respuestas: r })).toBe(true);
    expect(opcionesElegidas(P.momentos, r)).toEqual([{ id: "caminar", label: "Salir a caminar" }, { id: "otro", label: "Ir al mercado" }]);
  });

  it("Enviar invitación necesita plan y cuándo", () => {
    expect(puedeContinuar(P.plan, { eleccion: { plan: "caminar" } })).toBe(false);
    expect(puedeContinuar(P.plan, { eleccion: { plan: "caminar", cuando: "hoy" } })).toBe(true);
  });

  it("el resultado solo guarda el camino elegido", () => {
    const res = S2.resultado({ momentosFavoritos: ["caminar"], ultimaVez: "este_mes", especial: ["nos_reimos"], impide: ["impide_dinero"] });
    expect(res.especial).toEqual(["nos_reimos"]);
    expect(res.impide).toBeUndefined();
  });
});

describe("planes", () => {
  const miercoles = new Date(2026, 11, 2, 10, 0).getTime();
  it("fin del periodo: hoy 21:00, domingo 20:00, 7 días", () => {
    expect(new Date(finPeriodo("hoy", miercoles))).toEqual(new Date(2026, 11, 2, 21, 0));
    expect(new Date(finPeriodo("este_fin", miercoles))).toEqual(new Date(2026, 11, 6, 20, 0));
    expect(new Date(finPeriodo("esta_semana", miercoles))).toEqual(new Date(2026, 11, 9, 20, 0));
    const tarde = new Date(2026, 11, 2, 23, 0).getTime();
    expect(new Date(finPeriodo("hoy", tarde)).getTime()).toBe(tarde + 3600000);
  });

  it("crea el plan esperando a la pareja", () => {
    const p = crearPlan({ tipo: "tiempo_calidad", actividad: "Salir a caminar", cuando: "hoy", creadoPor: "owner", ahora: miercoles });
    expect(p).toMatchObject({ tipo: "tiempo_calidad", estado: "esperando_pareja", sinCelulares: true, creadoPor: "owner" });
  });

  it("a quién le toca responder y el check-in", () => {
    const base = { id: "a", creadoPor: "owner", checkinEn: new Date(miercoles).toISOString() };
    expect(planPorResponder([{ ...base, estado: "esperando_pareja" }], "partner")).toBeTruthy();
    expect(planPorResponder([{ ...base, estado: "esperando_pareja" }], "owner")).toBeNull();
    expect(planPorResponder([{ ...base, estado: "reprogramado" }], "owner")).toBeTruthy();
    const despues = miercoles + 1;
    expect(planesParaCheckin([{ ...base, estado: "esperando_pareja" }], "owner", despues)).toHaveLength(1);
    expect(planesParaCheckin([{ ...base, estado: "esperando_pareja" }], "partner", despues)).toHaveLength(0);
    expect(planesParaCheckin([{ ...base, estado: "aceptado" }], "partner", despues)).toHaveLength(1);
    expect(planesParaCheckin([{ ...base, estado: "hecho" }], "owner", despues)).toHaveLength(0);
  });
});
