import assert from 'node:assert/strict'
import test from 'node:test'
import { loadEvents, saveEvents } from '../src/utils/eventStorage.js'

const event = {
  id: 123,
  name: 'Birthday',
  date: '2030-09-07',
  time: '12:30',
  icon: '🎂',
  color: '#6366f1',
  createdAt: '2026-01-01T00:00:00.000Z',
}

function browserWith(saved) {
  const data = new Map([['countdownEvents', saved]])
  return {
    localStorage: {
      getItem: key => data.get(key),
      setItem: (key, value) => data.set(key, value),
    },
  }
}

test('loads existing events and saves changes using the original key and format', () => {
  const browser = browserWith(JSON.stringify([event]))
  assert.deepEqual(loadEvents(browser), [event])
  const updated = [{ ...event, time: '' }]
  saveEvents(updated, browser)
  assert.deepEqual(JSON.parse(browser.localStorage.getItem('countdownEvents')), updated)
  saveEvents([], browser)
  assert.deepEqual(loadEvents(browser), [])
})

test('missing, corrupt and non-array values are left untouched', () => {
  for (const saved of [null, '{', 'null', '{}', 'true', '"text"']) {
    const browser = browserWith(saved)
    assert.deepEqual(loadEvents(browser), [])
    assert.equal(browser.localStorage.getItem('countdownEvents'), saved)
  }
})

test('keeps valid entries and ignores malformed neighbors', () => {
  const legacy = { id: 'old', name: 'Trip', date: '2031-01-01' }
  const invalid = [
    null, 7, {},
    { ...event, id: {} },
    { ...event, name: {} },
    { ...event, date: 'bad' },
    { ...event, date: '2025-02-29' },
    { ...event, time: '25:15' },
    { ...event, icon: {} },
    { ...event, color: [] },
  ]
  const browser = browserWith(JSON.stringify([event, ...invalid, legacy]))
  assert.deepEqual(loadEvents(browser), [event, legacy])
})

test('storage access and quota errors do not escape', (t) => {
  t.mock.method(globalThis.console, 'warn', () => {})
  const blocked = { get localStorage() { throw new Error('Access denied') } }
  assert.deepEqual(loadEvents(blocked), [])
  assert.doesNotThrow(() => saveEvents([event], blocked))
  const full = browserWith(JSON.stringify([event]))
  full.localStorage.setItem = () => { throw new Error('Quota exceeded') }
  assert.doesNotThrow(() => saveEvents([], full))
  assert.deepEqual(loadEvents(full), [event])
})
