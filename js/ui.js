import { CATEGORIES, isDoneToday, getStreak, getWeekProgress } from "./habits.js";

const FILTERS = {
  all: () => true,
  done: (habit) => isDoneToday(habit),
  undone: (habit) => !isDoneToday(habit),
};

export function renderList(container, habits, filter) {
  container.replaceChildren();
  const visible = habits.filter(FILTERS[filter])

  if (visible.length === 0) {
    const empty = document.createElement("p")
    empty.className = "empty";
    empty.textContent = habits.length === 0
      ? "Пока нет привычек — добавь первую 👆"
      : "По этому фильтру ничего нет 🤷"
    container.append(empty)
    return
  }

  for (const habit of visible) {
    container.append(createCard(habit))
  }
}

export function renderCounter(element, habits) {
  const done = habits.filter((habit) => isDoneToday(habit)).length
  element.textContent = `Выполнено сегодня: ${done} из ${habits.length}`
}

function createCard(habit) {
  const card = document.createElement("article")
  card.className = "card"
  card.dataset.id = habit.id
  if (isDoneToday(habit)) card.classList.add("card--done")

  const title = document.createElement("h3")
  const category = CATEGORIES[habit.category] ?? CATEGORIES.other
  title.textContent = `${category.emoji} ${habit.name}`

  const meta = document.createElement("p")
  meta.className = "card__meta";
  meta.textContent = `${category.label} · 🔥 серия: ${getStreak(habit)} дн.`

  const week = document.createElement("div")
  week.className = "card__week"
  const { count, goal } = getWeekProgress(habit)
  const weekLabel = document.createElement("span")
  weekLabel.textContent = `📊 Неделя: ${count} из ${goal}`
  const bar = document.createElement("progress")
  bar.max = goal
  bar.value = count
  week.append(weekLabel, bar)

  const actions = document.createElement("div")
  actions.className = "card__actions"
  actions.append(
    createButton("toggle", "btn btn--toggle", isDoneToday(habit) ? "✅ Выполнено" : "⬜ Отметить"),
    createButton("edit", "btn", "✏️ Изменить"),
    createButton("delete", "btn", "🗑 Удалить"),
  );

  card.append(title, meta, week, actions)
  return card
}

function createButton(action, className, text) {
  const button = document.createElement("button")
  button.type = "button"
  button.className = className
  button.dataset.action = action
  button.textContent = text
  return button
}