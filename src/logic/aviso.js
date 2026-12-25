// Aviso de privacidad y edad: qué se acepta, cuándo, y si hace falta pedirlo.
export const AVISO_VERSION = 1;

export const nuevoAcepto = (ahora = new Date()) => ({ version: AVISO_VERSION, fecha: ahora.toISOString(), mayorDeEdad: true, datosSensibles: true });
export const aceptoVigente = a => !!a && a.version === AVISO_VERSION && a.mayorDeEdad === true && a.datosSensibles === true;

const llave = uid => `mochi_acepto_${uid}`;
export const recordarAcepto = (uid, acepto) => { try { localStorage.setItem(llave(uid), JSON.stringify(acepto)); } catch { /* sin espacio: se vuelve a pedir */ } };
const aceptoEnTelefono = uid => { try { return JSON.parse(localStorage.getItem(llave(uid))); } catch { return null; } };

// Sin cuenta no se pide: lo que se prueba así se queda en el teléfono.
// La copia del teléfono evita pedirlo otra vez cuando no hay internet para leer la cuenta.
export const faltaAcepto = user => !!user?.uid && !user.isGuest && !aceptoVigente(user.acepto) && !aceptoVigente(aceptoEnTelefono(user.uid));
