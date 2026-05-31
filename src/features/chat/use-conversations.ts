import { getConversations } from './api'

export function useConversations() {
  return getConversations()
}
