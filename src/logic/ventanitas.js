// Ventanitas (Semilla no.14): algo pequeño que alguien comparte de sí. Se usan dentro y fuera de la semilla.
//
// Dónde vive cada cosa:
//   - La lista de quien escribe (las guardadas solo para sí y las enviadas, con `oculta`) va en sus datos
//     privados (lenguajes.ventanitas). Nadie más la lee.
//   - Una ventanita ENVIADA también va a la colección compartida "ventanitas" con lo mínimo: autor, profundidad,
//     texto, respuesta y fechas. Nunca guarda si la pareja la abrió o la leyó, ni si quien la envió la ocultó.
//   - La respuesta solo puede ser una de las tres listas.
import { textoListo } from "./leccionFlow";

export const RESPUESTAS = ["gracias", "aqui_estoy", "cuentame_mas"];
export const PROFUNDIDADES = ["ligera", "media", "profunda"];

// "Hoy me sentí…" → "Hoy me sentí " (el campo empieza con la frase lista para seguir escribiendo)
export const inicioEnCampo = inicio => `${String(inicio || "").replace(/…\s*$/, "").trimEnd()} `;

// Al cambiar la profundidad: si el campo está vacío o solo tiene otro inicio, se pone el nuevo.
// Si ya escribió algo suyo, no se le borra.
export function textoAlCambiar(texto, inicioNuevo, inicios = []) {
  const t = String(texto || "").trim();
  const soloInicio = !t || inicios.some(i => inicioEnCampo(i).trim() === t);
  return soloInicio ? inicioEnCampo(inicioNuevo) : texto;
}

// Hay algo que mandar o guardar: no está vacío y no es solo el inicio de la frase
export function textoVentanitaListo(texto, inicios = []) {
  const t = String(texto || "").trim();
  return textoListo(t) && !inicios.some(i => inicioEnCampo(i).trim() === t);
}

export function nuevaVentanita({ id, profundidad, texto, enviada, ahora = new Date() }) {
  return {
    id,
    profundidad: PROFUNDIDADES.includes(profundidad) ? profundidad : null,
    texto: String(texto || "").trim(),
    enviada: !!enviada,
    oculta: false,
    creadaEn: ahora.toISOString(),
  };
}

// Lo que va a la colección compartida (sin `oculta` ni nada de lectura)
export function docCompartido(v, { autorUid, autorRol }) {
  return { id: v.id, autorUid, autorRol, profundidad: v.profundidad, texto: v.texto, respuesta: null, creadaEn: v.creadaEn };
}

// Guarda o reemplaza la ventanita por id. Una ya enviada no se reemplaza (no se puede editar ni borrar).
export function guardarVentanita(lista = [], v) {
  const previa = lista.find(x => x.id === v.id);
  if (previa?.enviada) return lista;
  return previa ? lista.map(x => (x.id === v.id ? { ...previa, ...v } : x)) : [...lista, v];
}

// Ocultar solo la quita de la lista de su autor
export const ocultarVentanita = (lista = [], id) => lista.map(x => (x.id === id ? { ...x, oculta: true } : x));

// La lista propia con la respuesta de la pareja (viene de la colección compartida)
export function conRespuestas(mias = [], compartidas = []) {
  const porId = new Map(compartidas.map(c => [c.id, c]));
  return mias.map(v => {
    const c = v.enviada ? porId.get(v.id) : null;
    return c && RESPUESTAS.includes(c.respuesta) ? { ...v, respuesta: c.respuesta, respondidaEn: c.respondidaEn || null } : v;
  });
}

// "Mis ventanitas": sin las ocultas, la más nueva primero
export const visibles = (lista = []) => lista.filter(v => !v.oculta).sort((a, b) => String(b.creadaEn).localeCompare(String(a.creadaEn)));

// Las que le llegaron y todavía no contesta: la más vieja primero
export const porResponder = (compartidas = [], miUid) => compartidas
  .filter(c => c.autorUid && c.autorUid !== miUid && !RESPUESTAS.includes(c.respuesta))
  .sort((a, b) => String(a.creadaEn).localeCompare(String(b.creadaEn)));

// Respuestas que su autor todavía no ve en el Jardín (`respuestaVista` es suyo y privado)
export const respuestasNuevas = (lista = []) => lista
  .filter(v => v.enviada && !v.oculta && RESPUESTAS.includes(v.respuesta) && !v.respuestaVista)
  .sort((a, b) => String(a.respondidaEn).localeCompare(String(b.respondidaEn)));

export const marcarRespuestaVista = (lista = [], id) => lista.map(x => (x.id === id ? { ...x, respuestaVista: true } : x));
