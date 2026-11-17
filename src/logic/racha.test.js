import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  toJsDate, addDaysToKey, computeDailyStreakData, computeStreakAnalytics, getWeeklyStreak,
} from "./racha";

// "Hoy" fijo para todos los tests: martes 17 de noviembre de 2026, mediodía
const HOY = "2026-11-17";
beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 10, 17, 12, 0, 0)); });
afterEach(() => { vi.useRealTimers(); });

const dia = (delta, extra = {}) => ({ date: addDaysToKey(HOY, delta), completed: true, type: "message", ...extra });

describe("addDaysToKey", () => {
  it("suma y resta días", () => {
    expect(addDaysToKey("2026-11-17", 1)).toBe("2026-11-18");
    expect(addDaysToKey("2026-11-17", -1)).toBe("2026-11-16");
  });
  it("cruza meses, años y febrero", () => {
    expect(addDaysToKey("2026-03-01", -1)).toBe("2026-02-28");
    expect(addDaysToKey("2028-03-01", -1)).toBe("2028-02-29"); // bisiesto
    expect(addDaysToKey("2026-12-31", 1)).toBe("2027-01-01");
  });
});

describe("computeDailyStreakData", () => {
  it("sin interacciones: racha en 0 y primera meta en 3", () => {
    const r = computeDailyStreakData([]);
    expect(r.currentStreak).toBe(0);
    expect(r.longestStreak).toBe(0);
    expect(r.todayDone).toBe(false);
    expect(r.nextMilestone).toBe(3);
    expect(r.progressPct).toBe(0);
  });

  it("acepta null o undefined sin romperse", () => {
    expect(computeDailyStreakData(null).currentStreak).toBe(0);
    expect(computeDailyStreakData(undefined).currentStreak).toBe(0);
  });

  it("cuenta días seguidos hasta hoy", () => {
    const r = computeDailyStreakData([dia(0), dia(-1), dia(-2)]);
    expect(r.currentStreak).toBe(3);
    expect(r.todayDone).toBe(true);
    expect(r.unlockedMilestones).toEqual([3]);
    expect(r.nextMilestone).toBe(7);
  });

  it("si hoy aún no hacen nada, la racha de ayer sigue viva", () => {
    const r = computeDailyStreakData([dia(-1), dia(-2)]);
    expect(r.currentStreak).toBe(2);
    expect(r.todayDone).toBe(false);
  });

  it("si faltaron ayer, la racha se rompe", () => {
    const r = computeDailyStreakData([dia(-2), dia(-3), dia(-4)]);
    expect(r.currentStreak).toBe(0);
    expect(r.longestStreak).toBe(3);
  });

  it("varias interacciones el mismo día cuentan como un solo día", () => {
    const r = computeDailyStreakData([dia(0), dia(0, { type: "gratitude" }), dia(-1)]);
    expect(r.currentStreak).toBe(2);
    expect(r.byDate[HOY]).toHaveLength(2);
  });

  it("ignora interacciones no completadas o sin fecha", () => {
    const r = computeDailyStreakData([dia(0, { completed: false }), { completed: true }, dia(-1)]);
    expect(r.todayDone).toBe(false);
    expect(r.currentStreak).toBe(1);
  });

  it("no importa el orden en que lleguen", () => {
    const r = computeDailyStreakData([dia(-2), dia(0), dia(-1)]);
    expect(r.currentStreak).toBe(3);
  });

  it("la mejor racha mira todo el historial", () => {
    const pasado = [-20, -19, -18, -17, -16].map(d => dia(d));
    const r = computeDailyStreakData([...pasado, dia(0)]);
    expect(r.currentStreak).toBe(1);
    expect(r.longestStreak).toBe(5);
  });

  it("respeta la mejor racha guardada antes", () => {
    expect(computeDailyStreakData([dia(0)], 40).longestStreak).toBe(40);
  });

  it("ignora lo de hace más de 180 días", () => {
    const r = computeDailyStreakData([dia(-200), dia(-199), dia(-198), dia(-197)]);
    expect(r.longestStreak).toBe(0);
  });

  it("progreso hacia la siguiente meta", () => {
    // 5 días: entre la meta 3 y la 7 → (5-3)/(7-3) = 50%
    const r = computeDailyStreakData([0, -1, -2, -3, -4].map(d => dia(d)));
    expect(r.currentStreak).toBe(5);
    expect(r.progressPct).toBe(50);
  });

  it("con 100 días o más, todas las metas desbloqueadas", () => {
    const r = computeDailyStreakData(Array.from({ length: 101 }, (_, i) => dia(-i)));
    expect(r.currentStreak).toBe(101);
    expect(r.nextMilestone).toBe(null);
    expect(r.progressPct).toBe(100);
    expect(r.unlockedMilestones).toEqual([3, 7, 14, 30, 60, 100]);
  });
});

describe("computeStreakAnalytics", () => {
  it("cuenta días activos de la semana y del mes", () => {
    const r = computeStreakAnalytics([dia(0), dia(-1), dia(-1), dia(-10), dia(-40)]);
    expect(r.active7).toBe(2);
    expect(r.active30).toBe(3);
    expect(r.retention7).toBe(29); // 2/7
    expect(r.retention30).toBe(10); // 3/30
  });

  it("compara con la semana anterior", () => {
    const r = computeStreakAnalytics([dia(0), dia(-1), dia(-8)]);
    expect(r.trendDeltaDays).toBe(1); // 2 esta semana vs 1 la anterior
  });

  it("devuelve los 7 días de la semana", () => {
    const r = computeStreakAnalytics([]);
    expect(r.weekdaySeries.map(w => w.name)).toEqual(["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"]);
    expect(r.weakestWeekday.value).toBe(0);
  });
});

describe("toJsDate", () => {
  it("entiende Date, número, texto y timestamps de Firestore", () => {
    const d = new Date(2026, 0, 1);
    expect(toJsDate(d)).toBe(d);
    expect(toJsDate(d.getTime()).getTime()).toBe(d.getTime());
    expect(toJsDate("2026-01-01T00:00:00Z").toISOString()).toBe("2026-01-01T00:00:00.000Z");
    expect(toJsDate({ toDate: () => d })).toBe(d);
    expect(toJsDate({ seconds: 1, nanoseconds: 500e6 }).getTime()).toBe(1500);
  });
  it("devuelve null con valores inválidos", () => {
    expect(toJsDate(null)).toBe(null);
    expect(toJsDate("no es fecha")).toBe(null);
    expect(toJsDate({})).toBe(null);
  });
});

describe("getWeeklyStreak", () => {
  it("cuenta semanas seguidas con actividad", () => {
    const hoy = new Date(2026, 10, 17, 12);
    const hace = (dias) => new Date(hoy.getTime() - dias * 86400000);
    expect(getWeeklyStreak([hoy, hace(7), hace(14)])).toBe(3);
    expect(getWeeklyStreak([hoy, hace(14)])).toBe(1);
    expect(getWeeklyStreak([])).toBe(0);
  });
});
