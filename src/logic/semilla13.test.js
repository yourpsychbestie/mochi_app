import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_13 as S, misionesCnv, fraseDe, partesMensaje, SENTIMIENTOS, NECESIDADES } from "../lessons/semilla13.config";
import { configArmar } from "../lessons/componentes/SemillaCompletada";
import { respuestasCompartibles, puedeContinuar, siguientePantalla, sinCamposLocales, suyaVisible, fraseActual, valor, crearRetoRutina } from "./leccionFlow";
import { tieneAbsolutos, esPregunta, armarFrase, pensamientoParaHablar, guardarMensaje, cambiarMensaje, borrarMensaje } from "./semilla13";
import { TODO_TEXTO } from "../lessons/textos";

const P = S.pantallas;

describe("Semilla no.13 conectada al Camino", () => {
  it("ocupa la parada vieja de Comunicación No Violenta (etapa 2)", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("couples_communication")).toBe(S);
    expect(TODAS_SEMILLAS.filter(s => s.reto?.tipo === "cnv")).toEqual([S]);
  });
  it("6 pasos (la lectura y la misión no cuentan) y todas las pantallas existen", () => {
    for (const p of Object.values(P)) {
      if (typeof p.siguiente === "string") expect(P[p.siguiente]).toBeTruthy();
      if (p.saltarA) expect(P[p.saltarA]).toBeTruthy();
    }
    expect([...new Set(Object.values(P).map(p => p.paso).filter(Boolean))]).toEqual([1, 2, 3, 4, 5, 6]);
    expect(P.lectura.paso).toBeUndefined();
    expect(P.mision.paso).toBeUndefined();
  });
  it("sin textos pendientes y sin cursivas", () => {
    const todo = JSON.stringify([S, misionesCnv({}), misionesCnv({ mensajes: [{ id: "a", frase: "x" }] })]);
    expect(todo).not.toContain(TODO_TEXTO);
    expect(todo).not.toMatch(/italic|<i>|<em>/);
  });
  it("la lección tiene sus bloques en orden, con el número grande en los 4 pasos", () => {
    const t = P.lectura.tarjetas;
    expect(t.map(x => x.titulo)).toEqual([
      "💬 Comunicación No Violenta", "👁️ Observar sin evaluar", "💙 Identificar sentimientos", "🌱 Reconocer necesidades",
      "🙏 Pedir algo concreto", "✨ Todo junto", "🤔 REFLEXIONEN JUNTOS",
    ]);
    expect(t.map(x => x.numero ?? null)).toEqual([null, "1", "2", "3", "4", null, null]);
    expect(t[0].autor).toBe("Marshall Rosenberg · Comunicación No Violenta");
    expect(t[4].texto).toMatch(/que propongan otra cosa juntos\.$/);
  });
  it("recorre todo en orden", () => {
    const vistas = [];
    let id = S.inicio;
    while (id) { vistas.push(id); id = siguientePantalla(S, id, {}); }
    expect(vistas).toEqual(["portada", "lectura", "observacion", "sentimiento", "necesidad_1", "necesidad_2", "necesidad_3", "peticion",
      "c_paso", "c_siento", "c_necesito", "c_pido", "c_frase", "cuesta", "mision", "sembrada"]);
  });
  it("cada juego tiene su propio tablero, y ninguno se guarda en la cuenta", () => {
    const tableros = ["observacion", "sentimiento", "peticion"].map(id => P[id].campoTablero);
    expect(new Set(tableros).size).toBe(3);
    for (const t of tableros) expect(S.soloLocal).toContain(t);
    expect(sinCamposLocales({ tablero_observacion: {}, meCuesta: "pedir" }, S.soloLocal)).toEqual({ meCuesta: "pedir" });
  });
});

describe("Semilla no.13 · juegos y necesidades", () => {
  it("cada tarjeta va a una caja que existe", () => {
    for (const id of ["observacion", "sentimiento", "peticion"]) {
      const cajas = P[id].cajas.map(c => c.id);
      for (const t of P[id].tarjetas) expect(cajas).toContain(t.caja);
    }
  });
  it("las necesidades no tienen respuesta equivocada: la misma tarjeta con lo que dice la lección", () => {
    for (const id of ["necesidad_1", "necesidad_2", "necesidad_3"]) {
      expect(P[id].retro.texto).toBe("Puede ser. Cada quien conoce su necesidad. Lo importante es nombrarla.");
      expect(P[id].retro.cita).toMatch(/^La lección dice: /);
      expect(P[id].opciones.every(o => !o.retro)).toBe(true);
    }
  });
});

describe("Semilla no.13 · constructor", () => {
  it("avisa con 'siempre' o 'nunca' sin bloquear", () => {
    expect(tieneAbsolutos("Siempre llegas tarde")).toBe(true);
    expect(tieneAbsolutos("nunca me ayudas")).toBe(true);
    expect(tieneAbsolutos("Esta semana llegaste tarde")).toBe(false);
    expect(tieneAbsolutos("Siempreviva")).toBe(false);
    const r = { cPaso: { texto: "Nunca me ayudas" } };
    expect(valor(P.c_paso.aviso, r)).toBeTruthy();
    expect(puedeContinuar(P.c_paso, { respuestas: r })).toBe(true);
  });
  it("avisa si la petición no es pregunta", () => {
    expect(esPregunta("¿Podríamos platicar hoy?")).toBe(true);
    expect(esPregunta("¿Podríamos platicar hoy? ")).toBe(true);
    expect(esPregunta("Ya cambia")).toBe(false);
    expect(valor(P.c_pido.aviso, { cPido: { texto: "Ya cambia" } })).toMatch(/^Una petición deja espacio/);
    expect(valor(P.c_pido.aviso, { cPido: { texto: "¿Podríamos…?" } })).toBe(null);
    expect(valor(P.c_pido.aviso, {})).toBe(null);
  });
  it("arma la frase con sustantivos, sin punto doble", () => {
    expect(armarFrase({ paso: "Esta semana los platos se quedaron en el fregadero tres noches.", sentimiento: "cansancio", necesidad: "sentir que somos equipo", pido: "¿Podríamos hacer un plan?" }))
      .toBe("Esta semana los platos se quedaron en el fregadero tres noches. Siento cansancio, porque necesito sentir que somos equipo. ¿Podríamos hacer un plan?");
    const r = { cPaso: { texto: "Ayer llegaste tarde" }, cSiento: "otro", cSientoOtro: " decepción ", cNecesito: "respeto", cPido: { texto: "¿Me avisas?" } };
    expect(fraseDe(r)).toBe("Ayer llegaste tarde. Siento decepción, porque necesito respeto. ¿Me avisas?");
    expect(partesMensaje(r)).toMatchObject({ sentimiento: "decepción", necesidad: "respeto" });
  });
  it("las listas son sustantivos sin género", () => {
    expect(SENTIMIENTOS).toContain("cansancio");
    expect(NECESIDADES).toContain("tiempo para los dos");
    expect(NECESIDADES).not.toContain("tiempo juntos");
  });
  it("la frase se edita a mano y se vuelve a armar si cambia una parte", () => {
    const r = { cPaso: { texto: "Ayer" }, cSiento: "miedo" };
    const base = P.c_frase.armar(r);
    const editada = { ...r, cFrase: { texto: "Mi versión", base } };
    expect(fraseActual(P.c_frase, editada)).toBe("Mi versión");
    expect(fraseActual(P.c_frase, { ...editada, cSiento: "enojo" })).toBe("Ayer. Siento enojo.");
  });
  it("guardar agrega el mensaje, y volver a guardar lo reemplaza", () => {
    const r = { cPaso: { texto: "Ayer" }, cSiento: "miedo", cNecesito: "apoyo", cPido: { texto: "¿Me abrazas?" } };
    const uno = P.c_frase.guardar(r, "Frase 1");
    expect(uno.mensajes).toHaveLength(1);
    expect(uno.mensajes[0]).toMatchObject({ id: uno.cMensajeId, frase: "Frase 1", dicho: false, sentimiento: "miedo", necesidad: "apoyo", pido: "¿Me abrazas?" });
    const dos = P.c_frase.guardar({ ...r, ...uno }, "Frase 2");
    expect(dos.mensajes).toHaveLength(1);
    expect(dos.mensajes[0].frase).toBe("Frase 2");
  });
  it("'Saltar' en cualquier pantalla del constructor lleva al paso 6", () => {
    for (const id of ["c_paso", "c_siento", "c_necesito", "c_pido", "c_frase"]) {
      expect(P[id].saltar).toBe("Saltar");
      expect(P[id].saltarA).toBe("cuesta");
    }
  });
  it("'Armar otro mensaje' termina con el mensaje nuevo", () => {
    const c = configArmar(S);
    expect(c.inicio).toBe("c_paso");
    expect(c.pantallas.c_frase.fin).toBe(true);
    expect(c.resultado({ mensajes: [{ id: "a" }, { id: "b" }] })).toEqual({ id: "b" });
    expect(c.resultado({})).toBe(null);
  });
});

describe("Semilla no.13 · Semilla 10", () => {
  const lecciones = { semilla10: { investigaciones: [
    { pensamiento: "No le importo", tipo: "hablar", fecha: "2026-12-01T00:00:00Z" },
    { pensamiento: "Me ignora", tipo: "hablar", fecha: "2026-12-10T00:00:00Z" },
    { pensamiento: "Llegó tarde a propósito", tipo: "malentendido", fecha: "2026-12-15T00:00:00Z" },
  ] } };
  it("muestra el pensamiento más reciente marcado como 'necesitamos hablar'", () => {
    expect(pensamientoParaHablar(lecciones)).toBe("Me ignora");
    expect(valor(P.c_paso.deOtras, S.deOtras(lecciones))).toBe("En el detective escribiste: Me ignora");
  });
  it("sin Semilla 10, el paso funciona igual", () => {
    expect(pensamientoParaHablar({})).toBe(null);
    expect(valor(P.c_paso.deOtras, S.deOtras({}))).toBe(null);
  });
});

describe("Semilla no.13 · privacidad y misión", () => {
  it("solo comparte lo que le cuesta más", () => {
    const r = S.resultado({ meCuesta: "pedir", mensajes: [{ id: "a", frase: "secreto" }], necesidad_r1: "conexion", observacion: { terminado: true } });
    expect(respuestasCompartibles(S, r)).toEqual({ meCuesta: "pedir" });
    expect(r).toMatchObject({ juegos: { observacion: true, sentimiento: false, peticion: false }, necesidades: { r1: "conexion", r2: null, r3: null } });
  });
  it("todo saltado: sin undefined", () => {
    const v = S.resultado({});
    expect(JSON.parse(JSON.stringify(v))).toEqual(v);
    expect(v).toMatchObject({ mensajes: [], meCuesta: null });
  });
  it("lo de la pareja se ve solo si los dos contestaron", () => {
    expect(suyaVisible(P.cuesta, {}, { meCuesta: "sentir" })).toBe(null);
    expect(suyaVisible(P.cuesta, { meCuesta: "pedir" }, { meCuesta: "sentir" })).toBe("sentir");
  });
  it("'Decir el mensaje que armé' solo si guardó uno", () => {
    expect(misionesCnv({}).map(m => m.id)).toEqual(["cuatro_pasos", "siempre_nunca", "peticion"]);
    const conMensaje = misionesCnv({ mensajes: [{ id: "m1", frase: "Mi frase" }] });
    expect(conMensaje.map(m => m.id)).toEqual(["decir", "siempre_nunca", "peticion"]);
    expect(conMensaje[0]).toMatchObject({ detalle: "Mi frase", mensajeId: "m1" });
  });
  it("el reto guarda el mensaje y 'Lo hice' lo marca como dicho", () => {
    const op = misionesCnv({ mensajes: [{ id: "m1", frase: "Mi frase" }] })[0];
    const reto = crearRetoRutina({ tipo: S.reto.tipo, campoTexto: S.reto.campoTexto, texto: op.label, cuando: "hoy", extra: S.reto.extra(op), vence: S.reto.vence });
    expect(reto).toMatchObject({ tipo: "cnv", accion: "Decir el mensaje que armé", mensajeId: "m1", estado: "pendiente" });
    const mias = { mensajes: [{ id: "m1", dicho: false }, { id: "m2", dicho: false }] };
    expect(S.reto.alHecho(mias, reto).mensajes).toEqual([{ id: "m1", dicho: true }, { id: "m2", dicho: false }]);
    expect(S.reto.alHecho(mias, { tipo: "cnv" })).toBe(mias);
  });
  it("mis mensajes: editar, marcar y borrar", () => {
    let l = guardarMensaje([], { id: "a", frase: "x" });
    l = cambiarMensaje(l, "a", { frase: "y", dicho: true });
    expect(l).toEqual([{ id: "a", frase: "y", dicho: true }]);
    expect(borrarMensaje(l, "a")).toEqual([]);
  });
});
