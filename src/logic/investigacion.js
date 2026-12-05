// Donación anónima de respuestas para investigación.
//
// Reglas de anonimato:
// - Nada que identifique: sin uid, email, nombres, código de pareja ni texto libre.
// - Cada donación es un documento nuevo con id al azar (addDoc). No se pueden ligar
//   entre sí, ni con la pareja, ni con la cuenta. Por eso tampoco se pueden borrar a pedido.
// - Fecha solo por mes. Datos generales solo por rangos y siempre con "prefiero no decir".
// - Solo se dona con consentimiento explícito, por test, y desmarcado por defecto.
import { MINI_IPIP, ECR_RS, IPIP_VIA, SCS_SF, CSI_4, disponible } from "../content/tests";
import { calcularBigFive, calcularApego, calcularFortalezas, calcularAutocompasion, calcularCSI, completo } from "./tests";

// Apagado hasta revisar consentimiento y ética, y publicar firestore.rules y privacidad.html.
// En false: no aparece "Ayuda a la ciencia" y no se envía ninguna donación.
export const INVESTIGACION_ACTIVA = false;

export const CONSENTIMIENTO_VERSION = 1;

const TODOS_LOS_TESTS = [
  { id: "bigfive", label: "Tus 5 rasgos (Big Five)", privado: false },
  { id: "attachment", label: "Apego en pareja", privado: false },
  { id: "strengths", label: "Fortalezas de carácter", privado: false },
  { id: "autocompasion", label: "¿Cómo te tratas? (autocompasión)", privado: true },
  { id: "csi", label: "¿Cómo estamos? (check-in mensual)", privado: true },
];

// Solo los que no esperan permiso de sus autores
export const TESTS_INVESTIGACION = TODOS_LOS_TESTS.filter((t) => disponible(t.id));

const INSTRUMENTOS = {
  bigfive: { nombre: "mini-ipip", items: MINI_IPIP, puntaje: (r) => Object.fromEntries(Object.entries(calcularBigFive(r)).map(([k, v]) => [k, v.score])) },
  attachment: { nombre: "ecr-rs-pareja", items: ECR_RS, puntaje: (r) => { const a = calcularApego(r); return { ansiedad: a.anxiety, evitacion: a.avoidance }; } },
  strengths: { nombre: "ipip-via-corto", items: IPIP_VIA, puntaje: (r) => ({ top: calcularFortalezas(r).top }) },
  autocompasion: { nombre: "scs-sf", items: SCS_SF, puntaje: (r) => ({ media: calcularAutocompasion(r).media }) },
  csi: { nombre: "csi-4", items: CSI_4, puntaje: (r) => ({ total: calcularCSI(r).total }) },
};

export const DEMO_OPCIONES = {
  edad: { label: "Edad", opciones: ["18–24", "25–29", "30–34", "35–44", "45+"] },
  tiempo: { label: "Tiempo juntos", opciones: ["Menos de 1 año", "1–3 años", "3–5 años", "5–10 años", "Más de 10 años"] },
  genero: { label: "Género", opciones: ["Mujer", "Hombre", "No binario", "Otro"] },
  convivencia: { label: "¿Viven juntos?", opciones: ["Sí", "No", "A distancia"] },
};
export const NO_DECIR = "Prefiero no decir";

export const CONSENTIMIENTO_VACIO = { version: 0, tests: {}, demo: {} };

export function puedeDonar(consentimiento, testId) {
  return !!consentimiento && consentimiento.version === CONSENTIMIENTO_VERSION && consentimiento.tests?.[testId] === true;
}

// Solo deja pasar valores de la lista; cualquier otra cosa se vuelve "Prefiero no decir".
export function limpiarDemo(demo) {
  return Object.fromEntries(Object.entries(DEMO_OPCIONES).map(([k, d]) => [k, d.opciones.includes(demo?.[k]) ? demo[k] : NO_DECIR]));
}

// Devuelve el documento a guardar, o null si no hay consentimiento o el test está incompleto.
export function armarDonacion({ testId, respuestas, consentimiento, fecha }) {
  const inst = INSTRUMENTOS[testId];
  if (!inst || !disponible(testId) || !puedeDonar(consentimiento, testId) || !completo(inst.items, respuestas)) return null;
  return {
    test: inst.nombre,
    consentimiento: CONSENTIMIENTO_VERSION,
    mes: fecha.slice(0, 7),
    respuestas: inst.items.map((_, i) => Number(respuestas[i])),
    puntaje: inst.puntaje(respuestas),
    demo: limpiarDemo(consentimiento.demo),
  };
}
