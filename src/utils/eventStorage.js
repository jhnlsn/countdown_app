const STORAGE_KEY = 'countdownEvents'

function isEventDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const parsed = new Date(date)
  // Reject dates that JavaScript rolls into the next month.
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().startsWith(date)
}

function isEvent(event) {
  if (!event || typeof event !== 'object') return false

  const { id, name, date, time, icon, color } = event
  return (Number.isFinite(id) || (typeof id === 'string' && id.length > 0)) &&
    typeof name === 'string' && name.length > 0 &&
    isEventDate(date) &&
    (time == null || time === '' || (typeof time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time))) &&
    (icon == null || typeof icon === 'string') &&
    (color == null || typeof color === 'string')
}

export function loadEvents(browser = globalThis) {
  try {
    const saved = browser.localStorage.getItem(STORAGE_KEY)
    const events = saved ? JSON.parse(saved) : []
    return Array.isArray(events) ? events.filter(isEvent) : []
  } catch {
    // Both accessing storage and parsing its contents can fail.
    return []
  }
}

export function saveEvents(events, browser = globalThis) {
  try {
    browser.localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
  } catch {
    // Keep changes in memory when storage is blocked or full.
    console.warn('Unable to save countdowns in this browser.')
  }
}
