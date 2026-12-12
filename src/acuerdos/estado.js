// Estado de un acuerdo de la Burbuja visto desde un rol ("owner" | "partner").
// No cambia el formato guardado en Firebase: solo lo interpreta.
//
// tipos:
//   vacio           nadie ha escrito
//   responder       mi pareja escribió o propuso algo y me toca (aceptar / contraoferta / en persona)
//   esperando       yo escribí o propuse y le toca a mi pareja
//   en_persona      decidieron hablarlo en persona; cualquiera escribe lo que acordaron
//   listo_firmar    los dos están de acuerdo en el mismo texto y me falta firmar
//   esperando_firma ya firmé y falta la firma de mi pareja
//   firmado         los dos firmaron

export const otroRol = rol => (rol === "owner" ? "partner" : "owner");

const limpio = t => String(t || "").trim();
const igual = (a, b) => limpio(a).toLowerCase().replace(/\s+/g, " ") === limpio(b).toLowerCase().replace(/\s+/g, " ");

export function estadoAcuerdo(e, rol) {
  e = e || {};
  const otro = otroRol(rol);
  const firmas = e.firmas || {};

  if (e.status === "approved") return { tipo: "firmado", texto: e.approvedText || e.proposalText || "" };

  if (e.status === "firmar" && limpio(e.textoFirmar)) {
    const texto = e.textoFirmar;
    if (firmas[rol] && firmas[otro]) return { tipo: "firmado", texto, falta_cerrar: true };
    if (firmas[rol]) return { tipo: "esperando_firma", texto };
    return { tipo: "listo_firmar", texto };
  }

  if (e.status === "pending" && limpio(e.proposalText)) {
    return e.proposalBy === rol
      ? { tipo: "esperando", texto: e.proposalText, modo: "propuesta" }
      : { tipo: "responder", texto: e.proposalText, modo: "propuesta" };
  }

  if (e.enPersona) return { tipo: "en_persona" };

  const mio = limpio(e[rol]);
  const suyo = limpio(e[otro]);
  if (mio && suyo) {
    if (igual(mio, suyo)) return { tipo: "listo_firmar", texto: suyo };
    return { tipo: "responder", texto: suyo, mio, modo: "respuestas" };
  }
  if (suyo) return { tipo: "responder", texto: suyo, modo: "respuesta" };
  if (mio) return { tipo: "esperando", texto: mio, modo: "respuesta" };
  return { tipo: "vacio" };
}

// Quién ya "puso su mitad" en este momento, para dibujar el mochi y las pastillas con ✓.
// En la etapa de firma, la mitad es la firma.
export function mitades(e, estado, rol) {
  e = e || {};
  const otro = otroRol(rol);
  const t = estado.tipo;
  if (t === "firmado") return { [rol]: true, [otro]: true };
  if (t === "listo_firmar") return { [rol]: true, [otro]: true };
  if (t === "esperando_firma") return { [rol]: true, [otro]: false };
  if (t === "responder") return { [rol]: !!limpio(e[rol]) && estado.modo !== "respuesta", [otro]: true };
  if (t === "esperando") return { [rol]: true, [otro]: estado.modo === "propuesta" && !!limpio(e[otro]) };
  if (t === "en_persona") return { [rol]: !!limpio(e[rol]), [otro]: !!limpio(e[otro]) };
  return { [rol]: false, [otro]: false };
}

// Nuevo doc tras firmar. Si mi pareja ya había firmado este mismo texto, queda aprobado.
export function firmar(prev, rol, texto, ahora = new Date().toISOString()) {
  prev = prev || {};
  const otro = otroRol(rol);
  const mismaRonda = prev.status === "firmar" && igual(prev.textoFirmar, texto);
  const firmas = { ...(mismaRonda ? prev.firmas || {} : {}), [rol]: ahora };
  const base = { ...prev, status: "firmar", textoFirmar: texto, firmas, enPersona: null };
  if (!firmas[otro]) return { doc: base, cerrado: false };
  return { doc: cerrar(base, rol, ahora), cerrado: true };
}

// Convierte un acuerdo con las dos firmas en aprobado (formato de siempre).
export function cerrar(prev, rol, ahora = new Date().toISOString()) {
  const texto = prev.textoFirmar || prev.proposalText || "";
  return {
    ...prev,
    status: "approved",
    approvedText: texto,
    approvedBy: rol,
    approvedAt: ahora,
    proposalText: texto,
    previousAgreement: null,
    enPersona: null,
    history: [...(prev.history || []), { id: Date.parse(ahora) || Date.now(), type: "approved", by: rol, text: texto, at: ahora }],
  };
}

// Aceptar lo que propuso o escribió mi pareja (o lo que acordaron en persona): pasa a firma, sin firmas aún.
export function aceptar(prev, rol, texto, ahora = new Date().toISOString()) {
  prev = prev || {};
  const otro = otroRol(rol);
  return {
    ...prev,
    [rol]: limpio(prev[rol]) || texto,
    [otro]: limpio(prev[otro]) || texto,
    status: "firmar",
    textoFirmar: texto,
    firmas: null, // null y no {}: en Firebase (merge) {} dejaría firmas viejas
    enPersona: null,
    history: [...(prev.history || []), { id: Date.parse(ahora) || Date.now(), type: "accepted", by: rol, text: texto, at: ahora }],
  };
}
