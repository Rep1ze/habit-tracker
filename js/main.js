import { loadState, saveState } from "./storage.js"
import { createHabit, toggleToday } from "./habits.js"
import { renderList, renderCounter } from "./ui.js"
import { applyTheme } from "./theme.js"

const state = loadState()
let filter = "all"
let editingId = null

const form = document.querySelector("#habit-form")
const nameInput = document.querySelector("#habit-name")
const categorySelect = document.querySelector("#habit-category")
const goalInput = document.querySelector("#habit-goal")
const submitButton = document.querySelector("#submit-btn")
const cancelEditButton = document.querySelector("#cancel-edit")
const filtersNav = document.querySelector("#filters")
const list = document.querySelector("#habit-list")
const counter = document.querySelector("#today-counter")
const themeButton = document.querySelector("#theme-toggle")

function refresh() {
  saveState(state)
  renderList(list, state.habits, filter)
  renderCounter(counter, state.habits)
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim()
  const category = categorySelect.value
  const weeklyGoal = Number(goalInput.value)
  if (!name) return;

  if (editingId) {
    const habit = state.habits.find((h) => h.id === editingId)
    Object.assign(habit, { name, category, weeklyGoal })
    stopEditing()
  } else {
    state.habits.push(createHabit(name, category, weeklyGoal))
  }
  form.reset()
  refresh()
});

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]")
  if (!button) return
  const card = button.closest("[data-id]")
  const habit = state.habits.find((h) => h.id === card.dataset.id)

  if (button.dataset.action === "toggle") {
    toggleToday(habit)
  }
  if (button.dataset.action === "edit") {
    startEditing(habit)
  }
  if (button.dataset.action === "delete" && confirm(`Удалить привычку «${habit.name}»?`)) {
    state.habits = state.habits.filter((h) => h.id !== habit.id)
    if (editingId === habit.id) stopEditing()
  }
  refresh()
});

filtersNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]")
  if (!button) return
  filter = button.dataset.filter
  for (const btn of filtersNav.querySelectorAll("[data-filter]")) {
    btn.classList.toggle("is-active", btn === button)
  }
  renderList(list, state.habits, filter)
});

themeButton.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark"
  applyTheme(state.theme)
  saveState(state)
});

cancelEditButton.addEventListener("click", () => {
  stopEditing()
  form.reset()
});

function startEditing(habit) {
  editingId = habit.id
  nameInput.value = habit.name
  categorySelect.value = habit.category
  goalInput.value = habit.weeklyGoal
  submitButton.textContent = "💾 Сохранить"
  cancelEditButton.hidden = false
  nameInput.focus()
}

function stopEditing() {
  editingId = null
  submitButton.textContent = "➕ Добавить"
  cancelEditButton.hidden = true
}

applyTheme(state.theme)
renderList(list, state.habits, filter)
renderCounter(counter, state.habits)