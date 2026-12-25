import { describe, it, expect } from "vitest";
import { PALABRAS_ANTERIOR as L } from "../lessons/leccion1Anterior.config"; // sus retos y pantallas siguen probando el motor
import { TODO_TEXTO } from "../lessons/textos";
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

  it("la validación ya tiene texto", () => {
    expect(L.pantallas.validacion.texto).not.toBe(TODO_TEXTO);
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

// ── Semilla no.2, versión anterior: sus planes en curso siguen funcionando ──
import { TIEMPO_ANTERIOR as S2 } from "../lessons/semilla2Anterior.config";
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

// ── Semillas no.3 y no.4 ──
import { REGALOS_ANTERIOR as S3 } from "../lessons/semilla3Anterior.config";
import { SERVICIO_ANTERIOR as S4 } from "../lessons/semilla4Anterior.config"; // lo que ya estaba en curso
import { crearRetoRutina, retosEnRutina, textoReto } from "./leccionFlow";

describe("caminos de la Semilla no.3", () => {
  const con = (cfg, ids) => ({ ...cfg, razones: { ...cfg.razones, ...Object.fromEntries(ids.map(i => [i, "Texto"])) } });
  it("02 → libreta → ¿última vez?", () => {
    expect(siguientePantalla(S3, "detalles", {})).toBe("libreta");
    expect(siguientePantalla(S3, "libreta", {})).toBe("ultima_vez");
  });
  it("reciente → reacción; 'No dijo mucho' muestra su ReasonCard si tiene texto", () => {
    expect(siguientePantalla(S3, "ultima_vez", { ultimaVez: "este_mes" })).toBe("reaccion");
    const r = { ultimaVez: "este_mes", reaccion: ["no_dijo_mucho"] };
    expect(siguientePantalla(S3, "reaccion", r)).toBe("elige");
    expect(siguientePantalla(con(S3, ["regalo_reaccion_poca"]), "reaccion", r)).toBe("razones");
    expect(siguientePantalla(con(S3, ["regalo_reaccion_poca"]), "reaccion", { ...r, reaccion: ["feliz"] })).toBe("elige");
  });
  it("hace meses → ¿qué te lo impide? → ReasonCards → elige", () => {
    expect(siguientePantalla(S3, "ultima_vez", { ultimaVez: "no_recuerdo" })).toBe("impide");
    const r = { ultimaVez: "no_recuerdo", impide: ["regalo_dinero", "regalo_miedo"] };
    expect(razonesVisibles(con(S3, ["regalo_miedo"]), r)).toEqual(["regalo_miedo"]);
    expect(siguientePantalla(con(S3, ["regalo_miedo"]), "razones", r)).toBe("elige");
  });
  it("presupuesto es opcional; idea y cuándo no", () => {
    expect(puedeContinuar(S3.pantallas.elige, { eleccion: { idea: "x" } })).toBe(false);
    expect(puedeContinuar(S3.pantallas.elige, { eleccion: { idea: "x", cuando: "hoy" } })).toBe(true);
  });
});

describe("caminos de la Semilla no.4", () => {
  it("Sí → ¿qué les funciona? → elige", () => {
    expect(siguientePantalla(S4, "reparto", { reparto: "si" })).toBe("funciona");
    expect(siguientePantalla(S4, "funciona", { reparto: "si" })).toBe("elige");
  });
  it("Más o menos / No → ¿qué pasa? → (ReasonCard) → acuerdo → elige", () => {
    for (const reparto of ["mas_o_menos", "no"]) expect(siguientePantalla(S4, "reparto", { reparto })).toBe("que_pasa");
    const r = { reparto: "no", quePasa: ["servicio_horarios"] };
    expect(siguientePantalla(S4, "que_pasa", r)).toBe("acuerdo");
    const conTexto = { ...S4, razones: { ...S4.razones, servicio_horarios: "Texto" } };
    expect(siguientePantalla(conTexto, "que_pasa", r)).toBe("razones");
    expect(siguientePantalla(S4, "acuerdo", r)).toBe("elige");
  });
  it("el resultado guarda solo el camino elegido", () => {
    const a = S4.resultado({ ayudaFavorita: ["cocine"], reparto: "si", funciona: ["turnamos"], quePasa: ["x"] });
    expect(a.funciona).toEqual(["turnamos"]);
    expect(a.quePasa).toBeUndefined();
    const b = S4.resultado({ ayudaFavorita: [], reparto: "no", quePasa: ["servicio_yo_mas"], acuerdoAgregado: true });
    expect(b).toMatchObject({ quePasa: ["servicio_yo_mas"], acuerdoAgregado: true });
  });
});

describe("retos en la rutina", () => {
  const lunes = new Date(2026, 11, 7, 10, 0).getTime();
  it("crea el reto con el campo de su semilla", () => {
    const r = crearRetoRutina({ tipo: "regalos", campoTexto: "idea", texto: "Su café favorito", cuando: "hoy", presupuesto: "pequeno", ahora: lunes });
    expect(r).toMatchObject({ tipo: "regalos", idea: "Su café favorito", presupuesto: "pequeno", estado: "pendiente" });
    expect(textoReto(r)).toBe("Su café favorito");
    const s = crearRetoRutina({ tipo: "actos_servicio", campoTexto: "accion", texto: "Lavar los platos", cuando: "este_fin", ahora: lunes });
    expect(s.presupuesto).toBeUndefined();
    expect(textoReto(s)).toBe("Lavar los platos");
  });
  it("pendiente → fila; vencido → check-in; hecho hoy se queda; no pude desaparece", () => {
    const r = crearRetoRutina({ tipo: "regalos", campoTexto: "idea", texto: "x", cuando: "hoy", ahora: lunes });
    expect(retosEnRutina([r], "2026-12-07", lunes)[0].vencido).toBe(false);
    expect(retosEnRutina([r], "2026-12-07", lunes + 12 * 3600000)[0].vencido).toBe(true);
    expect(retosEnRutina([{ ...r, estado: "hecho", hechoFecha: "2026-12-07" }], "2026-12-07")).toHaveLength(1);
    expect(retosEnRutina([{ ...r, estado: "hecho", hechoFecha: "2026-12-07" }], "2026-12-08")).toHaveLength(0);
    expect(retosEnRutina([{ ...r, estado: "no_pude" }], "2026-12-07")).toHaveLength(0);
  });
});

import { CONTACTO_ANTERIOR as S5 } from "../lessons/semilla5Anterior.config"; // sus misiones en curso siguen funcionando
import { opcionDesactivada } from "./leccionFlow";

describe("Semilla no.5: opciones de contacto", () => {
  const p = S5.pantallas.contacto;
  it("'Prefiero poco contacto' es excluyente en los dos sentidos", () => {
    expect(alternarOpcion(p, ["abrazos", "besos"], "poco_contacto")).toEqual(["poco_contacto"]);
    expect(alternarOpcion(p, ["poco_contacto"], "mano")).toEqual(["mano"]);
    expect(alternarOpcion(p, ["poco_contacto"], "poco_contacto")).toEqual([]);
  });
  it("máximo 5; al llegar, las demás se desactivan hasta quitar una", () => {
    const cinco = ["abrazos", "mano", "besos", "pelo", "masajes"];
    expect(alternarOpcion(p, cinco, "cerca")).toEqual(cinco);
    expect(opcionDesactivada(p, cinco, "cerca")).toBe(true);
    expect(opcionDesactivada(p, cinco, "abrazos")).toBe(false);
    expect(opcionDesactivada(p, cinco.slice(0, 4), "cerca")).toBe(false);
  });
  it("Continuar necesita al menos una opción en 02, 03 y 04", () => {
    for (const id of ["contacto", "disfrutas", "espacio"]) {
      const q = S5.pantallas[id];
      expect(puedeContinuar(q, { respuestas: {} })).toBe(false);
      expect(puedeContinuar(q, { respuestas: { [q.campo]: [q.opciones[0].id] } })).toBe(true);
    }
  });
});

describe("caminos de la Semilla no.5", () => {
  const conTextos = { ...S5, razones: { contacto_quisiera_mas: "Más", contacto_quisiera_menos: "Menos" } };
  it("02 → 03 → 04 → 05", () => {
    expect(siguientePantalla(S5, "contacto", {})).toBe("disfrutas");
    expect(siguientePantalla(S5, "disfrutas", {})).toBe("espacio");
    expect(siguientePantalla(S5, "espacio", {})).toBe("como_te_sientes");
  });
  it("Me gusta así → elige → sembrada", () => {
    const r = { comoSeSiente: "me_gusta_asi" };
    expect(siguientePantalla(conTextos, "como_te_sientes", r)).toBe("elige");
    expect(siguientePantalla(S5, "elige", r)).toBe("sembrada");
  });
  it("Quisiera más / menos → ReasonCard (si tiene texto) → elige", () => {
    for (const comoSeSiente of ["quisiera_mas", "quisiera_menos"]) {
      const r = { comoSeSiente };
      const sinTextos = { ...S5, razones: { contacto_quisiera_mas: "TODO_TEXTO", contacto_quisiera_menos: "TODO_TEXTO" } };
      expect(siguientePantalla(sinTextos, "como_te_sientes", r)).toBe("elige");
      expect(siguientePantalla(S5, "como_te_sientes", r)).toBe("razones");
      expect(siguientePantalla(conTextos, "como_te_sientes", r)).toBe("razones");
      expect(razonesVisibles(conTextos, r)).toEqual([`contacto_${comoSeSiente}`]);
      expect(siguientePantalla(conTextos, "razones", r)).toBe("elige");
    }
  });
  it("Es complicado → cierre sin reto → fin (nunca pasa por elige)", () => {
    const r = { comoSeSiente: "es_complicado" };
    expect(siguientePantalla(conTextos, "como_te_sientes", r)).toBe("complicado");
    expect(S5.pantallas.complicado.tipo).toBe("cierre_sin_reto");
    expect(siguientePantalla(S5, "complicado", r)).toBeNull();
  });
  it("elige: lista fija, y necesita acción y cuándo", () => {
    expect(S5.pantallas.elige.opciones.map(o => o.label)).toEqual([
      "Preguntarle cómo le gusta que le abrace", "Ofrecerle la mano al caminar", "Respetar su momento de espacio",
    ]);
    expect(puedeContinuar(S5.pantallas.elige, { eleccion: { accion: "mano_caminar" } })).toBe(false);
    expect(puedeContinuar(S5.pantallas.elige, { eleccion: { accion: "mano_caminar", cuando: "esta_semana" } })).toBe(true);
  });
  it("resultado: datos de la semilla; 'Otro' solo con texto; comoSeSiente no se comparte", () => {
    const res = S5.resultado({ contactoFavorito: ["abrazos"], momentosDisfruta: ["despertar"], momentosEspacio: ["otro"], espacioOtro: "  Al manejar ", comoSeSiente: "es_complicado" });
    expect(res).toMatchObject({ contactoFavorito: ["abrazos"], momentosDisfruta: ["despertar"], momentosEspacio: ["otro"], espacioOtro: "Al manejar", comoSeSiente: "es_complicado" });
    expect(res.completadaEn).toBeTruthy();
    expect(S5.resultado({ momentosEspacio: ["otro"], espacioOtro: "  " }).espacioOtro).toBeUndefined();
    expect(S5.compartir).not.toContain("comoSeSiente");
  });
  it("el reto va a la rutina como contacto_fisico con 'accion'", () => {
    const r = crearRetoRutina({ tipo: S5.reto.tipo, campoTexto: S5.reto.campoTexto, texto: "Ofrecerle la mano al caminar", cuando: "esta_semana" });
    expect(r).toMatchObject({ tipo: "contacto_fisico", accion: "Ofrecerle la mano al caminar", cuando: "esta_semana", estado: "pendiente" });
  });
});

import { respuestasCompartibles, mochiSemilla } from "./leccionFlow";

describe("Semilla no.5: mochi de respuestas compartidas", () => {
  const res = S5.resultado({ contactoFavorito: ["abrazos"], momentosDisfruta: ["despertar"], momentosEspacio: ["otro"], espacioOtro: "Al manejar", comoSeSiente: "quisiera_menos" });
  it("solo se comparten 02, 03 y 04; comoSeSiente y la fecha no", () => {
    const c = respuestasCompartibles(S5, res);
    expect(c).toEqual({ contactoFavorito: ["abrazos"], momentosDisfruta: ["despertar"], momentosEspacio: ["otro"], espacioOtro: "Al manejar" });
    expect(c.comoSeSiente).toBeUndefined();
    expect(c.completadaEn).toBeUndefined();
  });
  it("cada mitad necesita semilla terminada + respuestas; se abre con las dos", () => {
    const yo = { a: 1 }, ella = { b: 2 };
    expect(mochiSemilla(undefined, "owner", "partner")).toEqual({ mia: null, suya: null, abierto: false });
    expect(mochiSemilla({ owner: true, respuestas: { owner: yo } }, "owner", "partner")).toEqual({ mia: yo, suya: null, abierto: false });
    // la pareja guardó respuestas pero no ha terminado: su mitad no cuenta
    expect(mochiSemilla({ owner: true, respuestas: { owner: yo, partner: ella } }, "owner", "partner").abierto).toBe(false);
    expect(mochiSemilla({ owner: true, partner: true, respuestas: { owner: yo, partner: ella } }, "owner", "partner")).toEqual({ mia: yo, suya: ella, abierto: true });
  });
});
