// Invitación con sobrecito. Muestra aprobada por Johana el 25 dic 2026: prototipos/invitacion/invitacion-todas.png
// {nombre} = quien invita. PROPUESTO = no estaba en la muestra, falta su visto bueno.
export const SOBRE = {
  whatsapp: "Te dejé algo en Mochi 🐼", // PROPUESTO
  elegir: {
    titulo: "¿Qué guardas en el sobre?",
    sub: "Tu pareja lo abre al tocar tu invitación",
    deJacaranda: "Tu frase de la jacaranda",
    sugeridas: ["Te guardé un lugar en nuestro jardín", "Quiero hacer esto contigo"],
    propia: "+ Escribir la mía",
    placeholder: "Escribe algo para tu pareja", // PROPUESTO
    nota: "Quien tenga el enlace podrá leerla",
    boton: "Mandar por WhatsApp",
    mandando: "Cerrando el sobre…", // PROPUESTO
    sinSobre: "No pudimos guardar el sobre. Tu invitación va con el código.", // PROPUESTO
  },
  cerrado: { titulo: "{nombre} te dejó algo", sub: "Te está esperando en su jardín", para: "Para ti", boton: "Abrir mi sobre", nota: "Puedes leerlo sin crear una cuenta" },
  abierto: { titulo: "{nombre} te escribió esto", que: "Mochi es un jardín para los dos, con ejercicios cortitos para quererse mejor.", boton: "Entrar a nuestro jardín", no: "Ahora no" },
  entrar: {
    titulo: "Tu lugar está listo", sub: "Vas a entrar al jardín de {nombre}",
    nombre: "¿Cómo te llamas?", nombrePh: "Tu nombre", correo: "Correo", correoPh: "tu@correo.com", clave: "Contraseña", clavePh: "Mínimo 6 caracteres",
    boton: "Entrar", entrando: "Entrando…", yaTengo: "Ya tengo cuenta",
    conCuenta: { sub: "Entra con tu cuenta de Mochi", clavePh: "Tu contraseña", volver: "Crear una cuenta" }, // PROPUESTO
  },
  // PROPUESTO
  buscando: "Buscando tu sobre…",
  noAbre: { titulo: "Este sobre ya no se puede abrir", sub: "Pídele a tu pareja que te mande otro", boton: "Ir a Mochi" },
  sinInternet: { titulo: "No pudimos abrir tu sobre", sub: "Revisa tu internet y vuelve a intentar", boton: "Intentar otra vez" },
  sinNombre: "Tu pareja",
};
