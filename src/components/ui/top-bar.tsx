import type { ReactNode } from 'react'

export function TopBar({ title = 'TRAINFLOW', left, right }: { title?: string; left?: ReactNode; right?: ReactNode }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="row">{left}<span className="brand">{title}</span></div>
        <div className="row">{right}</div>
      </div>
    </header>
  )
}
