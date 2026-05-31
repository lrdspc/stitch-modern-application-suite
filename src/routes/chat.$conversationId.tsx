import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { AppShell } from '@/components/ui/app-shell'
import { PrimaryButton } from '@/components/ui/primary-button'
import { RoleGuard } from '@/lib/auth/guards'
import { useChat } from '@/features/chat/use-chat'

export function StudentChatRoute() {
  const { messages, pending, sendMessage } = useChat()
  const [text, setText] = useState('Boa amplitude! Mantenha essa cadencia.')

  return (
    <RoleGuard role="student">
      <AppShell
        title="Coach Marcos"
        topLeft={<Link to="/home"><span className="material-symbols-outlined">arrow_back</span></Link>}
      >
        <section className="stack" style={{ gap: 16 }}>
          <div className="message-feed">
            {messages.map((message) => (
              <div key={message.id} className={message.side === 'out' ? 'message-row out' : 'message-row'}>
                <div className="message-bubble">
                  <div>{message.text}</div>
                  <div className="muted" style={{ marginTop: 8, fontSize: 12 }}>{message.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="glass-card" style={{ padding: 16 }}>
            <div className="row" style={{ alignItems: 'stretch' }}>
              <input className="input" onChange={(event) => setText(event.target.value)} value={text} />
              <PrimaryButton
                onClick={() => {
                  sendMessage(text)
                  setText('')
                }}
                type="button"
              >
                <span className="material-symbols-outlined">send</span>
              </PrimaryButton>
            </div>
            {pending ? <div className="muted" style={{ marginTop: 8 }}>Enviando...</div> : null}
          </div>
        </section>
      </AppShell>
    </RoleGuard>
  )
}
