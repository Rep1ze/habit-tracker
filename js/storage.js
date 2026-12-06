const KEY = "habit-tracker:v1"

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { habits: [], theme: "light" }
    const state = JSON.parse(raw)
    return {
      habits: Array.isArray(state.habits) ? state.habits : [],
      theme: state.theme === "dark" ? "dark" : "light",
    }
  } catch {
    return { habits: [], theme: "light" }
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state))
}