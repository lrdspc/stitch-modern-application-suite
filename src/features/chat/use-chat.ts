import { useMemo, useState } from 'react'
import { getChatMessages } from './api'

export function useChat() {
  const [messages, setMessages] = useState(getChatMessages())
  const [pending, setPending] = useState(false)

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    setPending(true)
    const next = {
      id: crypto.randomUUID(),
      side: 'out' as const,
      text,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, next])
    setTimeout(() => setPending(false), 500)
  }

  return useMemo(() => ({ messages, pending, sendMessage }), [messages, pending])
}
