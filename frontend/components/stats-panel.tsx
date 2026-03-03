import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface StatItemProps {
  label: string
  value: string | number
  icon?: ReactNode
  color?: 'cyan' | 'lime' | 'purple' | 'orange'
}

const colorClasses = {
  cyan: 'text-accent',
  lime: 'text-secondary',
  purple: 'text-purple-400',
  orange: 'text-orange-400',
}

export function StatItem({ label, value, icon, color = 'cyan' }: StatItemProps) {
  return (
    <div className="flex flex-col items-start gap-2 p-3 rounded-lg bg-card/30 hover:bg-card/50 transition-all duration-200 cursor-default animate-fade-in-up">
      <div className="flex items-center gap-2">
        {icon && <div className={cn('w-4 h-4 animate-bounce-subtle', colorClasses[color])}>{icon}</div>}
        <span className="text-xs font-semibold text-muted-foreground uppercase">{label}</span>
      </div>
      <span className={cn('text-2xl font-bold font-mono', colorClasses[color])}>
        {value}
      </span>
    </div>
  )
}

interface StatsPanelProps {
  stats: StatItemProps[]
  title?: string
}

export function StatsPanel({ stats, title }: StatsPanelProps) {
  return (
    <div className="rounded-xl border border-border bg-card/40 backdrop-blur-sm p-6 card-hover animate-fade-in-up">
      {title && (
        <h3 className="text-lg font-bold text-foreground mb-6 uppercase tracking-wider text-accent">
          {title}
        </h3>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatItem key={index} {...stat} />
        ))}
      </div>
    </div>
  )
}
