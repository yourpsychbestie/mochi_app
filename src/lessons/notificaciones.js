// Notificaciones locales de las semillas (solo en iOS/Android; en web no hace nada
// y el check-in aparece al abrir la app cuando ya toca).
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { notifIdDeReto, textoListo } from "../logic/leccionFlow";

const nativo = () => Capacitor.isNativePlatform();

export async function programarCheckin(reto, { titulo, cuerpo }) {
  if (!nativo()) return false;
  try {
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== "granted") perm = await LocalNotifications.requestPermissions();
    if (perm.display !== "granted") return false;
    await LocalNotifications.schedule({
      notifications: [{
        id: notifIdDeReto(reto.id),
        title: titulo,
        // La frase NO va en la notificación: se ve en la pantalla bloqueada
        body: textoListo(cuerpo) ? cuerpo : "",
        schedule: { at: new Date(reto.checkinEn) },
        extra: { retoId: reto.id },
      }],
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function cancelarCheckin(reto) {
  if (!nativo()) return;
  try { await LocalNotifications.cancel({ notifications: [{ id: notifIdDeReto(reto.id) }] }); } catch (e) {}
}

// Al tocar la notificación → abre el check-in de ese reto
export function escucharCheckin(cb) {
  if (!nativo()) return () => {};
  const h = LocalNotifications.addListener("localNotificationActionPerformed", a => {
    const id = a?.notification?.extra?.retoId;
    if (id) cb(id);
  });
  return () => { Promise.resolve(h).then(x => x?.remove?.()).catch(() => {}); };
}

// ── Genéricas (planes de la Semilla no.2 y siguientes) ──
// `clave` es un texto estable (p. ej. "checkin_plan_<id>"); se convierte en id numérico.
export async function programarNotif({ clave, at, titulo, cuerpo, extra }) {
  if (!nativo()) return false;
  try {
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== "granted") perm = await LocalNotifications.requestPermissions();
    if (perm.display !== "granted") return false;
    await LocalNotifications.schedule({
      notifications: [{
        id: notifIdDeReto(clave),
        title: titulo,
        body: textoListo(cuerpo) ? cuerpo : "",
        schedule: { at: new Date(Math.max(new Date(at).getTime(), Date.now() + 1000)) },
        extra,
      }],
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function cancelarNotif(clave) {
  if (!nativo()) return;
  try { await LocalNotifications.cancel({ notifications: [{ id: notifIdDeReto(clave) }] }); } catch (e) {}
}

// Al tocar una notificación con `extra.planId` → cb(planId, extra)
export function escucharPlanes(cb) {
  if (!nativo()) return () => {};
  const h = LocalNotifications.addListener("localNotificationActionPerformed", a => {
    const extra = a?.notification?.extra;
    if (extra?.planId) cb(extra.planId, extra);
  });
  return () => { Promise.resolve(h).then(x => x?.remove?.()).catch(() => {}); };
}
