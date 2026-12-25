// Abre WhatsApp con el texto ya escrito. Mochi no manda nada: la persona elige el chat y toca enviar.
import { Capacitor } from "@capacitor/core";
export const enlaceWhatsApp = texto => `https://wa.me/?text=${encodeURIComponent(texto)}`;
export const abrirWhatsApp = texto => window.open(enlaceWhatsApp(texto), "_blank");
// Cuando antes hay que guardar algo: en la web la pestaña se abre desde el toque (Safari bloquea las que se abren después)
export function apartarWhatsApp() {
  if (Capacitor.isNativePlatform()) return abrirWhatsApp;
  const w = window.open("", "_blank");
  return texto => { if (w && !w.closed) w.location.href = enlaceWhatsApp(texto); else window.location.href = enlaceWhatsApp(texto); };
}
