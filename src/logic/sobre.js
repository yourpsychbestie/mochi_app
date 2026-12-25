// La invitación con sobrecito: el enlace, lo que lleva y qué se puede guardar. Sin interfaz.
import { textoListo } from "./leccionFlow";
import { SOBRE } from "../content/sobre";

export const MAX_FRASE = 140;
export const SITIO = "https://mochi-app.netlify.app/";
const LETRAS = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const FORMA = /^[A-Za-z0-9]{22}$/;

// La llave del enlace: larga y al azar, para que nadie pueda adivinarla (el código de pareja tiene solo 6 letras)
export function nuevaLlave(azar = n => crypto.getRandomValues(new Uint8Array(n))) {
  let t = "";
  while (t.length < 22) for (const b of azar(32)) if (b < 216 && t.length < 22) t += LETRAS[b % 54]; // 216 = 54 × 4: todas salen igual de seguido
  return t;
}
export const enlaceSobre = llave => `${SITIO}?sobre=${llave}`;
export function llaveDeEnlace(search = "") {
  const l = new URLSearchParams(search).get("sobre");
  return l && FORMA.test(l) ? l : null;
}
export const mensajeSobre = llave => `${SOBRE.whatsapp} ${enlaceSobre(llave)}`;

const limpia = t => String(t || "").trim().replace(/\s+/g, " ");
// Lo que se puede guardar: la frase de la jacaranda (si ya la hizo) y las sugeridas
export function opcionesSobre(fraseJacaranda) {
  const suya = limpia(fraseJacaranda);
  return [...(textoListo(suya) && suya.length <= MAX_FRASE ? [{ id: "jacaranda", texto: suya, de: SOBRE.elegir.deJacaranda }] : []),
    ...SOBRE.elegir.sugeridas.map((texto, i) => ({ id: `s${i}`, texto }))];
}
export const fraseElegida = (opciones, elegida, propia) => (elegida === "propia" ? limpia(propia).slice(0, MAX_FRASE) : opciones.find(o => o.id === elegida)?.texto || "");
export const nombreSobre = n => { const t = limpia(n).slice(0, 40); return !t || t === "?" || /^Persona [AB]$/.test(t) ? "" : t; };

// Cuando la pareja se une, quien invitó pone su nombre en su propio perfil ("Ana & ?" → "Ana & Beto").
// Si ya habían escrito un nombre a mano, no se toca.
export const nombresAlUnirse = (mios, delCodigo) => (/ & \?$/.test(mios || "") && delCodigo && !/ & \?$/.test(delCodigo) ? delCodigo : null);
