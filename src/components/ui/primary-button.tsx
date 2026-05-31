import type { ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

export function PrimaryButton({ children, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button className={clsx('button-primary', className)} {...props}>
      {children}
    </button>
  )
}

export function SecondaryButton({ children, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button className={clsx('button-secondary', className)} {...props}>
      {children}
    </button>
  )
}
