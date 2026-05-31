import type { OutboxEvent } from './types'

const OUTBOX_KEY = 'trainflow-outbox'

export function readOutbox(): OutboxEvent[] {
  try {
    return JSON.parse(localStorage.getItem(OUTBOX_KEY) ?? '[]') as OutboxEvent[]
  } catch {
    return []
  }
}

export function pushOutbox(event: OutboxEvent) {
  const next = [...readOutbox(), event]
  localStorage.setItem(OUTBOX_KEY, JSON.stringify(next))
}

export function clearOutbox() {
  localStorage.setItem(OUTBOX_KEY, '[]')
}
