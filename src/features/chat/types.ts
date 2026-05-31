export interface ChatMessage {
  id: string
  side: 'in' | 'out'
  text: string
  time: string
}
