import { todayISO, shiftDay, startOfWeekISO } from "./dates.js"

export const CATEGORIES = {
  health: { label: "Здоровье", emoji: "💪" },
  study: { label: "Учёба", emoji: "📚" },
  sport: { label: "Спорт", emoji: "🏃" },
  other: { label: "Другое", emoji: "✨" },
}

export function createHabit(name, category, weeklyGoal) {
  return {
    id: crypto.randomUUID(),
    name,
    category,
    weeklyGoal,
    createdAt: todayISO(),
    completions: [],
  };
}

export function isDoneToday(habit, today = todayISO()) {
  return habit.completions.includes(today);
}

export function toggleToday(habit, today = todayISO()) {
  habit.completions = isDoneToday(habit, today)
    ? habit.completions.filter((day) => day !== today)
    : [...habit.completions, today];
}

export function getStreak(habit, today = todayISO()) {
  const done = new Set(habit.completions)
  let day = done.has(today) ? today : shiftDay(today, -1)
  let streak = 0
  while (done.has(day)) {
    streak++;
    day = shiftDay(day, -1)
  }
  return streak
}

export function getWeekProgress(habit, today = todayISO()) {
  const monday = startOfWeekISO(today)
  const count = habit.completions.filter((day) => day >= monday && day <= today).length;
  return { count, goal: habit.weeklyGoal }
}