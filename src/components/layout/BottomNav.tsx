import { Link, useLocation } from '@tanstack/react-router'
import { clsx } from 'clsx'

interface NavItem {
  to: string
  label: string
  icon: string
  activeIcon?: string
}

const studentNavItems: NavItem[] = [
  { 
    to: '/home', 
    label: 'Home', 
    icon: 'home',
    activeIcon: 'home'
  },
  { 
    to: '/workout/current', 
    label: 'Workout', 
    icon: 'fitness_center',
    activeIcon: 'fitness_center'
  },
  { 
    to: '/chat/coach', 
    label: 'Chat', 
    icon: 'chat_bubble',
    activeIcon: 'chat_bubble'
  },
  { 
    to: '/profile', 
    label: 'Profile', 
    icon: 'person',
    activeIcon: 'person'
  },
]

export function BottomNav() {
  const location = useLocation()
  const pathname = location.pathname

  const isActive = (path: string) => {
    if (path === '/home') {
      return pathname === '/home' || pathname === '/'
    }
    if (path === '/chat/coach') {
      return pathname.startsWith('/chat')
    }
    if (path === '/workout/current') {
      return pathname.startsWith('/workout')
    }
    return pathname === path || pathname.startsWith(path + '/')
  }

  return (
    <nav className="bottom-nav">
      <ul className="bottom-nav-list">
        {studentNavItems.map((item) => {
          const active = isActive(item.to)
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                className={clsx('nav-item', active && 'active')}
                aria-current={active ? 'page' : undefined}
              >
                <span 
                  className={clsx(
                    'material-symbols-outlined icon',
                    active && 'filled'
                  )}
                >
                  {active && item.activeIcon ? item.activeIcon : item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
