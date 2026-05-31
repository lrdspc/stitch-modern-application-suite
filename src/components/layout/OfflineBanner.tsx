import { useOnlineStatus } from '@/hooks/useOnlineStatus'

export function OfflineBanner() {
  const isOnline = useOnlineStatus()

  if (isOnline) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-amber-500/10 border-b border-amber-500/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2 text-amber-400 text-sm">
        <span className="material-symbols-outlined text-base">wifi_off</span>
        <span>Você está offline. Algumas funcionalidades podem estar indisponíveis.</span>
      </div>
    </div>
  )
}
