import { clsx } from 'clsx'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  variant?: 'default' | 'hero' | 'metric'
  glow?: boolean
}

export function GlassCard({
  children,
  className,
  padding = 'md',
  variant = 'default',
  glow = false,
}: GlassCardProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  const variantClasses = {
    default: 'bg-[#131313]/80 border-white/10',
    hero: 'bg-gradient-to-br from-[#1a1a1a] to-[#131313] border-white/10',
    metric: 'bg-[#1a1a1a]/60 border-white/5',
  }

  return (
    <div
      className={clsx(
        'relative rounded-2xl border backdrop-blur-xl overflow-hidden',
        variantClasses[variant],
        paddingClasses[padding],
        glow && 'after:absolute after:inset-0 after:bg-gradient-to-r after:from-[#c8f135]/5 after:to-transparent after:pointer-events-none',
        className
      )}
    >
      {children}
    </div>
  )
}
