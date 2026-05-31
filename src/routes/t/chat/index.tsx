import { Link } from '@tanstack/react-router'
import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { RoleGuard } from '@/lib/auth/guards'
import { useConversations } from '@/features/chat/use-conversations'

const nav = [
  { to: '/t/dashboard', label: 'Home', icon: 'home' },
  { to: '/t/students', label: 'Alunos', icon: 'group' },
  { to: '/t/chat', label: 'Chat', icon: 'chat_bubble' },
  { to: '/t/plans/plan-a', label: 'Treinos', icon: 'fitness_center' },
]

export function TrainerChatIndexRoute() {
  const conversations = useConversations()

  return (
    <RoleGuard role="trainer">
      <AppShell title="TRAINFLOW" navItems={nav} compact>
        <section className="stack">
          <div className="section-title">Conversas</div>
          {conversations.map((conversation) => (
            <Link key={conversation.id} params={{ conversationId: conversation.id }} to="/t/chat/$conversationId">
              <GlassCard className="list-card">
                <div className="space-between"><strong>{conversation.title}</strong><span className="chip lime">{conversation.unread} novas</span></div>
                <div className="muted">{conversation.preview}</div>
              </GlassCard>
            </Link>
          ))}
        </section>
      </AppShell>
    </RoleGuard>
  )
}
