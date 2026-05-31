import { BottomNav } from './BottomNav'
import { TopBar } from './TopBar'
import { OfflineBanner } from './OfflineBanner'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { useAuthStore } from '@/lib/auth/use-auth'
import { clsx } from 'clsx'

interface AppShellProps {
  children: React.ReactNode
  showTopBar?: boolean
  showBottomNav?: boolean
  title?: string
  backButton?: boolean
  rightAction?: React.ReactNode
  className?: string
  fullWidth?: boolean
}

export function AppShell({
  children,
  showTopBar = true,
  showBottomNav = true,
  title,
  backButton = false,
  rightAction,
  className,
  fullWidth = false,
}: AppShellProps) {
  const isOnline = useOnlineStatus()
  const { isAuthenticated } = useAuthStore()

  // Don't show navigation if not authenticated
  const shouldShowTopBar = showTopBar && isAuthenticated
  const shouldShowBottomNav = showBottomNav && isAuthenticated

  return (
    <div className={clsx('page-wrap', className)}>
      {/* Offline Banner */}
      {!isOnline && <OfflineBanner />}

      {/* Top Navigation */}
      {shouldShowTopBar && (
        <TopBar
          title={title}
          backButton={backButton}
          rightAction={rightAction}
        />
      )}

      {/* Main Content */}
      <main
        className={clsx(
          'page-content',
          shouldShowTopBar && 'pt-[68px]',
          shouldShowBottomNav && 'pb-[80px]'
        )}
      >
        {fullWidth ? (
          children
        ) : (
          <div className="page-shell">
            {children}
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      {shouldShowBottomNav && <BottomNav />}
    </div>
  )
}
