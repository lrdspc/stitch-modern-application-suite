import { Link } from '@tanstack/react-router'
import { useAuthStore } from '@/lib/auth/use-auth'
import { clsx } from 'clsx'

interface TopBarProps {
  title?: string
  backButton?: boolean
  rightAction?: React.ReactNode
}

export function TopBar({ title, backButton, rightAction }: TopBarProps) {
  const { user } = useAuthStore()
  const displayTitle = title || (user?.name ? `Olá, ${user.name.split(' ')[0]}` : 'TRAINFLOW')

  return (
    <header className="topbar">
      <div className="topbar-inner">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          {backButton ? (
            <button 
              onClick={() => window.history.back()}
              className="icon-button -ml-2"
              aria-label="Voltar"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          ) : (
            <Link to="/home" className="brand">
              TRAINFLOW
            </Link>
          )}
          
          {title && (
            <h1 className="text-headline-md font-display text-lime hidden sm:block">
              {title}
            </h1>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {rightAction}
          
          {/* Notification Button */}
          <button 
            className="icon-button relative"
            aria-label="Notificações"
          >
            <span className="material-symbols-outlined">notifications</span>
            {/* Notification Badge */}
            <span className="absolute top-2 right-2 w-2 h-2 bg-lime rounded-full" />
          </button>

          {/* User Avatar */}
          <Link 
            to="/profile"
            className="ml-2"
          >
            <img
              src={user?.avatar || '/default-avatar.png'}
              alt={user?.name || 'Usuário'}
              className="avatar"
            />
          </Link>
        </div>
      </div>
    </header>
  )
}
