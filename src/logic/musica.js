// Música del Jardín. Web Audio en lugar de <audio>: el loop no deja huequito y no sale en la pantalla de bloqueo.
const RUTA = "/musica/lofi.m4a";
const CLAVE = "mochi_musica";
// La pista dura 54.857 s y el archivo trae medio segundo extra de cada lado:
// así el loop une dentro de la música y no en el silencio que agrega el formato.
export const LOOP = { inicio: 0.25, fin: 0.25 + 2419200 / 44100 };
export const VOLUMEN = 0.45;
const ENTRA = 1.5, SALE = 0.6; // segundos

export const leerMusica = () => { try { return localStorage.getItem(CLAVE) === "1"; } catch { return false; } };
export const guardarMusica = si => { try { localStorage.setItem(CLAVE, si ? "1" : "0"); } catch { /* sin guardado */ } };

const contextoReal = () => {
  // iPhone: "ambient" se mezcla con la música que ya esté sonando y respeta el botón de silencio
  try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch { /* no disponible */ }
  return new (window.AudioContext || window.webkitAudioContext)();
};
const traerReal = async () => {
  const r = await fetch(RUTA);
  if (!r.ok) throw new Error(`musica ${r.status}`);
  return r.arrayBuffer();
};

export function crearMusica({ crearContexto = contextoReal, traer = traerReal } = {}) {
  let ctx, volumen, carga, suena = false, quiere = false, oculta = false, reloj;

  const subir = (a, segundos) => {
    const t = ctx.currentTime, g = volumen.gain, de = g.value;
    g.cancelScheduledValues(t);
    g.setValueAtTime(de, t);
    g.linearRampToValueAtTime(a, t + segundos);
  };
  // Sin esperar su promesa: el navegador la deja pendiente hasta que alguien toca la pantalla
  const despertar = () => { if (quiere && !oculta && ctx && ctx.state !== "running") ctx.resume()?.catch?.(() => {}); };
  const dormir = () => { if (ctx) ctx.suspend()?.catch?.(() => {}); };

  return {
    despertar,
    async sonar() {
      quiere = true;
      clearTimeout(reloj);
      if (!ctx) {
        ctx = crearContexto();
        volumen = ctx.createGain();
        volumen.gain.value = 0;
        volumen.connect(ctx.destination);
      }
      despertar();
      carga ||= traer().then(datos => ctx.decodeAudioData(datos)).catch(e => { carga = null; throw e; });
      const pista = await carga;
      if (!quiere) return;
      if (!suena) {
        const fuente = ctx.createBufferSource();
        Object.assign(fuente, { buffer: pista, loop: true, loopStart: LOOP.inicio, loopEnd: LOOP.fin });
        fuente.connect(volumen);
        fuente.start(0, LOOP.inicio);
        suena = true;
      }
      subir(VOLUMEN, ENTRA);
    },
    callar() {
      if (!quiere) return;
      quiere = false;
      if (volumen) subir(0, SALE);
      clearTimeout(reloj);
      reloj = setTimeout(() => { if (!quiere) dormir(); }, SALE * 1000 + 100);
    },
    // Al salir de la app se pausa; al volver sigue donde iba
    alOcultar(si) {
      oculta = si;
      if (si) dormir(); else despertar();
    },
  };
}
