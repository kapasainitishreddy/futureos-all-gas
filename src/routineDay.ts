export type RoutineStats = { done?: number; partial?: number; skip?: number } | null | undefined;

/** The user's own calendar day. A UTC key files evening logs under the wrong date. */
export function localDayKey(date = new Date()) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Today's position in the routine. Logging today must not move "today" forward. */
export function currentDay(totalDays: number, stats: RoutineStats, todayLogged: boolean) {
  const logged = (stats?.done ?? 0) + (stats?.partial ?? 0) + (stats?.skip ?? 0);
  return Math.min(totalDays, Math.max(1, logged + (todayLogged ? 0 : 1)));
}

/** How far ahead the horizon can go without passing the end of the routine. */
export function maxHorizon(totalDays: number, day: number) {
  return Math.max(1, Math.min(75, totalDays - day));
}
