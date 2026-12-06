export function toISO(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

export function todayISO() {
  return toISO(new Date())
}

export function shiftDay(iso, days) {
  const date = new Date(iso + "T00:00:00")
  date.setDate(date.getDate() + days)
  return toISO(date)
}

export function startOfWeekISO(iso) {
  const date = new Date(iso + "T00:00:00")
  const day = date.getDay()
  const diff = day === 0 ? 6 : day - 1
  return shiftDay(iso, -diff)
}