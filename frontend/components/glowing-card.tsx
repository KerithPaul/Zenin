import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlowingCardProps {
  children: ReactNode
  className?: string
  glow?: 'cyan' | 'lime' | 'purple' | 'red'
  interactive?: boolean
  variant?: 'default' | 'bordered' | 'filled'
}

const glowColors = {
  cyan: 'group-hover:shadow-[0_0_30px_rgba(34,211,238,0.8),0_0_60px_rgba(34,211,238,0.4)]',
  lime: 'group-hover:shadow-[0_0_30px_rgba(132,204,22,0.8),0_0_60px_rgba(132,204,22,0.4)]',
  purple: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.8),0_0_60px_rgba(168,85,247,0.4)]',
  red: 'group-hover:shadow-[0_0_30px_rgba(239,68,68,0.8),0_0_60px_rgba(239,68,68,0.4)]',
}

const borderColors = {
  cyan: 'border-cyan-400/40 group-hover:border-cyan-400/70',
  lime: 'border-lime-400/40 group-hover:border-lime-400/70',
  purple: 'border-purple-500/40 group-hover:border-purple-500/70',
  red: 'border-red-500/40 group-hover:border-red-500/70',
}

export function GlowingCard({
  children,
  className,
  glow = 'cyan',
  interactive = true,
  variant = 'default',
}: GlowingCardProps) {
  const variants = {
    default: `border ${borderColors[glow]} bg-card/40 backdrop-blur-sm`,
    bordered: `border-2 ${borderColors[glow]} bg-transparent backdrop-blur-sm`,
    filled: `border ${borderColors[glow]} bg-card/60 backdrop-blur-md`,
  }

  return (
    <div
      className={cn(
        'group rounded-xl transition-all duration-300',
        variants[variant],
        interactive && 'cursor-pointer',
        interactive && glowColors[glow],
        className
      )}
    >
      {children}
    </div>
  )
}
