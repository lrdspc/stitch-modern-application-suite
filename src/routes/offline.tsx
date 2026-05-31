import { AppShell } from '@/components/ui/app-shell'
import { EmptyState } from '@/components/ui/empty-state'

export function OfflineRoute() {
  return (
    <AppShell title="Offline">
      <EmptyState title="Sem conexao" description="Seus dados continuam salvos localmente. Assim que a rede voltar, o TrainFlow sincroniza tudo." />
    </AppShell>
  )
}
