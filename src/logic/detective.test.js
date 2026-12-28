import { describe, it, expect } from "vitest";
import { SEMILLA_TCC10 as S } from "../lessons/semilla10.config";
import { TCC10_ANTERIOR } from "../lessons/semilla10Anterior.config";
import { SEMILLAS_RETIRADAS, TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { RAICES_CUSTOM_ICONS, RAICES_TEXTO_MAX } from "../content/raices";
import { visto, trucosVistos, trucoAbierto, abrirTruco, cartas, agregarCarta, moverCarta, quitarCarta, tableroLleno, cambio, ahoraVeo, habitoElegido, caso, unirCasos, retomarAnterior } from "./detective";
import { puedeContinuar, siguientePantalla, responderEscena, valor, crearRetoRutina } from "./leccionFlow";
import { crearHabitoSemilla, agregarHabitoSemilla } from "./raices";
import { pensamientoParaHablar } from "./semilla13";

const P = S.pantallas;
const r0 = { loQuePaso: "Canceló la cena", pensamiento: "No le importo", intensidadAntes: 4 };
const lleno = { ...r0, visto: "ignorando", cartas: [{ id: "a", texto: "Dijo que salió tarde", va: "pista" }], sobres: { amistad: "Pregúntale" }, otraExplicacion: "Tuvo un día pesado", intensidadDespues: 2, tipo: "malentendido" };

describe("recorrido", () => {
  it("las 11 pantallas en orden", () => {
    const orden = [S.inicio];
    while (siguientePantalla(S, orden.at(-1), {})) orden.push(siguientePantalla(S, orden.at(-1), {}));
    expect(orden).toEqual(["portada", "visto", "trucos", "atrapa", "ejemplo", "caso", "pistas", "sobres", "cierre", "rutina", "final"]);
    expect(Object.keys(P)).toEqual(orden);
    expect(S.repetir).not.toContain("ejemplo"); // al investigar otra idea ya no se repite
  });
  it("lo necesario se pide; buscar otra explicación nunca es obligatorio", () => {
    for (const id of ["visto", "caso", "cierre"]) expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(false);
    for (const id of ["visto", "caso", "cierre"]) expect(puedeContinuar(P[id], { respuestas: lleno }), id).toBe(true);
    for (const id of ["trucos", "pistas", "sobres", "rutina"]) expect(puedeContinuar(P[id], { respuestas: {} }), id).toBe(true);
  });
  it("con algo escrito sin acomodar, primero elige dónde va", () => {
    expect(puedeContinuar(P.pistas, { respuestas: { ...r0, borrador: "Algo" } })).toBe(false);
  });
});

describe("el caso del visto", () => {
  it("cada idea cambia lo que siente y hace", () => {
    expect(visto(P.visto, { visto: "ignorando" })).toMatchObject({ siente: "Enojo", hace: "Contesto cortante" });
    expect(new Set(P.visto.opciones.map(o => o.siente)).size).toBe(3);
    expect(visto(P.visto, {})).toBeNull();
  });
  it("una propia necesita idea y emoción", () => {
    const r = { visto: "otra", vistoOtra: " se quedó sin pila. " };
    expect(visto(P.visto, r)).toMatchObject({ piensa: "Se quedó sin pila", siente: null });
    expect(puedeContinuar(P.visto, { respuestas: r })).toBe(false);
    expect(puedeContinuar(P.visto, { respuestas: { ...r, vistoEmocion: "calma" } })).toBe(true);
    expect(puedeContinuar(P.visto, { respuestas: { visto: "otra", vistoOtra: " ", vistoEmocion: "calma" } })).toBe(false);
  });
});

describe("los 5 trucos y el juego", () => {
  it("el primero viene abierto y se cuentan sin repetir", () => {
    expect(trucoAbierto(P.trucos, {}).id).toBe("adivinar");
    let r = abrirTruco(P.trucos, {}, "siempre");
    r = { ...r, ...abrirTruco(P.trucos, r, "siempre") };
    expect(trucoAbierto(P.trucos, r).id).toBe("siempre");
    expect(trucosVistos(P.trucos, r)).toEqual(["adivinar", "siempre"]);
  });
  it("cada truco sale una vez, y el botón cambia en la última frase", () => {
    expect(P.atrapa.escenas.map(e => e.correcta).sort()).toEqual(P.trucos.trucos.map(t => t.id).sort());
    expect(P.atrapa.escenas.every(e => e.pista && P.atrapa.opciones.some(o => o.id === e.correcta))).toBe(true);
    expect(valor(P.atrapa.boton, {})).toBe("Siguiente frase");
    expect(valor(P.atrapa.boton, { juego: { idx: 4 } })).toBe("Continuar");
    expect(puedeContinuar(P.atrapa, { respuestas: responderEscena(P.atrapa, {}, "etiquetas") })).toBe(true); // equivocarse no detiene
  });
});

describe("pistas y suposiciones", () => {
  it("empieza con lo que pasó y lo que pensó", () => {
    expect(cartas(r0).map(c => [c.texto, c.va])).toEqual([["Canceló la cena", "pista"], ["No le importo", "suposicion"]]);
    expect(cartas({})).toEqual([]);
  });
  it("agregar, cambiar de lado y quitar", () => {
    let r = { ...r0, borrador: " ni ganas tenía. " };
    r = { ...r, ...agregarCarta(r, "suposicion", "x") };
    expect(r).toMatchObject({ borrador: "", cartas: [{ id: "x", texto: "Ni ganas tenía", va: "suposicion" }] });
    r = { ...r, ...moverCarta(r, "x") };
    expect(cartas(r).find(c => c.id === "x").va).toBe("pista");
    r = { ...r, ...moverCarta(r, "paso") };
    expect(cartas(r)[0].va).toBe("suposicion");
    expect(quitarCarta(r, "x")).toEqual({ cartas: [], lados: { paso: "suposicion" } });
  });
  it("sin repetidas ni vacías, y con límite", () => {
    expect(agregarCarta({ ...r0, borrador: "no le importo" }, "pista")).toEqual({ borrador: "" });
    expect(agregarCarta({ ...r0, borrador: "  " }, "pista")).toEqual({});
    const r = { ...r0, borrador: "Una más", cartas: Array.from({ length: 6 }, (_, i) => ({ id: `${i}`, texto: `c${i}`, va: "pista" })) };
    expect(tableroLleno(r)).toBe(true);
    expect(agregarCarta(r, "pista")).toEqual({});
  });
});

describe("cierre", () => {
  it("dice cómo cambió sin exigir que baje", () => {
    expect([cambio(4, 2), cambio(3, 3), cambio(2, 5), cambio(null, 2)]).toEqual(["Bajó de 4 a 2", "Sigue en 3", "Subió de 2 a 5", ""]);
  });
  it("si hay algo que hablar, la explicación amable no lo tapa", () => {
    expect(ahoraVeo(P.cierre, lleno)).toBe("Tuvo un día pesado");
    expect(ahoraVeo(P.cierre, { ...lleno, tipo: "hablar" })).toBe("Hay algo que quiero hablar");
    expect(ahoraVeo(P.cierre, { tipo: "malentendido" })).toBe("Fue un malentendido");
  });
  it("propone prepararlo a quien necesita hablar, y respeta lo que elija", () => {
    expect(habitoElegido(P.rutina, {}).id).toBe("pista");
    expect(habitoElegido(P.rutina, { tipo: "hablar" }).id).toBe("preparar");
    expect(habitoElegido(P.rutina, { tipo: "hablar", habito: "preguntar" }).id).toBe("preguntar");
  });
});

describe("a la rutina privada, no a acuerdos", () => {
  it("queda 14 días en «Yo»", () => {
    const h = crearHabitoSemilla({ semillaId: S.id, etiqueta: S.portada.etiqueta, habito: S.habitoYo(S.resultado(lleno)) }, "2026-12-24");
    expect(h).toMatchObject({ id: "s_semilla10", texto: "Buscar una pista antes de creerlo", hasta: "2027-01-07", sinAcuerdo: true });
    expect(agregarHabitoSemilla({}, h).seleccion).toEqual(["s_semilla10"]);
    expect(JSON.stringify(h)).not.toMatch(/importo|cena|undefined/);
    for (const k of ["acuerdo", "habito", "compartir", "mochi", "reto"]) expect(S[k], k).toBeUndefined();
  });
  it("cada hábito tiene ícono y cabe en Raíces", () => {
    for (const h of P.rutina.habitos) {
      expect(RAICES_CUSTOM_ICONS, h.id).toContain(h.icon);
      expect(h.texto.length).toBeLessThanOrEqual(RAICES_TEXTO_MAX);
    }
  });
});

describe("mis casos", () => {
  it("guarda el caso completo y nunca undefined", () => {
    expect(caso(lleno, 0)).toMatchObject({ loQuePaso: "Canceló la cena", pistas: ["Canceló la cena", "Dijo que salió tarde"], suposiciones: ["No le importo"], amiga: "Pregúntale", suDia: null, fecha: "1970-01-01T00:00:00.000Z" });
    for (const r of [lleno, {}]) { const v = S.resultado(r); expect(JSON.parse(JSON.stringify(v))).toEqual(v); }
    expect(S.resultado({}).investigaciones).toEqual([]);
  });
  it("repetir la semilla suma casos y conserva lo de la versión anterior", () => {
    const antes = { misDistorsiones: ["etiquetado"], investigaciones: [{ pensamiento: "Viejo", fecha: "2026-12-01" }] };
    const v = unirCasos(antes, S.resultado(lleno));
    expect(v.investigaciones.map(i => i.pensamiento)).toEqual(["Viejo", "No le importo"]);
    expect(v.misDistorsiones).toEqual(["etiquetado"]);
    expect(unirCasos(undefined, S.resultado(lleno)).investigaciones).toHaveLength(1);
  });
  it("la Semilla no.13 recuerda la idea que hay que hablar", () => {
    expect(pensamientoParaHablar({ semilla10: S.resultado({ ...lleno, tipo: "hablar" }) })).toBe("No le importo");
    expect(pensamientoParaHablar({ semilla10: S.resultado(lleno) })).toBeNull();
  });
});

describe("lo que ya estaba en curso en la versión anterior", () => {
  it("conserva el pensamiento y abre desde la portada", () => {
    expect(retomarAnterior({ pantalla: "a_favor", respuestas: { triangulo: "ocupado", pensamiento: { texto: " No le importa " }, intensidadAntes: 4 } })).toEqual({ pensamiento: "No le importa", intensidadAntes: 4 });
    expect(retomarAnterior(null)).toEqual({});
    expect(retomarAnterior({ respuestas: r0 })).toBe(r0);
    for (const id of Object.keys(TCC10_ANTERIOR.pantallas)) expect(P[id], id).toBeUndefined();
  });
  it("su misión sigue teniendo dueño y abre el Diario", () => {
    expect([...TODAS_SEMILLAS, ...SEMILLAS_RETIRADAS].find(s => s.reto?.rutina && s.reto.tipo === "tcc")).toBe(TCC10_ANTERIOR);
    const [diario] = TCC10_ANTERIOR.pantallas.mision.opciones({});
    const { tipo, campoTexto, extra, vence } = TCC10_ANTERIOR.reto;
    expect(crearRetoRutina({ tipo, campoTexto, texto: diario.label, cuando: "esta_semana", extra: extra(diario), vence })).toMatchObject({ tipo: "tcc", abreDiario: "detective", estado: "pendiente" });
  });
});
