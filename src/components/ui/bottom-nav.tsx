import { Link, useRouterState } from '@tanstack/react-router'

export type NavItem = {
  to: string
  label: string
  icon: string
  params?: Record<string, string>
}

export function BottomNav({ items }: { items: NavItem[] }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-list">
        {items.map((item) => {
          const targetPath = item.params
            ? Object.entries(item.params).reduce((path, [key, value]) => path.replace(`$${key}`, value), item.to)
            : item.to
          const active = pathname === targetPath || pathname.startsWith(targetPath + '/')
          return (
            <Link key={item.to + targetPath} params={item.params as never} to={item.to as never} className={active ? 'nav-item active' : 'nav-item'}>
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
