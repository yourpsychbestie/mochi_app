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
    case "elegir_una":
    case "escala":
      return !!respuestas[pantalla.campo];
    case "clasificar":
      return respuestas[pantalla.campo]?.terminado === true;
    case "escribir":
      return textoListo(respuestas[pantalla.campo]?.texto);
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
      return true;
  }
}

// Marca o desmarca una opción (radio reemplaza, checkbox alterna y respeta el máximo).
// Una opción con `excluyente: true` (p. ej. "Prefiero poco contacto") desmarca las demás
// al marcarse, y se desmarca sola cuando se marca otra.
export function alternarOpcion(pantalla, actual, id) {
  if (pantalla.modo === "checkbox") {
    const lista = Array.isArray(actual) ? actual : [];
    if (lista.includes(id)) return lista.filter(x => x !== id);
    if (pantalla.max && lista.length >= pantalla.max) return lista;
    const excluyentes = (pantalla.opciones || []).filter(o => o.excluyente).map(o => o.id);
    if (excluyentes.includes(id)) return [id];
    return [...lista.filter(x => !excluyentes.includes(x)), id];
  }
  return id;
}

// Al llegar al máximo, las opciones no marcadas se desactivan
export function opcionDesactivada(pantalla, actual, id) {
  if (pantalla.modo !== "checkbox" || !pantalla.max) return false;
  const lista = Array.isArray(actual) ? actual : [];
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
// `checkin`: función que da desde cuándo aparece el check-in (Semilla no.6: al día siguiente de venceEn).
export function crearRetoRutina({ tipo, campoTexto = "texto", texto, cuando, presupuesto, gesto, vence, checkin, ahora = Date.now() }) {
  const fechaLimite = (vence || finPeriodo)(cuando, ahora);
  return {
    id: nuevoId(ahora),
    tipo,
    [campoTexto]: texto,
    ...(gesto ? { gesto } : {}),
    cuando,
    ...(presupuesto ? { presupuesto } : {}),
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

export const textoReto = r => r?.idea ?? r?.accion ?? r?.texto ?? "";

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
// `compartir` puede ser una lista fija o depender de lo que la persona eligió compartir.
export function respuestasCompartibles(config, resultado = {}) {
  return Object.fromEntries((valor(config.compartir, resultado) || [])
    .filter(c => resultado[c] !== undefined)
    .map(c => [c, resultado[c]]));
}

// Estado del mochi de una semilla a partir de su documento compartido (lessons/{pareja}_{semilla}):
// cada mitad está puesta cuando esa persona terminó la semilla y guardó sus respuestas.
export function mochiSemilla(doc = {}, miRol, rolPareja) {
  const mitad = rol => (doc?.[rol] === true && doc?.respuestas?.[rol] ? doc.respuestas[rol] : null);
  const mia = mitad(miRol);
  const suya = mitad(rolPareja);
  return { mia, suya, abierto: !!(mia && suya) };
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
export function crearRetoDiario({ tipo, texto, dias = 7, ahora = Date.now() }) {
  const fin = new Date(ahora);
  fin.setHours(0, 0, 0, 0);
  fin.setDate(fin.getDate() + dias);
  return {
    id: nuevoId(ahora),
    tipo,
    diario: true,
    texto,
    dias,
    registros: {},
    creadoEn: new Date(ahora).toISOString(),
    fechaLimite: fin.toISOString(), // medianoche después del último día
    estado: "pendiente",
  };
}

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
export const tableroCompleto = p => ({ colocadas: Object.fromEntries(p.tarjetas.map(t => [t.id, t.caja])) });

// Quita del avance guardado los campos que deben quedarse solo en el teléfono
export const sinCamposLocales = (respuestas = {}, campos = []) =>
  Object.fromEntries(Object.entries(respuestas).filter(([k]) => !campos.includes(k)));
