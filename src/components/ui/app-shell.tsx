import type { ReactNode } from 'react'
import { BottomNav, type NavItem } from './bottom-nav'
import { TopBar } from './top-bar'

export function AppShell({ title, children, navItems, topRight, topLeft, compact = false }: { title?: string; children: ReactNode; navItems?: NavItem[]; topRight?: ReactNode; topLeft?: ReactNode; compact?: boolean }) {
  return (
    <div className="page-wrap">
      <TopBar title={title} left={topLeft} right={topRight} />
      <main className={compact ? 'page-shell compact' : 'page-shell'}>{children}</main>
      {navItems ? <BottomNav items={navItems} /> : null}
    </div>
  )
}
