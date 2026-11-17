// Racha de la pareja: cálculos puros (sin React ni Firebase) para poder probarlos.
import { getDateKeyLocal } from "../dailySeed";

export const toJsDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) return value;
  if (typeof value === "number") {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof value === "string") {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof value?.toDate === "function") {
    const d = value.toDate();
    return Number.isNaN(d?.getTime?.()) ? null : d;
  }
  if (typeof value?.seconds === "number") {
    const ms = value.seconds * 1000 + Math.floor((value.nanoseconds || 0) / 1e6);
    const d = new Date(ms);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  return null;
};

export const getWeekStartUtc = (date) => {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday as week start
  d.setUTCDate(d.getUTCDate() + diff);
  return d;
};

export const getWeeklyStreak = (dates) => {
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const activeWeekSet = new Set(
    dates
      .map(toJsDate)
      .filter(Boolean)
      .map(d => getWeekStartUtc(d).getTime())
  );
  if (!activeWeekSet.size) return 0;

  let streak = 0;
  let cursor = getWeekStartUtc(new Date()).getTime();

  if (!activeWeekSet.has(cursor)) {
    const sortedWeeks = [...activeWeekSet].sort((a, b) => b - a);
    cursor = sortedWeeks[0];
  }

  while (activeWeekSet.has(cursor)) {
    streak += 1;
    cursor -= weekMs;
  }

  return streak;
};

export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];

export const addDaysToKey = (key, delta) => {
  const [y, m, d] = String(key).split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + delta);
  return getDateKeyLocal(dt);
};

export const computeDailyStreakData = (interactions, prevLongest = 0) => {
  const cutoffKey = addDaysToKey(getDateKeyLocal(), -180);
  const sorted = (interactions || [])
    .filter(i => i?.completed && i?.date && String(i.date) >= cutoffKey)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));

  const byDate = {};
  sorted.forEach(i => {
    if (!byDate[i.date]) byDate[i.date] = [];
    byDate[i.date].push(i);
  });

  const dates = Object.keys(byDate).sort();
  const todayKey = getDateKeyLocal();
  const yesterdayKey = addDaysToKey(todayKey, -1);
  const anchor = byDate[todayKey] ? todayKey : (byDate[yesterdayKey] ? yesterdayKey : null);

  let currentStreak = 0;
  if (anchor) {
    let cursor = anchor;
    while (byDate[cursor]) {
      currentStreak += 1;
      cursor = addDaysToKey(cursor, -1);
    }
  }

  let longestStreak = Math.max(0, prevLongest);
  if (dates.length) {
    let run = 1;
    longestStreak = Math.max(longestStreak, 1);
    for (let i = 1; i < dates.length; i += 1) {
      run = dates[i] === addDaysToKey(dates[i - 1], 1) ? run + 1 : 1;
      if (run > longestStreak) longestStreak = run;
    }
  }

  const unlockedMilestones = STREAK_MILESTONES.filter(m => currentStreak >= m);
  const nextMilestone = STREAK_MILESTONES.find(m => m > currentStreak) || null;
  const previousMilestone = [...STREAK_MILESTONES].reverse().find(m => m <= currentStreak) || 0;
  const denom = nextMilestone ? Math.max(1, nextMilestone - previousMilestone) : 1;
  const numer = nextMilestone ? currentStreak - previousMilestone : 1;
  const progressPct = nextMilestone ? Math.max(0, Math.min(100, Math.round((numer / denom) * 100))) : 100;

  return {
    byDate,
    todayKey,
    todayDone: !!byDate[todayKey],
    currentStreak,
    longestStreak,
    unlockedMilestones,
    nextMilestone,
    progressPct,
  };
};

export const WEEKDAY_NAMES = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];

export const computeStreakAnalytics = (interactions) => {
  const byDate = {};
  (interactions || []).forEach(i => {
    if (!i?.completed || !i?.date) return;
    byDate[i.date] = (byDate[i.date] || 0) + 1;
  });

  const getWindowKeys = (days, offset = 0) => {
    const keys = [];
    for (let i = days - 1 + offset; i >= offset; i -= 1) {
      keys.push(addDaysToKey(getDateKeyLocal(), -i));
    }
    return keys;
  };

  const last7 = getWindowKeys(7, 0);
  const prev7 = getWindowKeys(7, 7);
  const last30 = getWindowKeys(30, 0);

  const active7 = last7.filter(k => !!byDate[k]).length;
  const activePrev7 = prev7.filter(k => !!byDate[k]).length;
  const active30 = last30.filter(k => !!byDate[k]).length;

  const retention7 = Math.round((active7 / 7) * 100);
  const retention30 = Math.round((active30 / 30) * 100);
  const trendDeltaDays = active7 - activePrev7;

  const weekdayCounts = Array(7).fill(0);
  last30.forEach(k => {
    if (!byDate[k]) return;
    const [y, m, d] = k.split("-").map(Number);
    const wd = new Date(y, m - 1, d).getDay();
    weekdayCounts[wd] += 1;
  });

  const weekdaySeries = WEEKDAY_NAMES.map((name, idx) => ({ name, value: weekdayCounts[idx] }));
  const minVal = Math.min(...weekdayCounts);
  const weakest = weekdaySeries.find(w => w.value === minVal) || { name: "-", value: 0 };

  return {
    retention7,
    retention30,
    trendDeltaDays,
    active7,
    active30,
    weekdaySeries,
    weakestWeekday: weakest,
  };
};
