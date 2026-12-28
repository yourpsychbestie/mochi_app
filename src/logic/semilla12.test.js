import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, SEMILLAS_RETIRADAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_12 as S, MISIONES_12, STOP, TIPP } from "../lessons/semilla12.config";
import { SEMILLA_DBT } from "../lessons/semillaDbt.config";
import { configPractica } from "../lessons/componentes/SemillaCompletada";
import { respuestasCompartibles, puedeContinuar, suyaVisible, siguientePantalla, sinCamposLocales, valor, tocarEnOrden, ordenTerminado, crearRetoRutina } from "./leccionFlow";
import { palabrasPropuestas, nuestraPalabra, elegirPalabra, subio } from "./semilla12";
import { TODO_TEXTO } from "../lessons/textos";

const P = S.pantallas;

describe("Semilla no.12 conectada al Camino", () => {
  it("ocupa la parada de la semilla DBT anterior, que queda retirada", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(SEMILLAS_SUELTAS).not.toContain(SEMILLA_DBT);
    expect(SEMILLAS_RETIRADAS).toContain(SEMILLA_DBT);
    expect(semillaDeLeccion("emotional_regulation")).toBe(S);
    expect(TODAS_SEMILLAS.filter(s => s.caminoId === "emotional_regulation")).toEqual([S]);
    expect(TODAS_SEMILLAS.filter(s => s.reto?.tipo === "dbt")).toEqual([S]);
  });
  it("todas las pantallas existen y son 6 pasos (la lectura y la misión no cuentan)", () => {
    for (const p of Object.values(P)) if (typeof p.siguiente === "string") expect(P[p.siguiente]).toBeTruthy();
    expect([...new Set(Object.values(P).map(p => p.paso).filter(Boolean))]).toEqual([1, 2, 3, 4, 5, 6]);
    expect(S.totalPasos).toBe(6);
    expect(P.lectura.paso).toBeUndefined();
    expect(P.mision.paso).toBeUndefined();
  });
  it("sin textos pendientes y sin cursivas", () => {
    const todo = JSON.stringify(S);
    expect(todo).not.toContain(TODO_TEXTO);
    expect(todo).not.toMatch(/italic|<i>|<em>/);
  });
  it("recorre todo en orden", () => {
    const r = { respiracion: "hecho", tipp: "respiracion" };
    const vistas = [];
    let id = S.inicio;
    while (id) { vistas.push(id); id = siguientePantalla(S, id, r); }
    expect(vistas).toEqual(["portada", "lectura", "cuandoExploto", "stop", "respira_antes", "respira", "respira_despues", "tipp", "validar", "plan", "mision", "sembrada"]);
  });
});

describe("Semilla no.12 · lección (texto exacto)", () => {
  it("dos tarjetas con un ejemplo, con autor", () => {
    expect(P.lectura.tarjetas.map(t => t.titulo)).toEqual(["🧘 Calma antes de explotar", "🛑 Así se ve frenar en 4 pasos"]);
    expect(P.lectura.tarjetas[0].autor).toBe("Basado en la terapia dialéctica conductual (DBT) de Marsha Linehan");
    expect(P.lectura.boton).toBe("A practicar");
  });
  it("los 4 pasos y las 4 formas de calmarse llevan su número y su texto", () => {
    expect(STOP.letras.map(l => `${l.letra} · ${l.nombre}`)).toEqual(["1 · Frena", "2 · Toma distancia", "3 · Observa", "4 · Elige qué hacer"]);
    expect(TIPP.letras.map(l => l.letra).join("")).toBe("1234");
    expect(TIPP.letras.map(l => l.id)).toEqual(["temperatura", "ejercicio", "respiracion", "musculos"]);
    expect(TIPP.letras[0].texto).toContain("Si tienes algún problema del corazón, consulta antes con tu médico.");
    // El ejemplo usa los mismos pasos, en el mismo orden
    expect(P.lectura.tarjetas[1].letras.map(l => l.nombre)).toEqual(STOP.letras.map(l => l.nombre));
  });
});

describe("Semilla no.12 · pasos", () => {
  it("paso 1: la misma tarjeta para todas, menos 'Prefiero no contestar'", () => {
    expect(P.cuandoExploto.retro.texto).toBe("Lo que hagas hoy tiene sentido. Aquí vas a sumar herramientas.");
    expect(P.cuandoExploto.opciones.at(-1)).toMatchObject({ id: "prefiero_no", sinRetro: true });
  });
  it("paso 2: STOP se acomoda solo en orden y termina", () => {
    const p = P.stop;
    expect(p.revueltas).not.toEqual(p.tarjetas.map(t => t.id));
    let e = tocarEnOrden(p, {}, "O");
    expect(e).toEqual({ puestas: [], ultima: { id: "O", ok: false } });
    for (const id of ["S", "T", "O", "P"]) e = tocarEnOrden(p, e, id);
    expect(ordenTerminado(p, e)).toBe(true);
    expect(tocarEnOrden(p, e, "S")).toBe(e);
    expect(puedeContinuar(p, { respuestas: { stop: { terminado: true } } })).toBe(true);
    expect(puedeContinuar(p, { respuestas: {} })).toBe(false);
  });
  it("paso 3: 'Luego' se salta la segunda escala", () => {
    expect(siguientePantalla(S, "respira", { respiracion: "luego" })).toBe("tipp");
    expect(siguientePantalla(S, "respira", { respiracion: "hecho" })).toBe("respira_despues");
    expect(P.respira).toMatchObject({ inhala: 4, exhala: 6, rondas: 6, saltar: "Luego", valorSaltar: "luego" });
  });
  it("paso 3: la tarjeta depende de si subió", () => {
    expect(subio(2, 4)).toBe(true);
    expect(subio(3, 3)).toBe(false);
    expect(valor(P.respira_despues.retro, { respiraAntes: 2, respiraDespues: 4 }).texto).toBe("Eso hace tu cuerpo cuando exhalas más largo.");
    expect(valor(P.respira_despues.retro, { respiraAntes: 4, respiraDespues: 3 }).texto).toBe("A veces toma más de un minuto. Puedes repetirlo cuando quieras.");
  });
  it("paso 4: precaución y 'Entendido' en Temperatura e Intenso ejercicio", () => {
    expect(valor(P.tipp.boton, { tipp: "temperatura" })).toBe("Entendido");
    expect(valor(P.tipp.boton, { tipp: "ejercicio" })).toBe("Entendido");
    expect(valor(P.tipp.boton, { tipp: "musculos" })).toBe("Continuar");
    expect(P.tipp.opciones.find(o => o.id === "temperatura").retro.texto).toBe("Si tienes algún problema del corazón, consulta antes con tu médico.");
    expect(P.tipp.opciones.find(o => o.id === "musculos").retro.texto).toBe("Guárdala para cuando la emoción esté muy alta.");
  });
  it("paso 5: dos que validan y dos que no; al final la tarjeta de la lección", () => {
    expect(P.validar.tarjetas.filter(t => t.caja === "valida").map(t => t.id)).toEqual(["entiendo", "te_dolio"]);
    expect(P.validar.final.titulo).toBe("💚 Reconocer antes de solucionar");
  });
  it("paso 6: basta con una de las dos partes", () => {
    expect(puedeContinuar(P.plan, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.plan, { respuestas: { meAyuda: ["abrazo"] } })).toBe(true);
    expect(puedeContinuar(P.plan, { respuestas: { palabraPropuesta: "Tiempo" } })).toBe(true);
    expect(P.plan.chips.max).toBe(2);
  });
});

describe("Semilla no.12 · privacidad", () => {
  const r = { cuandoExploto: "silencio", stop: { terminado: true }, respiraAntes: 2, respiraDespues: 4, respiracion: "hecho", tipp: "temperatura",
    validar: { terminado: true }, meAyuda: ["abrazo", "suave"], palabraPropuesta: " Pausa panda ", tablero: { colocadas: {} }, stopJuego: { puestas: [] } };
  it("solo comparte el plan de emergencia", () => {
    const res = S.resultado(r);
    expect(respuestasCompartibles(S, res)).toEqual({ meAyuda: ["abrazo", "suave"], palabraPropuesta: "Pausa panda", palabraElegida: null, palabraElegidaEn: null });
    expect(res).toMatchObject({ cuandoExploto: "silencio", tipp: "temperatura", respiracion: { antes: 2, despues: 4, estado: "hecho" } });
  });
  it("los tableros de los juegos no se guardan en la cuenta", () => {
    expect(Object.keys(sinCamposLocales(r, S.soloLocal))).not.toContain("tablero");
    expect(Object.keys(sinCamposLocales(r, S.soloLocal))).not.toContain("stopJuego");
  });
  it("todo saltado: sin undefined", () => {
    const v = S.resultado({ cuandoExploto: "prefiero_no", respiracion: "luego", respiraAntes: 3, meAyuda: null, palabraPropuesta: null });
    expect(JSON.parse(JSON.stringify(v))).toEqual(v);
    expect(v.respiracion).toEqual({ antes: 3, despues: null, estado: "luego" });
    expect(v.meAyuda).toEqual([]);
  });
  it("el plan de la pareja se ve solo si los dos contestaron", () => {
    const suyas = { meAyuda: ["espacio"], palabraPropuesta: "Tiempo" };
    expect(suyaVisible(P.plan, {}, suyas)).toBe(null);
    expect(suyaVisible(P.plan, { meAyuda: ["abrazo"] }, suyas)).toEqual(suyas);
    // Quien hizo la semilla DBT anterior no tiene plan: no se junta nada
    expect(suyaVisible(P.plan, { meAyuda: ["abrazo"] }, { reflexionTecnica: "STOP" })).toBe(null);
  });
});

describe("Semilla no.12 · Nuestra palabra", () => {
  it("con una sola propuesta, esa es la de los dos", () => {
    expect(nuestraPalabra({ palabraPropuesta: "Tiempo" }, {})).toBe("Tiempo");
    expect(nuestraPalabra({}, { palabraPropuesta: "Pausa panda" })).toBe("Pausa panda");
  });
  it("con dos y nadie ha elegido, ninguna; gana la que se tocó al último", () => {
    const mias = { palabraPropuesta: "Tiempo" };
    const suyas = { palabraPropuesta: "Pausa panda" };
    expect(nuestraPalabra(mias, suyas)).toBe(null);
    const a = { ...mias, ...elegirPalabra("Tiempo", Date.UTC(2026, 11, 16, 10)) };
    const b = { ...suyas, ...elegirPalabra("Pausa panda", Date.UTC(2026, 11, 16, 11)) };
    expect(nuestraPalabra(a, b)).toBe("Pausa panda");
    expect(nuestraPalabra({ ...a, ...elegirPalabra("Tiempo", Date.UTC(2026, 11, 16, 12)) }, b)).toBe("Tiempo");
  });
  it("la misma palabra propuesta por los dos aparece una vez", () => {
    expect(palabrasPropuestas({ palabraPropuesta: "Tiempo" }, { palabraPropuesta: "tiempo " })).toEqual([{ texto: "Tiempo", quien: "yo" }]);
    expect(nuestraPalabra({ palabraPropuesta: "Tiempo" }, { palabraPropuesta: "tiempo" })).toBe("Tiempo");
  });
  it("una elegida que ya no está entre las propuestas no cuenta", () => {
    expect(nuestraPalabra({ palabraPropuesta: "Tiempo", palabraElegida: "Otra", palabraElegidaEn: "2026-12-16" }, {})).toBe("Tiempo");
  });
});

describe("Semilla no.12 · misión y completada", () => {
  it("tres misiones; la respiración fija 'Esta semana'", () => {
    expect(MISIONES_12.map(m => m.label)).toEqual(["Practicar 1 minuto de respiración", "Usar los 4 pasos para frenar", "Reconocer lo que siente antes de solucionar"]);
    expect(MISIONES_12[0].fija).toEqual({ cuando: "esta_semana" });
    expect(P.mision.boton).toBe("Agregar a mi rutina");
  });
  it("el reto va a la rutina personal con tipo dbt y su fecha", () => {
    const ahora = new Date(2026, 11, 16, 10).getTime();
    const reto = crearRetoRutina({ ...S.reto, texto: "Usar los 4 pasos para frenar", cuando: "hoy", ahora });
    expect(reto).toMatchObject({ tipo: "dbt", accion: "Usar los 4 pasos para frenar", cuando: "hoy", estado: "pendiente" });
    expect(new Date(reto.venceEn).getDate()).toBe(16);
  });
  it("'Respirar ahora' abre la respiración sola, sin escalas", () => {
    const c = configPractica(S);
    expect(Object.keys(c.pantallas)).toEqual(["respira"]);
    expect(c.pantallas.respira).toMatchObject({ fin: true, siguiente: null });
    expect(c.pantallas.respira.saltar).toBeUndefined();
  });
  it("REFLEXIONEN JUNTOS y las tarjetas de STOP y TIPP en la completada", () => {
    expect(S.completada.platicar.titulo).toBe("🤔 REFLEXIONEN JUNTOS");
    expect(S.completada.consulta).toEqual([STOP, TIPP]);
  });
});
