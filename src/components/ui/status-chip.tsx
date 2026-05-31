import clsx from 'clsx'
import type { ReactNode } from 'react'

export function StatusChip({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'lime' | 'amber' }) {
  return <span className={clsx('chip', tone !== 'default' && tone)}>{children}</span>
}
