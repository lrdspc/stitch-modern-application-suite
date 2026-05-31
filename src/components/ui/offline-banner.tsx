import { syncOutbox } from '@/lib/offline/sync'
import { useOfflineStatus } from '@/lib/offline/use-offline-status'

export function OfflineBanner() {
  const { isOnline, pendingCount } = useOfflineStatus()

  if (isOnline && pendingCount === 0) return null

  return (
    <div className="offline-banner">
      <div>
        <strong>{isOnline ? 'Sincronizacao pendente' : 'Offline'}</strong>
        <div>{pendingCount} item(ns) aguardando envio.</div>
      </div>
      <button className="button-secondary" onClick={() => void syncOutbox()} type="button">
        Sincronizar
      </button>
    </div>
  )
}
