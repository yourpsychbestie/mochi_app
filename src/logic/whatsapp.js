// Abre WhatsApp con el texto ya escrito. Mochi no manda nada: la persona elige el chat y toca enviar.
export const enlaceWhatsApp = texto => `https://wa.me/?text=${encodeURIComponent(texto)}`;
export const abrirWhatsApp = texto => window.open(enlaceWhatsApp(texto), "_blank");
