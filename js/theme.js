export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  const button = document.querySelector("#theme-toggle")
  button.textContent = theme === "dark" ? "☀️ Светлая" : "🌙 Тёмная"
}