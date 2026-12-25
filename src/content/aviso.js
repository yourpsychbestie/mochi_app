// Edad y consentimiento antes de guardar datos. Textos aprobados por Johana el 25 dic 2026; falta revisión legal.
// Si cambia lo que se acepta, sube AVISO_VERSION (src/logic/aviso.js) y se vuelve a pedir.
export const AVISO = {
  titulo: "Antes de empezar",
  puntos: [
    { titulo: "Qué guardamos", texto: "Tu correo, tu nombre, lo que escribes o respondes y las fotos que agregues. Puede incluir temas sensibles, como tus emociones o cómo va tu relación." },
    { titulo: "Quién lo ve", texto: "Tu pareja ve lo que es para los dos. Lo que dice “Solo tú” no se lo mostramos." },
    { titulo: "Dónde está", texto: "En internet, en un servicio de Google, no solo en tu teléfono. No vendemos tu información." },
    { titulo: "Tú decides", texto: "Puedes borrar tu cuenta cuando quieras, en Ajustes." },
  ],
  enlace: "Leer el aviso de privacidad completo",
  enlaceHref: "https://mochi-app.netlify.app/privacidad/",
  edad: "Tengo 18 años o más.",
  acepto: "Acepto que Mochi guarde y use mi información, también la sensible, como dice el aviso de privacidad.",
  boton: "Aceptar y seguir",
  // Cuenta nueva: regresa al formulario. Cuenta que ya existía: cierra la sesión, sin borrar nada
  volver: "Ahora no",
  salir: "Ahora no, cerrar sesión",
  borrar: "Prefiero borrar mi cuenta",
  borrarHref: "https://mochi-app.netlify.app/eliminar-cuenta",
};
