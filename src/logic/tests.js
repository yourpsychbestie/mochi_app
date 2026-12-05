// Puntajes de los tests de personalidad (funciones puras).
// Las respuestas llegan como { [indice]: "1".."5" } o números.
import { MINI_IPIP, ECR_RS, IPIP_VIA, STRENGTHS, SCS_SF, CSI_4, CSI_CORTE } from "../content/tests";

const num = (v) => {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
const valor = (raw, key) => (key === "reverse" ? 6 - raw : raw); // escala 1–5
const aPorcentaje = (media) => Math.round(((media - 1) / 4) * 100);

export function completo(items, respuestas) {
  return items.every((_, i) => num(respuestas?.[i]) != null);
}

export function calcularBigFive(respuestas) {
  const suma = { E: 0, A: 0, C: 0, N: 0, O: 0 };
  const cuenta = { E: 0, A: 0, C: 0, N: 0, O: 0 };
  MINI_IPIP.forEach((q, i) => {
    const raw = num(respuestas?.[i]);
    if (raw == null) return;
    suma[q.domain] += valor(raw, q.key);
    cuenta[q.domain] += 1;
  });
  const out = {};
  Object.keys(suma).forEach((k) => {
    const media = cuenta[k] ? suma[k] / cuenta[k] : 3;
    out[k] = { score: aPorcentaje(media), level: media >= 3.6 ? "alto" : media <= 2.4 ? "bajo" : "medio", raw: media };
  });
  return out;
}

// Fraley recomienda dimensiones; el estilo es solo una etiqueta amable de la tendencia.
export const APEGO_CORTE = 3.5;
export function calcularApego(respuestas) {
  const d = { anxiety: [0, 0], avoidance: [0, 0] };
  ECR_RS.forEach((q, i) => {
    const raw = num(respuestas?.[i]);
    if (raw == null) return;
    d[q.dim][0] += valor(raw, q.key);
    d[q.dim][1] += 1;
  });
  const anx = d.anxiety[1] ? d.anxiety[0] / d.anxiety[1] : 1;
  const avo = d.avoidance[1] ? d.avoidance[0] / d.avoidance[1] : 1;
  const altaAnx = anx >= APEGO_CORTE;
  const altaAvo = avo >= APEGO_CORTE;
  const style = altaAnx && altaAvo ? "fearful" : altaAnx ? "anxious" : altaAvo ? "avoidant" : "secure";
  return { anxiety: aPorcentaje(anx), avoidance: aPorcentaje(avo), style };
}

export function calcularFortalezas(respuestas) {
  const suma = {};
  IPIP_VIA.forEach((q, i) => {
    const raw = num(respuestas?.[i]);
    if (raw == null) return;
    suma[q.strength] = (suma[q.strength] || 0) + raw;
  });
  // Empates: se respeta el orden del catálogo para que el resultado sea estable
  const ranked = Object.keys(STRENGTHS).sort((a, b) => (suma[b] || 0) - (suma[a] || 0));
  return { top: ranked.slice(0, 3), ranked };
}

// Neff: 1–2.49 baja, 2.5–3.5 media, 3.51–5 alta
export function calcularAutocompasion(respuestas) {
  let suma = 0, cuenta = 0;
  SCS_SF.forEach((q, i) => {
    const raw = num(respuestas?.[i]);
    if (raw == null) return;
    suma += valor(raw, q.key);
    cuenta += 1;
  });
  const media = cuenta ? suma / cuenta : 0;
  const nivel = media < 2.5 ? "baja" : media <= 3.5 ? "media" : "alta";
  return { media: Math.round(media * 100) / 100, nivel };
}

export function calcularCSI(respuestas) {
  const total = CSI_4.reduce((s, _, i) => s + (num(respuestas?.[i]) ?? 0), 0);
  return { total, bajo: total < CSI_CORTE };
}

// Agrega un check-in al historial; uno por mes (el nuevo reemplaza al del mismo mes).
export function agregarCheckinCSI(historial, total, fecha) {
  const mes = fecha.slice(0, 7);
  const resto = (historial || []).filter((h) => h.fecha.slice(0, 7) !== mes);
  return [...resto, { fecha, total }].sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(-12);
}

export function tocaCheckinCSI(historial, hoy) {
  const ultimo = (historial || [])[historial?.length - 1];
  return !ultimo || ultimo.fecha.slice(0, 7) !== hoy.slice(0, 7);
}
