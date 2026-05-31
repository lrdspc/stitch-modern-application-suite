import { clearOutbox, readOutbox } from './db'

export async function syncOutbox() {
  const events = readOutbox()
  await new Promise((resolve) => setTimeout(resolve, 300))
  clearOutbox()
  return events.length
}
