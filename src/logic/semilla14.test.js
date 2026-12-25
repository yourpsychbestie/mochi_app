import { describe, it, expect } from "vitest";
import { SEMILLAS_SUELTAS, TODAS_SEMILLAS, semillaDeLeccion } from "../lessons/LenguajesSerie";
import { SEMILLA_14 as S, misionesVulnerabilidad, PROFUNDIDAD, NECESITO, CICLO_PASOS, PRIMER_PASO } from "../lessons/semilla14.config";
import { configAbrirVentanita } from "../lessons/componentes/SemillaCompletada";
import { respuestasCompartibles, puedeContinuar, alternarOpcion, opcionDesactivada, crearRetoRutina } from "./leccionFlow";
import {
  inicioEnCampo, textoAlCambiar, textoVentanitaListo, nuevaVentanita, docCompartido, guardarVentanita, ocultarVentanita,
  conRespuestas, visibles, porResponder, respuestasNuevas, marcarRespuestaVista,
} from "./ventanitas";
import { TODO_TEXTO } from "../lessons/textos";

const P = S.pantallas;
const INICIOS = PROFUNDIDAD.map(o => o.inicio);

describe("Semilla no.14 conectada al Camino", () => {
  it("ocupa la parada vieja de La valentía de ser vulnerable (etapa 3)", () => {
    expect(SEMILLAS_SUELTAS).toContain(S);
    expect(semillaDeLeccion("intimacy_vulnerability")).toBe(S);
    expect(TODAS_SEMILLAS.filter(s => s.reto?.tipo === "vulnerabilidad")).toEqual([S]);
  });
  it("6 pasos (la lectura y la misión no cuentan) y todas las pantallas existen", () => {
    for (const p of Object.values(P)) if (typeof p.siguiente === "string") expect(P[p.siguiente]).toBeTruthy();
    expect([...new Set(Object.values(P).map(p => p.paso).filter(Boolean))]).toEqual([1, 2, 3, 4, 5, 6]);
    expect(P.lectura.paso).toBeUndefined();
    expect(P.mision.paso).toBeUndefined();
  });
  it("sin textos pendientes y sin cursivas", () => {
    const todo = JSON.stringify([S, misionesVulnerabilidad({}, null), misionesVulnerabilidad({}, { necesito: ["abrazo"] })]);
    expect(todo).not.toContain(TODO_TEXTO);
    expect(todo).not.toMatch(/italic|<i>|<em>/);
  });
  it("la lección trae el texto del ciclo y el autor tal cual", () => {
    const ciclo = P.lectura.tarjetas.find(t => t.titulo === "🔄 El ciclo de la intimidad");
    expect(ciclo.texto).toBe("Los psicólogos Reis y Shaver describieron cómo crece la intimidad: me abro → me respondes con cariño → siento que me comprendes → confío más → me abro un poco más. Cada vuelta del ciclo los acerca un poco más. Alguien tiene que dar el primer paso, y puedes ser tú.");
    expect(P.lectura.tarjetas[0].autor).toBe("Brené Brown · Investigación sobre vulnerabilidad");
    expect(P.ciclo.pasos.map(x => x.texto)).toEqual(CICLO_PASOS);
    expect(P.ciclo.final).toBe(PRIMER_PASO);
  });
});

describe("Privacidad", () => {
  it("solo se comparte lo que cada quien necesita al abrirse", () => {
    const r = { facilidad: 2, frenos: ["debil"], respuesta: "aqui", ciclo: { terminado: true }, necesito: ["abrazo", "escuches"], ventanitaTexto: "secreto" };
    expect(Object.keys(respuestasCompartibles(S, r))).toEqual(["necesito"]);
  });
  it("el resultado no guarda el texto de la ventanita", () => {
    const res = S.resultado({ ventanitaTexto: "secreto", ventanitaId: "v1", necesito: ["abrazo"] });
    expect(JSON.stringify(res)).not.toContain("secreto");
    expect(res.necesito).toEqual(["abrazo"]);
    expect(Object.values(res)).not.toContain(undefined);
  });
  it("lo compartido de una ventanita no lleva `oculta` ni nada de lectura", () => {
    const v = nuevaVentanita({ id: "v1", profundidad: "media", texto: " Me da miedo perderte ", enviada: true, ahora: new Date("2026-12-18T10:00:00Z") });
    const d = docCompartido(v, { autorUid: "u1", autorRol: "owner" });
    expect(Object.keys(d).sort()).toEqual(["autorRol", "autorUid", "creadaEn", "id", "profundidad", "respuesta", "texto"]);
    expect(d.texto).toBe("Me da miedo perderte");
    expect(d.respuesta).toBeNull();
  });
});

describe("Paso 2 · ¿Qué te frena?", () => {
  it('"Nada, me sale fácil" desmarca las demás, aunque ya haya 3', () => {
    expect(alternarOpcion(P.frenos, ["debil", "burle", "preocupe"], "nada")).toEqual(["nada"]);
    expect(opcionDesactivada(P.frenos, ["debil", "burle", "preocupe"], "nada")).toBe(false);
    expect(opcionDesactivada(P.frenos, ["debil", "burle", "preocupe"], "como")).toBe(true);
    expect(alternarOpcion(P.frenos, ["nada"], "debil")).toEqual(["debil"]);
  });
  it("su tarjeta es la del mito de la fortaleza", () => {
    expect(P.frenos.retro.titulo).toBe("🏰 El mito de la fortaleza");
  });
});

describe("Paso 3 · ¿Cómo responderías?", () => {
  it("cada opción tiene su tarjeta, y todas traen las tres frases", () => {
    const textos = P.responder.opciones.map(o => o.retro.texto);
    expect(new Set(textos).size).toBe(4);
    for (const o of P.responder.opciones) expect(o.retro.cita).toBe('"Gracias por contarme"\n"Entiendo por qué eso es difícil"\n"Aquí estoy"');
  });
});

describe("Paso 4 · el ciclo", () => {
  it("se puede seguir solo al cerrar el círculo", () => {
    expect(puedeContinuar(P.ciclo, { respuestas: {} })).toBe(false);
    expect(puedeContinuar(P.ciclo, { respuestas: { ciclo: { idx: 3, terminado: false } } })).toBe(false);
    expect(puedeContinuar(P.ciclo, { respuestas: { ciclo: { idx: 4, terminado: true } } })).toBe(true);
  });
});

describe("Paso 5 · la ventanita", () => {
  it("el campo empieza con la frase lista para seguir escribiendo", () => {
    expect(inicioEnCampo("Hoy me sentí…")).toBe("Hoy me sentí ");
    expect(textoAlCambiar("", "Me da miedo…", INICIOS)).toBe("Me da miedo ");
  });
  it("al cambiar de profundidad cambia el inicio, pero no borra lo que ya escribió", () => {
    expect(textoAlCambiar("Hoy me sentí ", "Algo que casi no te cuento es…", INICIOS)).toBe("Algo que casi no te cuento es ");
    expect(textoAlCambiar("Hoy me sentí cansada", "Me da miedo…", INICIOS)).toBe("Hoy me sentí cansada");
  });
  it("solo el inicio no cuenta como ventanita", () => {
    expect(textoVentanitaListo("Hoy me sentí ", INICIOS)).toBe(false);
    expect(textoVentanitaListo("   ", INICIOS)).toBe(false);
    expect(textoVentanitaListo("Hoy me sentí sola", INICIOS)).toBe(true);
  });
  it("se puede seguir con Continuar solo ya guardada o enviada", () => {
    expect(puedeContinuar(P.ventanita, { respuestas: { ventanitaTexto: "Hoy me sentí sola" } })).toBe(false);
    expect(puedeContinuar(P.ventanita, { respuestas: { ventanitaId: "v1" } })).toBe(true);
  });
  it("una enviada no se reemplaza; una guardada sí (y se puede enviar después)", () => {
    const guardada = nuevaVentanita({ id: "a", profundidad: "ligera", texto: "uno", enviada: false });
    const enviada = { ...guardada, texto: "dos", enviada: true };
    let lista = guardarVentanita([], guardada);
    lista = guardarVentanita(lista, enviada);
    expect(lista).toHaveLength(1);
    expect(lista[0]).toMatchObject({ texto: "dos", enviada: true });
    expect(guardarVentanita(lista, { ...enviada, texto: "tres" })[0].texto).toBe("dos");
  });
  it('"Abrir otra ventanita" es solo el paso 5, sin "Saltar", y termina al guardar', () => {
    const c = configAbrirVentanita(S);
    expect(Object.keys(c.pantallas)).toEqual(["ventanita"]);
    expect(c.pantallas.ventanita.fin).toBe(true);
    expect(c.pantallas.ventanita.saltar).toBeUndefined();
    expect(c.resultado({})).toBeNull();
  });
});

describe("Ventanitas fuera de la semilla", () => {
  const mias = [
    { id: "a", texto: "uno", enviada: true, oculta: false, creadaEn: "2026-12-01" },
    { id: "b", texto: "dos", enviada: false, oculta: false, creadaEn: "2026-12-03" },
    { id: "c", texto: "tres", enviada: true, oculta: true, creadaEn: "2026-12-02" },
  ];
  const compartidas = [
    { id: "a", autorUid: "yo", respuesta: "gracias", respondidaEn: "2026-12-02" },
    { id: "c", autorUid: "yo", respuesta: null },
    { id: "x", autorUid: "pareja", respuesta: null, creadaEn: "2026-12-05", texto: "suya" },
    { id: "y", autorUid: "pareja", respuesta: null, creadaEn: "2026-12-04", texto: "suya vieja" },
    { id: "z", autorUid: "pareja", respuesta: "aqui_estoy", creadaEn: "2026-12-01" },
  ];
  it("la respuesta de la pareja llega a la lista propia; sin respuesta, nada", () => {
    const con = conRespuestas(mias, compartidas);
    expect(con[0].respuesta).toBe("gracias");
    expect(con[2].respuesta).toBeUndefined();
  });
  it("Mis ventanitas: sin las ocultas, la más nueva primero", () => {
    expect(visibles(mias).map(v => v.id)).toEqual(["b", "a"]);
    expect(visibles(ocultarVentanita(mias, "b")).map(v => v.id)).toEqual(["a"]);
  });
  it("por responder: solo las de la pareja sin respuesta, la más vieja primero", () => {
    expect(porResponder(compartidas, "yo").map(v => v.id)).toEqual(["y", "x"]);
  });
  it("la respuesta nueva se ve una vez en el Jardín", () => {
    const con = conRespuestas(mias, compartidas);
    expect(respuestasNuevas(con).map(v => v.id)).toEqual(["a"]);
    expect(respuestasNuevas(marcarRespuestaVista(con, "a"))).toEqual([]);
  });
});

describe("Misión", () => {
  it('la tercera sale de la primera que tocó la pareja, con "Le ayuda a"', () => {
    const m = misionesVulnerabilidad({}, { necesito: ["pelea", "abrazo"] });
    expect(m).toHaveLength(3);
    expect(m[2]).toMatchObject({ label: "Cuidar lo que me confía", detalle: "No sacarlo en una pelea.", leAyuda: true, etiqueta: "Le ayuda a {pareja}" });
  });
  it("si la pareja no ha hecho la semilla: Estar presente, sin etiqueta", () => {
    for (const suyas of [null, {}, { necesito: [] }]) {
      const m = misionesVulnerabilidad({}, suyas)[2];
      expect(m).toMatchObject({ label: "Estar presente cuando se abra", detalle: "Aquí estoy.", leAyuda: false });
      expect(m.etiqueta).toBeUndefined();
    }
  });
  it("cada opción del paso 6 tiene su misión", () => {
    expect(NECESITO.every(n => n.mision && n.ejemplo)).toBe(true);
    expect(P.necesito.opciones.map(o => o.id)).toEqual(NECESITO.map(n => n.id));
  });
  it("el reto va a la rutina personal con leAyuda", () => {
    const op = misionesVulnerabilidad({}, { necesito: ["abrazo"] })[2];
    const reto = crearRetoRutina({ tipo: S.reto.tipo, campoTexto: S.reto.campoTexto, texto: op.label, cuando: "hoy", extra: S.reto.extra(op), vence: S.reto.vence });
    expect(reto).toMatchObject({ tipo: "vulnerabilidad", accion: "Darle un abrazo cuando se abra", leAyuda: true, cuando: "hoy", estado: "pendiente" });
    expect(S.reto.rutina).toBe(true);
  });
});
