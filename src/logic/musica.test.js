import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { crearMusica, LOOP, VOLUMEN } from "./musica";

const armar = (traer = async () => new ArrayBuffer(8)) => {
  const fuentes = [], rampas = [];
  const ctx = {
    state: "suspended", currentTime: 0, destination: {},
    resume: vi.fn(async () => { ctx.state = "running"; }),
    suspend: vi.fn(async () => { ctx.state = "suspended"; }),
    decodeAudioData: vi.fn(async () => ({ duration: 55.857 })),
    createGain: () => ({ connect() {}, gain: { value: 0, cancelScheduledValues() {}, setValueAtTime() {}, linearRampToValueAtTime: v => rampas.push(v) } }),
    createBufferSource: () => { const f = { connect() {}, start: vi.fn() }; fuentes.push(f); return f; },
  };
  const traerEspia = vi.fn(traer);
  return { musica: crearMusica({ crearContexto: () => ctx, traer: traerEspia }), ctx, fuentes, rampas, traer: traerEspia };
};

describe("música del Jardín", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("no descarga nada hasta que la prenden", () => {
    const { musica, traer } = armar();
    musica.callar(); musica.alOcultar(true); musica.alOcultar(false);
    expect(traer).not.toHaveBeenCalled();
  });

  it("suena en loop, bajito, y una sola vez aunque se pida varias", async () => {
    const { musica, fuentes, rampas, traer } = armar();
    await Promise.all([musica.sonar(), musica.sonar()]);
    expect(traer).toHaveBeenCalledTimes(1);
    expect(fuentes).toHaveLength(1);
    expect(fuentes[0]).toMatchObject({ loop: true, loopStart: LOOP.inicio, loopEnd: LOOP.fin });
    expect(rampas.at(-1)).toBe(VOLUMEN);
  });

  it("si la apagan mientras carga, ya no empieza", async () => {
    const { musica, fuentes } = armar();
    const p = musica.sonar();
    musica.callar();
    await p;
    expect(fuentes).toHaveLength(0);
  });

  it("al callar baja y luego se duerme; si vuelve antes, no se corta", async () => {
    const { musica, ctx, rampas } = armar();
    await musica.sonar();
    musica.callar();
    expect(rampas.at(-1)).toBe(0);
    await musica.sonar();
    vi.runAllTimers();
    expect(ctx.suspend).not.toHaveBeenCalled();
    musica.callar();
    vi.runAllTimers();
    expect(ctx.suspend).toHaveBeenCalledTimes(1);
  });

  it("se pausa al salir de la app y vuelve solo si estaba prendida", async () => {
    const { musica, ctx } = armar();
    await musica.sonar();
    musica.alOcultar(true);
    expect(ctx.state).toBe("suspended");
    musica.despertar();
    expect(ctx.state).toBe("suspended");
    musica.alOcultar(false);
    expect(ctx.state).toBe("running");
    musica.callar();
    vi.runAllTimers();
    musica.alOcultar(true); musica.alOcultar(false);
    expect(ctx.state).toBe("suspended");
  });

  it("si falla la descarga avisa y se puede reintentar", async () => {
    let falla = true;
    const { musica, fuentes } = armar(async () => { if (falla) throw new Error("sin red"); return new ArrayBuffer(8); });
    await expect(musica.sonar()).rejects.toThrow("sin red");
    falla = false;
    await musica.sonar();
    expect(fuentes).toHaveLength(1);
  });
});
