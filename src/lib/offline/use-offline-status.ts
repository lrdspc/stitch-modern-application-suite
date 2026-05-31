import { useOnlineStatus } from '@/hooks/use-online-status'
import { readOutbox } from './db'

export function useOfflineStatus() {
  const isOnline = useOnlineStatus()
  return {
    isOnline,
    pendingCount: readOutbox().length,
  }
}
