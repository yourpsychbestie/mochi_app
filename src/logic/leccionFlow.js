// Lógica pura del motor de lecciones (sin React): qué pantalla sigue,
// cuándo se puede continuar, frasquito y retos.
import { TODO_TEXTO } from "../lessons/textos";

const DIA_MS = 24 * 60 * 60 * 1000;

export const valor = (v, respuestas) => (typeof v === "function" ? v(respuestas || {}) : v);

export const textoListo = t => typeof t === "string" && t.trim() !== "" && t !== TODO_TEXTO;

// ReasonCards que sí se muestran: las que ya tienen texto escrito
export function razonesVisibles(config, respuestas) {
  const p = Object.values(config.pantallas).find(x => x.tipo === "razones");
  if (!p) return [];
  return (valor(p.ids, respuestas) || []).filter(id => textoListo(config.razones?.[id]));
}

export function pantallaVisible(config, id, respuestas) {
  const p = config.pantallas[id];
  if (!p) return false;
  if (p.tipo === "razones") return razonesVisibles(config, respuestas).length > 0;
  return true;
}

export function siguientePantalla(config, actual, respuestas) {
  let id = valor(config.pantallas[actual]?.siguiente, respuestas) || null;
  const vistos = new Set();
  while (id && !pantallaVisible(config, id, respuestas) && !vistos.has(id)) {
    vistos.add(id);
    id = valor(config.pantallas[id]?.siguiente, respuestas) || null;
  }
  return id;
}

// ¿Está habilitado el botón principal de esta pantalla?
export function puedeContinuar(pantalla, { respuestas = {}, frases = [], eleccion = {} } = {}) {
  switch (pantalla?.tipo) {
    case "lista_frases":
      return frases.some(f => textoListo(f.texto));
    case "elegir_varias":
    case "opciones": {
      const v = respuestas[pantalla.campo];
      if (pantalla.tipo === "opciones" && pantalla.modo !== "checkbox") return !!v;
      if (!Array.isArray(v)) return false;
      // Con otroRequiereTexto, "Otro" solo cuenta si escribió algo
      const otro = pantalla.opciones?.find(o => o.abreCampo)?.id;
      return v.some(id => !(pantalla.otroRequiereTexto && id === otro && !textoListo(respuestas[pantalla.campoOtro])));
    }
    case "opcion_grande":
    case "escala":
    case "triangulo_camino":
      return !!respuestas[pantalla.campo];
    // Con opciones que dependen de otra respuesta (Semilla no.9), la elegida debe seguir en la lista
    case "elegir_una":
      return typeof pantalla.opciones === "function"
        ? pantalla.opciones(respuestas).some(o => o.id === respuestas[pantalla.campo]) : !!respuestas[pantalla.campo];
    case "autoevaluar":
      return pantalla.filas.every(f => !!respuestas[pantalla.campo]?.[f.id]);
    case "escenas":
      return !!estadoEscenas(pantalla, respuestas).elegida;
    // Mapas del amor: su respuesta es necesaria; adivinar la de la pareja es opcional
    case "mapa":
      return textoListo(respuestas[pantalla.campo]?.[pantalla.clave]?.mia);
    case "clasificar":
    case "ordenar":
    // Semilla no.14: el ciclo de la intimidad, cuando cerró el círculo
    case "ciclo":
      return respuestas[pantalla.campo]?.terminado === true;
    // Semilla no.14: la ventanita sigue con "Continuar" cuando ya la guardó o la envió
    case "ventanita":
      return !!respuestas[pantalla.campoId];
    // Semilla no.13: la frase armada (o editada a mano) no puede quedar vacía
    case "frase_final":
      return textoListo(fraseActual(pantalla, respuestas));
    // Semilla no.12: chips y un campo corto en la misma pantalla; basta con una de las dos partes
    case "elegir_y_escribir":
      return (respuestas[pantalla.chips.campo] || []).length > 0 || textoListo(respuestas[pantalla.corto.campo]);
    // Práctica en vivo (Semilla no.11): se puede seguir cuando la terminó; si no quiere, "Saltar"
    case "practica":
      return respuestas[pantalla.campo] === "hecho";
    // Con `escala` (Semilla no.10) también hay que elegir el nivel
    case "escribir":
      return textoListo(respuestas[pantalla.campo]?.texto) && (!pantalla.escala || !!respuestas[pantalla.escala.campo]);
    case "elegir_frase":
      return !!eleccion.fraseId && frases.some(f => f.id === eleccion.fraseId) && !!eleccion.canal;
    case "pensamiento":
      return textoListo(respuestas[pantalla.campo]);
    case "alternativas":
      return alternativasListas(respuestas[pantalla.campo]).length > 0;
    case "gafas":
      return (pantalla.frases || []).every(f => (respuestas.gafasComprobadas || []).includes(f.id));
    case "orden":
      return respuestas[pantalla.campoOk] === true;
    case "quiz":
      return respuestas[pantalla.campo] === pantalla.correcta;
    case "frase":
      return fraseLista(respuestas[pantalla.campo], pantalla.minimo);
    // Semilla no.6: dos preguntas en la misma pantalla; las dos necesitan respuesta
    case "baile": {
      const v = respuestas[pantalla.campo] || {};
      return pantalla.preguntas.every(q => !!v[q.campo]);
    }
    // Chips opcionales (elegir es opcional)
    case "chips_multi":
      return true;
    case "elegir_plan":
      return [pantalla.campo, ...(pantalla.grupos || []).filter(g => !g.opcional).map(g => g.campo)].every(c => !!eleccion[c]);
    default:
      // `lista(respuestas)`: la propia config dice cuándo se puede seguir (Semilla no.1)
      return pantalla?.lista ? !!pantalla.lista(respuestas) : true;
  }
}

// Marca o desmarca una opción (radio reemplaza, checkbox alterna y respeta el máximo).
// Una opción con `excluyente: true` (p. ej. "Prefiero poco contacto") desmarca las demás
// al marcarse, y se desmarca sola cuando se marca otra.
export function alternarOpcion(pantalla, actual, id) {
  if (pantalla.modo === "checkbox") {
    const lista = Array.isArray(actual) ? actual : [];
    if (lista.includes(id)) return lista.filter(x => x !== id);
    const excluyentes = (pantalla.opciones || []).filter(o => o.excluyente).map(o => o.id);
    // Una opción excluyente ("Nada, me sale fácil") se puede tocar aunque ya esté el máximo: desmarca las demás
    if (excluyentes.includes(id)) return [id];
    if (pantalla.max && lista.length >= pantalla.max) return lista;
    return [...lista.filter(x => !excluyentes.includes(x)), id];
  }
  return id;
}

// Al llegar al máximo, las opciones no marcadas se desactivan
export function opcionDesactivada(pantalla, actual, id) {
  if (pantalla.modo !== "checkbox" || !pantalla.max) return false;
  const lista = Array.isArray(actual) ? actual : [];
  if (pantalla.opciones?.find(o => o.id === id)?.excluyente) return false;
  return lista.length >= pantalla.max && !lista.includes(id);
}

// Opciones elegidas en una pantalla de casillas, con el texto libre en lugar de "Otro".
// Un "Otro" sin texto no aparece.
export function opcionesElegidas(pantalla, respuestas = {}) {
  // opcion_grande guarda un solo id (texto); las demás, una lista
  const v = [].concat(respuestas[pantalla.campo] ?? []);
  return pantalla.opciones
    .filter(o => v.includes(o.id))
    .map(o => (o.abreCampo ? { id: o.id, label: (respuestas[pantalla.campoOtro] || "").trim() } : { id: o.id, label: o.label }))
    .filter(o => textoListo(o.label));
}

let contador = 0;
export const nuevoId = (ahora = Date.now()) => `${ahora.toString(36)}${(contador++ % 1296).toString(36).padStart(2, "0")}`;

// Agrega o actualiza frases del frasquito por id, sin duplicar
export function fusionarFrasquito(frasquito = [], frases = [], origen) {
  const mapa = new Map(frasquito.map(f => [f.id, f]));
  frases.filter(f => textoListo(f.texto)).forEach(f => {
    const prev = mapa.get(f.id);
    mapa.set(f.id, { ...(prev || {}), id: f.id, texto: f.texto.trim(), creadoEn: prev?.creadoEn || f.creadoEn, ...(origen ? { origen } : {}) });
  });
  return [...mapa.values()];
}

export function crearReto({ tipo, frase, canal, dias = 3, ahora = Date.now() }) {
  return {
    id: nuevoId(ahora),
    tipo,
    frase,
    canal,
    creadoEn: new Date(ahora).toISOString(),
    checkinEn: new Date(ahora + dias * DIA_MS).toISOString(),
    estado: "pendiente",
  };
}

// Retos pendientes cuyo check-in ya llegó
export const retosParaCheckin = (retos = [], ahora = Date.now()) =>
  retos.filter(r => r.estado === "pendiente" && new Date(r.checkinEn).getTime() <= ahora);

export const posponerReto = (reto, dias = 7, ahora = Date.now()) => ({
  ...reto,
  checkinEn: new Date(ahora + dias * DIA_MS).toISOString(),
});

// Id numérico estable (32 bits) para la notificación local de un reto
export function notifIdDeReto(retoId) {
  let h = 0;
  for (const ch of String(retoId)) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h) || 1;
}

// ── Planes y retos con fecha ("¿Cuándo?": hoy / este fin / esta semana) ──
// Fin del periodo, cuando toca el check-in:
//   hoy → hoy a las 21:00 · este_fin → domingo a las 20:00 · esta_semana → en 7 días a las 20:00
// Si la hora ya pasó (p. ej. "hoy" a las 23:00), el check-in queda una hora después.
export function finPeriodo(cuando, ahora = Date.now()) {
  const base = new Date(ahora);
  const d = new Date(ahora);
  if (cuando === "hoy") d.setHours(21, 0, 0, 0);
  else if (cuando === "este_fin") {
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
    d.setHours(20, 0, 0, 0);
  } else {
    d.setDate(d.getDate() + 7);
    d.setHours(20, 0, 0, 0);
  }
  const min = base.getTime() + 60 * 60 * 1000;
  return new Date(Math.max(d.getTime(), cuando === "esta_semana" ? 0 : min)).toISOString();
}

export function crearPlan({ tipo, actividad, cuando, sinCelulares = true, creadoPor, ahora = Date.now() }) {
  return {
    id: nuevoId(ahora),
    tipo,
    actividad,
    cuando,
    sinCelulares: !!sinCelulares,
    creadoPor,
    creadoEn: new Date(ahora).toISOString(),
    estado: "esperando_pareja",
    checkinEn: finPeriodo(cuando, ahora),
  };
}

// Planes cuyo check-in ya llegó. La pareja invitada solo recibe check-in si aceptó.
export const planesParaCheckin = (planes = [], miRol, ahora = Date.now()) =>
  planes.filter(p => p && p.estado !== "hecho" && p.checkinEn && new Date(p.checkinEn).getTime() <= ahora
    && (p.creadoPor === miRol || p.estado === "aceptado"));

// Invitaciones que esperan respuesta de quien tiene `miRol`:
// la pareja responde "esperando_pareja"; quien invitó responde una reprogramación.
export const planPorResponder = (planes = [], miRol) =>
  planes.find(p => p && ((p.estado === "esperando_pareja" && p.creadoPor !== miRol) || (p.estado === "reprogramado" && p.creadoPor === miRol))) || null;

// ── Retos personales en la rutina (Semillas no.3 y no.4) ──
// Viven en los datos privados de quien hizo la semilla; la pareja nunca los ve.
// `vence`: función de fecha de la semilla (p. ej. venceReto de la no.6); si no hay, finPeriodo como antes.
// `gesto`: id de la opción elegida (para investigación), además del texto.
// `extra`: datos propios de la semilla (p. ej. leLlena en la no.8).
// `checkin`: función que da desde cuándo aparece el check-in (Semilla no.6: al día siguiente de venceEn).
export function crearRetoRutina({ tipo, campoTexto = "texto", texto, cuando, presupuesto, gesto, extra, vence, checkin, ahora = Date.now() }) {
  const fechaLimite = (vence || finPeriodo)(cuando, ahora);
  return {
    id: nuevoId(ahora),
    tipo,
    [campoTexto]: texto,
    ...(gesto ? { gesto } : {}),
    cuando,
    ...(presupuesto ? { presupuesto } : {}),
    ...(extra || {}),
    creadoEn: new Date(ahora).toISOString(),
    fechaLimite,
    // Semilla no.6: mismo dato con el nombre del encargo, y desde cuándo se pregunta si lo hizo
    ...(vence ? { venceEn: fechaLimite } : {}),
    ...(checkin ? { checkinDesde: checkin(fechaLimite) } : {}),
    estado: "pendiente",
  };
}

// "No pude" con reprogramar (Semilla no.7): el mismo reto vuelve a quedar pendiente con una nueva fecha
export function reprogramarReto(reto, cuando, { vence, ahora = Date.now() } = {}) {
  const fechaLimite = (vence || finPeriodo)(cuando, ahora);
  return { ...reto, cuando, fechaLimite, ...(vence ? { venceEn: fechaLimite } : {}), estado: "pendiente" };
}

// `accionPropia` (Semilla no.11): lo que escribió en "Una acción que cuesta"
export const textoReto = r => r?.accionPropia || (r?.idea ?? r?.accion ?? r?.texto ?? "");

// Qué retos se ven en la rutina de hoy:
//  - pendiente antes de la fecha → fila para marcar como hecho
//  - pendiente después de la fecha → check-in (hecho / no pude)
//  - hecho hoy (fecha local) → fila marcada, para que no desaparezca de golpe
export function retosEnRutina(retos = [], fecha, ahora = Date.now()) {
  return retos
    .filter(r => r.estado === "pendiente" || (r.estado === "hecho" && r.hechoFecha === fecha))
    .map(r => ({ ...r, vencido: r.estado === "pendiente" && new Date(r.checkinDesde || r.fechaLimite).getTime() <= ahora }));
}

// ── Respuestas compartidas con la pareja (mecánica del mochi) ──
// Solo los campos que la semilla marca en `compartir`; lo demás (p. ej. comoSeSiente) nunca sale del teléfono.
// `alCompartir[campo]` recorta un campo antes de enviarlo (Semilla no.8: sin lo que adivinó de su pareja).
// `compartir` puede ser una lista fija o depender de lo que la persona eligió compartir.
export function respuestasCompartibles(config, resultado = {}) {
  return Object.fromEntries((valor(config.compartir, resultado) || [])
    .filter(c => resultado[c] !== undefined)
    .map(c => [c, config.alCompartir?.[c] ? config.alCompartir[c](resultado[c]) : resultado[c]]));
}

// Estado del mochi de una semilla a partir de su documento compartido (lessons/{pareja}_{semilla}):
// cada mitad está puesta cuando esa persona terminó la semilla y guardó sus respuestas.
export function mochiSemilla(doc = {}, miRol, rolPareja) {
  const mitad = rol => (doc?.[rol] === true && doc?.respuestas?.[rol] ? doc.respuestas[rol] : null);
  const mia = mitad(miRol);
  const suya = mitad(rolPareja);
  return { mia, suya, abierto: !!(mia && suya) };
}

// Respuesta en una pantalla del mochi (o en una parte de ella: `clave`); null si la saltó
// Con `campos` (Semilla no.12: dos partes en un mismo mochi) da un objeto con las partes contestadas, o null
export function respuestaEnPaso(p, r) {
  if (Array.isArray(p?.campos)) {
    const partes = Object.fromEntries(p.campos.map(c => [c, respuestaEnPaso({ campo: c }, r)]).filter(([, x]) => x !== null));
    return Object.keys(partes).length ? partes : null;
  }
  const v = p?.clave ? r?.[p.campo]?.[p.clave]?.mia : r?.[p?.campo];
  if (typeof v === "string") return textoListo(v) ? v : null;
  return Array.isArray(v) ? (v.length ? v : null) : v ?? null;
}

// Lo que contestó la pareja en un paso con `mochi`: solo si los dos contestaron esa pregunta
export const suyaVisible = (p, mias, suyas) =>
  (p?.mochi && respuestaEnPaso(p, mias) !== null ? respuestaEnPaso(p, suyas) : null);

// "¿Cómo está la cuenta hoy?": nuevo valor y su fecha en el historial (`clave`: con qué nombre se guarda el valor)
export const conSaldoHoy = (mias = {}, campo, campoHistorial, valorHoy, ahora = Date.now(), clave = "valor") => ({
  [campo]: valorHoy,
  [campoHistorial]: [...(mias[campoHistorial] || []), { [clave]: valorHoy, fecha: new Date(ahora).toISOString() }],
});

// ── Semilla no.9 ──

// Título y opciones que dependen de lo que ya contestó
export const pantallaResuelta = (p, respuestas) => ({ ...p, titulo: valor(p.titulo, respuestas), opciones: valor(p.opciones, respuestas) });

// Autoevaluación de los dos: cuántas filas marcaron ambos como `logrado` y en cuáles solo lo marcó uno
export function compararFilas(p, mia, suya) {
  const si = (r, f) => r?.[f.id] === p.logrado;
  return {
    n: p.filas.filter(f => si(mia, f) && si(suya, f)).length,
    distintas: p.filas.filter(f => si(mia, f) !== si(suya, f)).map(f => f.id),
  };
}

// "La vez pasada": cuántas tenían juntos antes del último cambio de cualquiera de los dos; null si no subió.
// Cada historial = [{ [p.campo], fecha ISO }]
export function conteoAnterior(p, mias = [], suyas = []) {
  const eventos = [...mias.map(x => ["mia", x]), ...suyas.map(x => ["suya", x])].sort(([, a], [, b]) => (a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : 0));
  const van = {};
  const conteos = [];
  for (const [quien, x] of eventos) {
    van[quien] = x[p.campo];
    if (van.mia && van.suya) conteos.push(compararFilas(p, van.mia, van.suya).n);
  }
  const [antes, hoy] = conteos.slice(-2);
  return hoy > antes ? antes : null;
}

// Respuestas como estaban al terminar la semilla: el campo que se puede volver a contestar toma su primer valor (null si lo saltó)
export const respuestasAlTerminar = (mias, campo, campoHistorial) => ({
  ...mias, [campo]: (mias[campoHistorial] || []).find(x => x.fecha === mias.completadaEn)?.[campo] ?? null,
});

// Escenas en serie: se guarda { idx, respuestas: { escenaId: opcionId }, terminado }
export function estadoEscenas(p, respuestas = {}) {
  const q = respuestas[p.campo] || {};
  const idx = Math.min(q.idx || 0, p.escenas.length - 1);
  const escena = p.escenas[idx];
  const elegida = q.respuestas?.[escena.id] || null;
  return { idx, escena, elegida, acerto: elegida === escena.correcta, ultima: idx === p.escenas.length - 1 };
}
// La primera respuesta se queda: después se muestra cuál era y se puede seguir
export function responderEscena(p, respuestas = {}, opcionId) {
  const { escena, elegida } = estadoEscenas(p, respuestas);
  const q = respuestas[p.campo] || {};
  if (elegida) return { [p.campo]: q };
  const dadas = { ...(q.respuestas || {}), [escena.id]: opcionId };
  return { [p.campo]: { ...q, respuestas: dadas, terminado: p.escenas.every(e => !!dadas[e.id]) } };
}

// ── Semilla de Reestructuración Cognitiva (TCC) ──

// Juego de las gafas: en qué ronda va, qué eligió y si ya comprobó.
// Se guarda en respuestas: gafas = { fraseId: opcionId }, gafasComprobadas = [fraseId], gafasRonda = n
export function estadoGafas(p, respuestas = {}) {
  const ronda = Math.min(respuestas.gafasRonda || 0, p.frases.length - 1);
  const frase = p.frases[ronda];
  const elegida = respuestas.gafas?.[frase.id] || null;
  const comprobada = (respuestas.gafasComprobadas || []).includes(frase.id);
  return { ronda, frase, elegida, comprobada, ultima: ronda === p.frases.length - 1, acerto: comprobada && elegida === frase.correcta };
}

// Medidor 0–10: valor actual o, si no lo ha movido, el de otro campo (Ahora empieza en Antes) o 5
export function valorMedidor(m, respuestas = {}) {
  const v = respuestas[m.campo];
  if (typeof v === "number") return v;
  const base = m.porDefectoDe ? respuestas[m.porDefectoDe] : undefined;
  return typeof base === "number" ? base : 5;
}

// Al continuar, el medidor que no se movió se guarda con su valor por defecto
export const conMedidor = (p, respuestas = {}) =>
  (p?.medidor ? { ...respuestas, [p.medidor.campo]: valorMedidor(p.medidor, respuestas) } : respuestas);

export const alternativasListas = (lista = []) => (Array.isArray(lista) ? lista : []).filter(textoListo).map(t => t.trim());

// Pista que inserta el inicio de la frase en el campo: si está vacío (o solo tiene otra pista), lo reemplaza;
// si ya escribió algo, la agrega al principio.
export function insertarPista(actual = "", inicio, pistas = []) {
  const t = (actual || "").trim();
  if (!t || pistas.some(x => x.inserta.trim() === t)) return inicio;
  return `${inicio}${t.charAt(0).toLowerCase()}${t.slice(1)}`;
}

// ── Reto diario de 7 días en la rutina personal (privado) ──
// Cada día se registra { pensamiento, intensidadAntes, alternativas, intensidadDespues }.
// `desdeManana` (Semilla no.1): los días completos empiezan mañana, pero hoy ya se puede marcar.
// `datos`: datos propios de la semilla (Semilla no.1: momento, canal e ideas para cada día).
const finDiario = (dias, desdeManana, ahora) => {
  const fin = new Date(ahora);
  fin.setHours(0, 0, 0, 0);
  fin.setDate(fin.getDate() + dias + (desdeManana ? 1 : 0));
  return fin.toISOString(); // medianoche después del último día
};
export function crearRetoDiario({ tipo, texto, dias = 7, desdeManana = false, datos, ahora = Date.now() }) {
  return {
    id: nuevoId(ahora),
    tipo,
    diario: true,
    texto,
    dias,
    ...(datos || {}),
    registros: {},
    creadoEn: new Date(ahora).toISOString(),
    fechaLimite: finDiario(dias, desdeManana, ahora),
    estado: "pendiente",
  };
}
// Repitió la semilla con la misión en curso: la misma misión con lo nuevo y sus días desde el principio
export const actualizarRetoDiario = (reto, { texto, dias = 7, desdeManana = false, datos, ahora = Date.now() }) =>
  ({ ...reto, texto, dias, ...(datos || {}), fechaLimite: finDiario(dias, desdeManana, ahora) });
// Al terminar sus días, la persona elige seguir otros tantos (contando hoy)
export const seguirRetoDiario = (reto, ahora = Date.now()) => ({ ...reto, fechaLimite: finDiario(reto.dias, false, ahora) });

export const registrarDiario = (reto, fecha, entrada) => ({ ...reto, registros: { ...(reto.registros || {}), [fecha]: entrada } });

// Promedio de intensidad antes y después (solo para la persona). null si no hay registros.
export function promedioDiario(reto) {
  const regs = Object.values(reto?.registros || {}).filter(x => typeof x?.intensidadAntes === "number" && typeof x?.intensidadDespues === "number");
  if (!regs.length) return null;
  const prom = k => Math.round((regs.reduce((s, x) => s + x[k], 0) / regs.length) * 10) / 10;
  return { antes: prom("intensidadAntes"), despues: prom("intensidadDespues"), dias: regs.length };
}

// ── Semilla de Regulación Emocional (DBT) ──

// Juego "Pon en orden el STOP": tocar una fila la agrega al final (recibe su número); tocarla otra vez la quita
// y las que venían después se recorren.
export const alternarOrden = (orden = [], id) => (orden.includes(id) ? orden.filter(x => x !== id) : [...orden, id]);

// Al comprobar: si acertó, ok; si no, cuáles filas quedaron en un lugar equivocado y con cuántas se puede quedar
// (las que ya estaban bien desde el principio, para reintentar sin empezar de cero).
export function comprobarOrden(orden = [], correcto = []) {
  const ok = orden.length === correcto.length && orden.every((id, i) => id === correcto[i]);
  const mal = orden.filter((id, i) => id !== correcto[i]);
  let prefijo = 0;
  while (prefijo < orden.length && orden[prefijo] === correcto[prefijo]) prefijo++;
  return { ok, mal, conservar: orden.slice(0, prefijo) };
}

// Frase propia (pantalla 9): cuenta desde `minimo` caracteres sin espacios a los lados
export const fraseLista = (t, minimo = 3) => typeof t === "string" && t.trim().length >= minimo;

// Agrega la frase a la caja de emergencia sin duplicarla
export function agregarFraseCaja(caja = [], texto, ahora = Date.now()) {
  const t = (texto || "").trim();
  if (!t) return caja;
  if (caja.some(f => f.texto.trim() === t)) return caja;
  return [...caja, { id: nuevoId(ahora), texto: t, creadoEn: new Date(ahora).toISOString() }];
}

// Respiración guiada: en qué momento va a partir de los segundos transcurridos.
// Cada ronda = inhala `inhala` s + exhala `exhala` s. cuenta va de 1 a la duración de la fase.
export function momentoRespiracion(segundos, { inhala = 4, exhala = 6, rondas = 5 } = {}) {
  const ciclo = inhala + exhala;
  const s = Math.max(0, Math.floor(segundos));
  if (s >= ciclo * rondas) return { terminado: true, ronda: rondas, fase: "exhala", cuenta: exhala };
  const ronda = Math.floor(s / ciclo) + 1;
  const enCiclo = s % ciclo;
  return enCiclo < inhala
    ? { terminado: false, ronda, fase: "inhala", cuenta: enCiclo + 1 }
    : { terminado: false, ronda, fase: "exhala", cuenta: enCiclo - inhala + 1 };
}

// ── Juego de clasificar ──
// tablero = { colocadas: { tarjetaId: cajaId }, ultima: { tarjeta, ok } }. Solo se colocan las correctas;
// una caja equivocada deja la tarjeta en su lugar para volver a intentar (sin puntos ni marcador).
export function soltarTarjeta(p, tablero = {}, tarjetaId, cajaId) {
  const colocadas = tablero.colocadas || {};
  const tarjeta = p.tarjetas.find(t => t.id === tarjetaId);
  if (!tarjeta || colocadas[tarjetaId]) return tablero;
  const ok = tarjeta.caja === cajaId;
  return { colocadas: ok ? { ...colocadas, [tarjetaId]: cajaId } : colocadas, ultima: { tarjeta: tarjetaId, ok } };
}
export const juegoTerminado = (p, tablero = {}) => p.tarjetas.every(t => !!tablero.colocadas?.[t.id]);
// Al volver a un juego ya terminado, todas las tarjetas están en su caja
// Primera cosa pendiente de una pantalla que pide varias: [[ya está, "Falta…"], …]. El botón apagado lo dice (config `pendiente`).
export const primeraFalta = (...partes) => partes.find(([listo]) => !listo)?.[1] || null;

export const textoBoton = (p, respuestas = {}, eleccion = {}, habilitado = puedeContinuar(p, { respuestas, eleccion })) =>
  (!habilitado && p.pendiente?.(respuestas, eleccion)) || valor(p.boton, respuestas);

// "Parte 1 de 3" de las semillas: las mismas partes que anuncia su portada (`config.partes`). La portada y la pantalla
// final no cuentan. null si esta pantalla no es un paso.
// Al repetir solo un pedazo ("Investigar otra idea") no están todas las partes: ahí cuenta pantallas, "Paso 1 de 4".
const FUERA_DE_PASOS = ["inicio", "listo", "listo_reto", "sembrada", "cierre_sin_reto"];
export function avanceDe(config, pantalla, respuestas = {}) {
  const { partes } = config, ids = Object.keys(config.pantallas);
  if (partes?.every(x => ids.includes(x))) {
    if (!ids.includes(pantalla) || FUERA_DE_PASOS.includes(config.pantallas[pantalla].tipo)) return null;
    return { nombre: "Parte", paso: partes.filter(x => ids.indexOf(x) <= ids.indexOf(pantalla)).length, total: partes.length };
  }
  const ruta = [], vistas = new Set();
  let id = config.inicio;
  while (id && config.pantallas[id] && !vistas.has(id)) {
    vistas.add(id);
    if (!FUERA_DE_PASOS.includes(config.pantallas[id].tipo)) ruta.push(id);
    id = siguientePantalla(config, id, respuestas);
  }
  const i = ruta.indexOf(pantalla);
  return i < 0 || ruta.length < 2 ? null : { nombre: "Paso", paso: i + 1, total: ruta.length };
}

export const tableroCompleto = p => ({ colocadas: Object.fromEntries(p.tarjetas.map(t => [t.id, t.caja])) });

// ── Frase final (Semilla no.13) ──
// La frase se arma con p.armar(respuestas). Si la editó a mano, se guarda { texto, base }: la edición vale mientras
// lo armado no cambie (si regresa y cambia una parte, se vuelve a armar).
export function fraseActual(p, respuestas = {}) {
  const armada = p.armar(respuestas);
  const v = respuestas[p.campo];
  return v && v.base === armada && typeof v.texto === "string" ? v.texto : armada;
}

// ── Juego de ordenar (Semilla no.12) ──
// estado = { puestas: [ids en orden], ultima: { id, ok } }. Solo entra la tarjeta que sigue; otra se queda
// en su lugar para volver a intentar (sin puntos ni marcador). p.tarjetas viene en el orden correcto.
export function tocarEnOrden(p, estado = {}, id) {
  const puestas = estado.puestas || [];
  if (puestas.includes(id) || !p.tarjetas.some(t => t.id === id)) return estado;
  const ok = p.tarjetas[puestas.length].id === id;
  return { puestas: ok ? [...puestas, id] : puestas, ultima: { id, ok } };
}
export const ordenTerminado = (p, estado = {}) => (estado.puestas || []).length === p.tarjetas.length;

// Quita del avance guardado los campos que deben quedarse solo en el teléfono
export const sinCamposLocales = (respuestas = {}, campos = []) =>
  Object.fromEntries(Object.entries(respuestas).filter(([k]) => !campos.includes(k)));
