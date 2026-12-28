import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { TODAS_SEMILLAS } from "../lessons/LenguajesSerie";
import { SEMILLA_13 as S } from "../lessons/semilla13.config";
import { LECCION_PALABRAS as S1 } from "../lessons/leccion1.config";
import { SEMILLA_TIEMPO as S2 } from "../lessons/semilla2.config";
import { SEMILLA_REGALOS as S3 } from "../lessons/semilla3.config";
import { SEMILLA_SERVICIO as S4 } from "../lessons/semilla4.config";
import { SEMILLA_CONTACTO as S5 } from "../lessons/semilla5.config";
import { SEMILLA_APEGO as S6 } from "../lessons/semilla6.config";
import { SEMILLA_BANCO as S8 } from "../lessons/semilla8.config";
import { SEMILLA_REGLA as S9 } from "../lessons/semilla9.config";
import { SEMILLA_TCC10 as S10 } from "../lessons/semilla10.config";
import { SEMILLA_ACT as S11 } from "../lessons/semilla11.config";
import { SEMILLA_12 as S12 } from "../lessons/semilla12.config";
import { SEMILLA_14 as S14 } from "../lessons/semilla14.config";
import { AvisoVentanita, VentanitaRecibida } from "../lessons/mundos/calle/Jardin";
import { SEMILLA_15 as S15 } from "../lessons/semilla15.config";
import SemillaCompletadaPrivada from "../lessons/componentes/SemillaCompletadaPrivada";
import { valor, textoBoton } from "./leccionFlow";
import { SEMILLA_OFERTAS as S7 } from "../lessons/semilla7.config";
import SemillaCompletada, { configArmar } from "../lessons/componentes/SemillaCompletada";
import LessonFlow from "../lessons/LessonFlow";
import { mundoDe, piezaDe } from "../lessons/mundos";
import { DIBUJOS } from "../lessons/mundos/cocina/piezas";
import { sinEmoji, lineasHojita } from "../logic/mundos";

const P = S.pantallas;

describe("mundos de las semillas", () => {
  it("solo las Semillas no.1, no.2, no.3, no.4, no.5, no.6, no.7, no.8, no.9, no.10, no.11, no.12, no.13, no.14 y no.15 tienen mundo; las demás se dibujan como siempre", () => {
    for (const s of TODAS_SEMILLAS.filter(x => x !== S && x !== S1 && x !== S2 && x !== S3 && x !== S4 && x !== S5 && x !== S6 && x !== S7 && x !== S8 && x !== S9 && x !== S10 && x !== S11 && x !== S12 && x !== S14 && x !== S15)) {
      expect(mundoDe(s)).toBeNull();
      for (const p of Object.values(s.pantallas)) expect(piezaDe(s, p)).toBeNull();
    }
    expect(mundoDe(S)).toBeTruthy();
  });
  it("toda la Semilla no.1 pasa en la jacaranda y cada pantalla se dibuja", () => {
    const r = { listones: ["risa", "x1"], propios: [{ id: "x1", texto: "Sus chistes" }], frase: { inicio: "Me encanta", hace: "cuando te ríes conmigo", siento: "porque me da calma" },
      nudos: ["pena"], momento: "dormir", canal: "nota", juego: { idx: 0, respuestas: { especifico: "a" } } };
    const nada = () => {};
    for (const [pantalla, p] of Object.entries(S1.pantallas)) {
      expect(piezaDe(S1, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S1, guardado: { pantalla, respuestas: r }, nombrePareja: "Dani", onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.mandar?.boton || p.boton);
      expect(html, pantalla).not.toMatch(/undefined|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.2 pasa en el fuerte y cada pantalla se dibuja", () => {
    const r = { cojines: ["platicar", "x1"], propios: [{ id: "x1", texto: "Armar legos" }], dormidos: ["rosa"], freno: "cansancio", que: "platicar", cuando: "cenar", juego: { idx: 0, respuestas: { cel: "a" } } };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const [pantalla, p] of Object.entries(S2.pantallas)) {
      expect(piezaDe(S2, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S2, guardado: { pantalla, respuestas }, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(textoBoton(p, respuestas));
      expect(html, pantalla).not.toMatch(/undefined|NaN|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.3 pasa en la cómoda y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { cajon: "gustos", pistas: [{ id: "concha", cajon: "menciono" }, { id: "x1", cajon: "gustos", texto: "Sus tenis" }, { id: "viaje", cajon: "recuerdos" }], juego: { idx: 0, respuestas: { atencion: "a" } },
      regalo: "x1", papel: "lila", frenos: ["dinero"], presupuesto: "nada", dia: 4 };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S3.pantallas)) {
      expect(piezaDe(S3, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S3, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(textoBoton(p, respuestas));
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.4 pasa en la casita y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { ayudas: ["cocinar", "limpiar", "x1"], ayudasPropias: [{ id: "x1", texto: "Sacar al perro" }], carga: ["no_se"], volteadas: ["cita"], enLaCabeza: "pareja", reparto: -2, deseo: "soltar", cuando: "cenar", encargo: "pasar", conPareja: true };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S4.pantallas)) {
      expect(piezaDe(S4, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S4, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(textoBoton(p, respuestas));
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.5 pasa en la cobija y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { contactoFavorito: ["abrazos", "mano", "cerca"], momentos: { idx: 2, respuestas: { despertar: "una" } }, frasePregunta: "cerquita", fraseNo: "gracias", fraseRecibir: "espacio", comoSeSiente: "quisiera_menos", gesto: "mano_caminar", momentoGesto: "llegar" };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S5.pantallas)) {
      expect(piezaDe(S5, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S5, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(textoBoton(p, respuestas));
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
  });
  it("toda la Semilla no.10 pasa en el tablero del detective y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { visto: "otra", vistoOtra: "Se quedó sin pila", vistoEmocion: "calma", truco: "siempre", trucosVistos: ["siempre"], juego: { idx: 1, respuestas: { exagero: "etiquetas", tarde: "por_mi" } },
      loQuePaso: "Canceló la cena", pensamiento: "No le importo", intensidadAntes: 4, cartas: [{ id: "a", texto: "Salió tarde", va: "pista" }], sobres: { amistad: "Pregúntale" }, sobre: "dia", otraExplicacion: "Día pesado", intensidadDespues: 2, tipo: "malentendido" };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S10.pantallas)) {
      expect(piezaDe(S10, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S10, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada, onRepetir: nada }));
      expect(html, pantalla).toContain(textoBoton(p, respuestas));
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\[object|TODO|italic/);
    }
    const final = yaHecha => renderToStaticMarkup(h(LessonFlow, { config: S10, guardado: { pantalla: "final", respuestas: r }, yaHecha, onRepetir: nada }));
    for (const t of ["Bajó de 4 a 2", "Día pesado", "Buscar una pista antes de creerlo", "Investigar otra idea", "Ganaste 20 de bambú"]) expect(final(false)).toContain(t);
    expect(final(true)).not.toContain("Ganaste");
  });
  it("Semilla no.10 terminada: «Mis casos» muestra también los de la versión anterior", () => {
    const ver = investigaciones => renderToStaticMarkup(h(SemillaCompletadaPrivada, { config: S10, mias: { investigaciones }, onActualizar() {}, onGuardarProgreso() {}, onCerrar() {} }));
    const html = ver([{ pensamiento: "Ya no me quiere", aFavor: "x", tipo: "hablar", intensidadAntes: 3, intensidadDespues: 3, fecha: "2026-12-01T12:00:00Z" }]);
    for (const t of ["Mis casos", "Ya no me quiere", "Algo que hay que hablar", "Sigue en 3", "Investigar otra idea"]) expect(html).toContain(t);
    expect(ver([])).toContain("Aquí van a aparecer");
    expect(ver(undefined)).not.toMatch(/undefined|NaN/);
  });
  it("Semilla no.5 terminada: las respuestas de la pareja solo salen cuando terminan los dos, y lo privado nunca", () => {
    const { Completada } = mundoDe(S5);
    const mia = { contactoFavorito: ["abrazos"], momentosDisfruta: ["despertar"], comoSeSiente: "quisiera_menos", gesto: { texto: "Respetar su ratito de espacio" } };
    const suya = { contactoFavorito: ["abrazos", "pelo"], momentosEspacio: ["abruma", "otro"], espacioOtro: "Al manejar" }; // terminó la versión anterior
    const ver = abierto => renderToStaticMarkup(h(Completada, { config: S5, mias: mia, mochi: { mia, suya, abierto }, nombrePareja: "Dani", onCerrar() {} }));
    expect(ver(false)).toContain("Se abre para los dos cuando Dani termine");
    expect(ver(false)).not.toMatch(/Caricias|Al manejar/);
    for (const t of ["Les gusta a los dos", "La cobija de Dani", "Caricias en el pelo", "Cuando algo me abruma · Al manejar"]) expect(ver(true)).toContain(t);
    for (const x of [true, false]) expect(ver(x)).not.toMatch(/Quisiera|Respetar|undefined/);
  });
  it("toda la Semilla no.6 pasa en el puente y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const orden = S6.pantallas.rio.escenas.map(e => e.id);
    const r = { alarma: ["preocupo", "reviso"], rio: { idx: 9, respuestas: Object.fromEntries(orden.map(id => [id, id[0] === "a" ? 5 : 1])) }, juego: { idx: 1, respuestas: { haz: "igual", ahorita: "castigo" } }, meAyuda: ["abrace", "escuche", "pregunte"], gesto: "lugar_seguro", momentoGesto: "noche" };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S6.pantallas)) {
      expect(piezaDe(S6, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S6, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.titulo);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{pareja\}|\{cosas\}|\[object|TODO|italic/);
    }
  });
  it("Semilla no.6 terminada: las tablas de la pareja solo salen cuando terminan los dos, y el resultado nunca", () => {
    const { Completada } = mundoDe(S6);
    const mia = { meAyuda: ["abrace"], resultado: "busca", gesto: "nombrar" };
    const suya = { meAyuda: ["rato_solas"], baile: "depende" }; // terminó la versión anterior
    const ver = abierto => renderToStaticMarkup(h(Completada, { config: S6, mias: mia, mochi: { mia, suya, abierto }, nombrePareja: "Dani", onCerrar() {} }));
    expect(ver(false)).toContain("Falta el puente de Dani");
    expect(ver(false)).not.toContain("Un rato a solas");
    for (const t of ["Sus dos puentes", "Un rato a solas", "Un abrazo"]) expect(ver(true)).toContain(t);
    for (const x of [true, false]) expect(ver(x)).not.toMatch(/Tiendes|undefined/);
  });
  it("toda la Semilla no.11 pasa en el estanque y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { emocion: "otra", otraEmocion: "Nostalgia", defusionPensamiento: { texto: "que no le importo" }, defusionAntes: 5, defusionDespues: 2, valores: ["carino", "humor"], cincoAnos: { texto: "Alguien que escucha" },
      tablero: { colocadas: { hable: "meta" }, ultima: { tarjeta: "hable", ok: true } } };
    const nada = () => {};
    const ver = (pantalla, respuestas, mas = {}) => renderToStaticMarkup(h(LessonFlow, { config: S11, guardado: { pantalla, respuestas, ...mas }, nombrePareja: "Dani", onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
    for (const respuestas of [r, {}, ...[1, 2, 3, 4, 5].map(lecturaIdx => ({ lecturaIdx }))]) for (const [pantalla, p] of Object.entries(S11.pantallas)) {
      expect(piezaDe(S11, p), pantalla).toBeTruthy();
      const html = ver(pantalla, respuestas);
      if (pantalla !== "lectura") expect(html, pantalla).toContain(p.titulo);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{[a-z]+\}|\[object|TODO|italic/);
    }
    expect(ver("jala_despues", r)).toContain("no le importo");
    expect(ver("sembrada", r)).toContain("Dani verá tus valores. Tu pensamiento no sale de tu teléfono.");
    expect(ver("sembrada", {})).not.toContain("verá tus valores");
    // La pelota: sin botón hasta terminarla; luego ya no se ofrece saltarla
    expect(ver("pelota", {})).not.toContain("Continuar");
    expect(ver("pelota", { pelota: "hecho" })).not.toContain("Saltar");
  });
  it("toda la Semilla no.14 pasa en la calle y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { facilidad: 3, frenos: ["debil"], respuesta: "para_tanto", ciclo: { idx: 2, terminado: false }, profundidad: "media", ventanitaTexto: "Me da miedo fallarte", necesito: ["abrazo"] };
    const nada = () => {}, props = { nombreYo: "Ana", nombrePareja: "Dani", onCerrar: nada };
    const ver = (pantalla, respuestas, mas = {}) => renderToStaticMarkup(h(LessonFlow, { config: S14, guardado: { pantalla, respuestas }, ...props, onGuardarProgreso: nada, onTerminar: nada, ...mas }));
    const limpio = (html, donde) => expect(html, donde).not.toMatch(/undefined|NaN|\{[a-z]+\}|\[object|TODO|italic|💛|🔓/);
    const hechas = { ...r, ciclo: { idx: 4, terminado: true }, ventanitaId: "v1", ventanitaEnviada: true };
    for (const respuestas of [r, {}, hechas, ...[1, 2, 3, 4, 5].map(lecturaIdx => ({ lecturaIdx }))]) for (const [pantalla, p] of Object.entries(S14.pantallas)) {
      expect(piezaDe(S14, p), pantalla).toBeTruthy();
      const html = ver(pantalla, respuestas);
      if (pantalla !== "lectura") expect(html, pantalla).toContain(p.titulo);
      limpio(html, pantalla);
    }
    // Solo con pareja conectada se puede enviar; ya enviada, no se edita
    expect(ver("ventanita", r)).not.toContain("Enviar a mi pareja");
    expect(ver("ventanita", r, { ventanitas: { puedeEnviar: true } })).toContain("Enviar a mi pareja");
    expect(ver("ventanita", hechas)).not.toContain("<textarea");
    // Lo de su pareja, solo después de juntarlo
    const suyas = { necesito: ["preguntes"] };
    expect(ver("necesito", r, { suyas })).not.toContain("Cuando Dani se abre");
    const juntos = ver("necesito", { ...r, juntas: { necesito: true } }, { suyas });
    for (const t of ["Cuando Dani se abre", "Cuando Ana se abre"]) expect(juntos).toContain(t);
    // Terminada: mis ventanitas, sin "visto"
    const lista = [{ id: "a", texto: "Me da miedo fallarte", profundidad: "media", enviada: true, respuesta: "gracias" }, { id: "b", texto: "Hoy me sentí sin fuerzas", profundidad: "ligera", enviada: false }];
    const fin = (abierto, ventanitas) => renderToStaticMarkup(h(SemillaCompletada, { config: S14, mias: r, mochi: { mia: true, suya: suyas, abierto }, ventanitas, onActualizar: nada, ...props }));
    const lleno = fin(true, { lista, onOcultar: nada });
    for (const t of ["Mis ventanitas", "Dani te respondió", "Solo para mí", "Que me preguntes más", "Abrir otra ventanita"]) expect(lleno).toContain(t);
    expect(fin(false, { lista: [], onOcultar: nada })).not.toContain("Que me preguntes más");
    limpio(lleno, "completada");
    // En el Jardín: el aviso no enseña el texto
    const t = S14.jardin, aviso = renderToStaticMarkup(h(AvisoVentanita, { t, tipo: "recibida", nombrePareja: "Dani" }));
    expect(aviso).toContain("Dani te abrió una ventanita");
    limpio(aviso, "aviso");
    limpio(renderToStaticMarkup(h(AvisoVentanita, { t, tipo: "respuesta", respuesta: "gracias", nombrePareja: "Dani" })), "respuesta");
    const recibida = renderToStaticMarkup(h(VentanitaRecibida, { t, ventanita: lista[0], nombrePareja: "Dani", onResponder: nada, onCerrar: nada }));
    for (const x of ["Me da miedo fallarte", "Gracias por contarme", "Aquí estoy", "¿Me cuentas más?"]) expect(recibida).toContain(x);
    limpio(recibida, "recibida");
  });
  it("toda la Semilla no.12 pasa en el clima y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { cuandoExploto: "silencio", stopJuego: { puestas: ["S"], ultima: { id: "P", ok: false } }, respiraAntes: 2, respiraDespues: 4, tipp: "temperatura", meAyuda: ["abrazo"], palabraPropuesta: "Tiempo",
      tablero: { colocadas: { entiendo: "valida" }, ultima: { tarjeta: "entiendo", ok: true } } };
    const nada = () => {};
    const ver = (pantalla, respuestas, mas = {}) => renderToStaticMarkup(h(LessonFlow, { config: S12, guardado: { pantalla, respuestas }, nombreYo: "Ana", nombrePareja: "Dani", onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada, ...mas }));
    const hechas = { ...r, stop: { terminado: true }, respiracion: "hecho", validar: { terminado: true }, tablero: undefined };
    for (const respuestas of [r, {}, hechas, ...[1, 2, 3, 4].map(lecturaIdx => ({ lecturaIdx }))]) for (const [pantalla, p] of Object.entries(S12.pantallas)) {
      expect(piezaDe(S12, p), pantalla).toBeTruthy();
      const html = ver(pantalla, respuestas);
      if (pantalla !== "lectura") expect(html, pantalla).toContain(p.titulo);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{[a-z]+\}|\[object|TODO|italic|carita/);
    }
    // La precaución completa de Temperatura se lee al elegirla, y el botón es "Entendido"
    const tipp = ver("tipp", r);
    for (const t of ["problema del corazón", "betabloqueadores", "alergia al frío", "Entendido"]) expect(tipp).toContain(t);
    expect(ver("respira_despues", r)).toContain("Eso hace tu cuerpo");
    expect(ver("respira", {})).not.toContain("Continuar");
    expect(ver("respira", { respiracion: "hecho" })).not.toContain("Luego");
    // El plan de los dos: solo después de juntarlo
    const suyas = { meAyuda: ["espacio"], palabraPropuesta: "Pausa panda" };
    expect(ver("plan", r, { suyas })).not.toContain("Cuando Dani se desborda");
    const juntos = ver("plan", { ...r, juntas: { plan: true } }, { suyas });
    for (const t of ["Cuando Ana se desborda", "Cuando Dani se desborda", "Que me des espacio un rato", "La propuso Dani", "La propuso Ana"]) expect(juntos).toContain(t);
  });
  it("Semilla no.12 terminada: el plan de la pareja solo sale cuando terminan los dos, y se puede respirar otra vez", () => {
    const mia = { meAyuda: ["abrazo"], palabraPropuesta: "Tiempo" }, mias = { ...mia, cuandoExploto: "silencio", tipp: "musculos" };
    const ver = (abierto, suya) => renderToStaticMarkup(h(SemillaCompletada, { config: S12, mias, mochi: { mia, suya, abierto }, nombreYo: "Ana", nombrePareja: "Dani", onActualizar() {}, onCerrar() {} }));
    const suya = { meAyuda: ["espacio"], palabraPropuesta: "Pausa panda" };
    for (const t of ["mundo-jacaranda", "Que me des espacio un rato", "Pausa panda", "Respirar ahora", "Toma distancia", "Agua fría", "Reflexionen juntos", "hirviendo por dentro"]) expect(ver(true, suya)).toContain(t);
    expect(ver(false, suya)).not.toMatch(/Que me des espacio|Pausa panda|undefined/);
  });
  it("Semilla no.11 terminada: los valores de la pareja solo salen cuando terminan los dos, y se puede practicar la defusión", () => {
    const mia = { valores: ["carino"], cincoAnos: "Alguien que escucha", emocion: "celos" };
    const ver = (abierto, suya) => renderToStaticMarkup(h(SemillaCompletada, { config: S11, mias: mia, mochi: { mia, suya, abierto }, nombreYo: "Ana", nombrePareja: "Dani", onActualizar() {}, onCerrar() {} }));
    const html = ver(true, { valores: ["lealtad"] });
    for (const t of ["mundo-jacaranda", "Así quiere amarte Dani", "Lealtad", "Cariño", "Reflexionen juntos", "Alguien que escucha", "Tomar distancia de un pensamiento"]) expect(html).toContain(t);
    expect(ver(false, { valores: ["lealtad"] })).not.toMatch(/Lealtad|Así quiere amarte/);
    expect(html).not.toMatch(/Celos|undefined/);
  });
  it("toda la Semilla no.15 pasa bajo el paraguas y cada pantalla se dibuja, con respuestas y sin ellas", () => {
    const r = { nubes: ["chamba", "otra"], nubeOtra: "La tesis", aguacero: { idx: 1, respuestas: { chamba: "pregunta", callar: "nunca" } }, meAyuda: ["abrazo", "escuche", "ideas"], necesito: "cenar", hablamos: "rato", gesto: "escuchar", momentoGesto: "marcarle" };
    const nada = () => {};
    for (const respuestas of [r, {}]) for (const nombrePareja of ["Dani", undefined]) for (const [pantalla, p] of Object.entries(S15.pantallas)) {
      expect(piezaDe(S15, p), pantalla).toBeTruthy();
      const html = renderToStaticMarkup(h(LessonFlow, { config: S15, guardado: { pantalla, respuestas }, nombrePareja, onGuardarProgreso: nada, onCerrar: nada, onTerminar: nada }));
      expect(html, pantalla).toContain(p.titulo);
      expect(html, pantalla).not.toMatch(/undefined|NaN|\{[a-z]+\}|\[object|TODO|italic/);
    }
  });
  it("Semilla no.15 terminada: lo que le ayuda a la pareja solo sale cuando terminan los dos", () => {
    const { Completada } = mundoDe(S15);
    const mia = { meAyuda: ["abrazo"], gesto: "decir" }, suya = { meAyuda: ["solas"] };
    const ver = abierto => renderToStaticMarkup(h(Completada, { config: S15, mias: mia, mochi: { mia, suya, abierto }, nombrePareja: "Dani", onCerrar() {} }));
    expect(ver(false)).toContain("Falta el paraguas de Dani");
    expect(ver(false)).not.toContain("Un rato a solas");
    for (const t of ["Sus dos paraguas", "Un rato a solas", "Un abrazo"]) expect(ver(true)).toContain(t);
    for (const x of [true, false]) expect(ver(x)).not.toMatch(/Decir cómo llego|undefined/);
  });
  it("Semilla no.1: sin nombre dice «tu pareja»; el avance de la versión anterior abre en la portada", () => {
    const abrir = x => renderToStaticMarkup(h(LessonFlow, { config: S1, onGuardarProgreso() {}, onCerrar() {}, ...x }));
    for (const nombrePareja of [undefined, "", "Persona B"]) expect(abrir({ nombrePareja, guardado: { pantalla: "listones" } })).toContain("¿Qué te encanta de tu pareja?");
    expect(abrir({ guardado: { pantalla: "por_que", respuestas: { seLoDice: "no", motivos: [] }, frases: [{ id: "a", texto: "x" }] } })).toContain("La jacaranda de lo que me encanta");
  });
  it("cada pieza que pide la config existe", () => {
    const pedidas = Object.values(P).filter(p => p.pieza);
    expect(pedidas).toContain(P.lectura);
    expect(pedidas).toContain(P.c_siento);
    for (const p of pedidas) expect(piezaDe(S, p)).toBeTruthy();
  });
  it("toda la Semilla no.13 pasa en la cocina, también al armar otro mensaje", () => {
    for (const [id, p] of Object.entries(P)) expect(piezaDe(S, p), id).toBeTruthy();
    const c = configArmar(S);
    for (const [id, p] of Object.entries(c.pantallas)) expect(piezaDe(c, p), id).toBeTruthy();
  });
  it("cada caja de los juegos tiene su dibujo", () => {
    for (const id of ["observacion", "sentimiento", "peticion"]) {
      const dibujos = P[id].cajas.map(c => c.dibujo);
      expect(new Set(dibujos).size).toBe(2);
      for (const d of dibujos) expect(DIBUJOS[d], d).toBeTruthy();
    }
  });
  it("«Armar otro mensaje» conserva el mundo y la hojita", () => {
    const c = configArmar(S);
    expect(mundoDe(c)).toBe(mundoDe(S));
    expect(c.hojita).toBe(S.hojita);
  });
});

describe("lectura de la cocina", () => {
  it("son 2 tarjetas y los pedacitos dicen lo mismo que la lección, en orden", () => {
    expect(P.lectura.tarjetas).toHaveLength(2);
    for (const t of P.lectura.tarjetas) {
      let resto = t.texto, desde = 0;
      for (const x of t.partes.flatMap(x => (typeof x === "string" ? [x] : x.t ? [x.t] : [x.antes, x.despues]))) {
        const i = t.texto.indexOf(x, desde);
        expect(i, `"${x}" en ${t.titulo}`).toBeGreaterThanOrEqual(0);
        desde = i + x.length;
        resto = resto.replace(x, "");
      }
      // Lo único que queda fuera son los conectores, que se ven como etiquetas al voltear
      expect(resto.replace(/En lugar de|prueba con|puede significar que/g, "").replace(/[\s.,"]/g, "")).toBe("");
    }
  });
  it("quita el emoji del título solo al dibujarlo", () => {
    expect(sinEmoji("👁️ Observar sin evaluar")).toBe("Observar sin evaluar");
    expect(sinEmoji("🙏 Pedir algo concreto")).toBe("Pedir algo concreto");
    expect(sinEmoji("¿Y ahora?")).toBe("¿Y ahora?");
    for (const t of P.lectura.tarjetas) expect(sinEmoji(t.titulo)).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

describe("hojita «Mi mensaje»", () => {
  it("se llena conforme contesta", () => {
    expect(lineasHojita({}, "sentimiento").map(l => [l.texto, l.estado])).toEqual([
      ["Lo que pasó", "falta"], ["Cómo me siento", "actual"], ["Lo que necesito", "falta"], ["Lo que pido", "falta"]]);
    const l = lineasHojita(S.hojita({ cPaso: { texto: "Los platos" }, cSiento: "frustración" }), "sentimiento");
    expect(l.map(x => [x.texto, x.estado])).toEqual([
      ["Lo que pasó", "listo"], ["Siento frustración", "actual"], ["Lo que necesito", "falta"], ["Lo que pido", "falta"]]);
  });
  it("con «Otro» usa lo que escribió", () => {
    expect(lineasHojita(S.hojita({ cSiento: "otro", cSientoOtro: "nostalgia" }), "sentimiento")[1].texto).toBe("Siento nostalgia");
  });
});

describe("respuesta compartida y «Mis mensajes» en la cocina", () => {
  const nada = () => {};
  const mias = { meCuesta: "sentir", mensajes: [{ id: "a", frase: "Ayer llegaste tarde.", fecha: "2026-12-20T10:00:00.000Z", dicho: false }] };
  const alVolver = (abierto, suya = { meCuesta: "pedir" }, yo = mias) => renderToStaticMarkup(h(SemillaCompletada, {
    config: S, mias: yo, mochi: { mia: yo, suya, abierto }, nombreYo: "Ana", nombrePareja: "Dani", onActualizar: nada, onCerrar: nada }));

  it("mientras falta su pareja no se ve nada de lo que contestó", () => {
    const t = alVolver(false);
    expect(t).toContain("mundo-cocina");
    expect(t).toContain("Esperando a Dani");
    expect(t).not.toContain("Pedir algo concreto");
    expect(t).toContain("Decir lo que siento");
    expect(t).toContain("Ayer llegaste tarde.");
    expect(t).toContain("Armar otro mensaje");
  });
  it("cuando los dos terminan se ven las dos respuestas", () => {
    const t = alVolver(true);
    expect(t).toContain("A Dani le cuesta más…");
    expect(t).toContain("Pedir algo concreto");
    expect(t).toContain("Decir lo que siento");
    expect(t).not.toContain("Esperando a");
  });
  it("si alguien saltó la pregunta, no se rompe", () => {
    expect(alVolver(true, { meCuesta: null })).not.toContain("A Dani le cuesta más…");
    expect(alVolver(true, { meCuesta: "pedir" }, { meCuesta: null })).toContain("Pedir algo concreto");
    expect(alVolver(false, null, { meCuesta: null })).toContain("Armar otro mensaje");
  });
  it("dentro de la semilla, las dos ollitas salen solo cuando ya se juntaron", () => {
    const paso = respuestas => renderToStaticMarkup(h(LessonFlow, { config: S, guardado: { pantalla: "cuesta", respuestas }, suyas: { meCuesta: "pedir" }, nombreYo: "Ana", nombrePareja: "Dani", onGuardarProgreso: nada }));
    expect(paso({ meCuesta: "sentir" })).not.toContain("A Dani le cuesta más…");
    const t = paso({ meCuesta: "sentir", juntas: { cuesta: true } });
    expect(t).toContain("mundo-cocina");
    expect(t).toContain("A Dani le cuesta más…");
    expect(t).toContain("Ténganse paciencia en ese paso.");
  });
});
