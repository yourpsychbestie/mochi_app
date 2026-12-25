import { CLAVE } from "../content/clave";

// Pide el enlace. → { ok, texto }. Un correo sin cuenta responde igual que uno con cuenta.
export async function pedirEnlaceClave(correo, mandar) {
  const c = String(correo || "").trim().toLowerCase();
  const listo = { ok: true, texto: CLAVE.listoSub.replace("{correo}", c) };
  if (!c) return { ok: false, texto: CLAVE.faltaCorreo };
  if (!/^\S+@\S+\.\S+$/.test(c)) return { ok: false, texto: CLAVE.correoMal };
  try { await mandar(c); return listo; } catch (e) {
    const code = e?.code || "";
    if (code === "auth/user-not-found") return listo;
    return { ok: false, texto: { "auth/invalid-email": CLAVE.correoMal, "auth/missing-email": CLAVE.faltaCorreo, "auth/too-many-requests": CLAVE.muchos, "auth/network-request-failed": CLAVE.sinRed }[code] || CLAVE.falla };
  }
}
