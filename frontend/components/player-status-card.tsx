'use client'

import { Crown, Heart, Zap } from 'lucide-react'

interface PlayerStatusCardProps {
  playerName: string
  level: number
  xp: number
  maxXp: number
  health: number
  maxHealth: number
  streak: number
}

export function PlayerStatusCard({
  playerName,
  level,
  xp,
  maxXp,
  health,
  maxHealth,
  streak,
}: PlayerStatusCardProps) {
  const xpPercent = (xp / maxXp) * 100

  return (
    <div className="relative rounded-xl border border-border bg-card/40 backdrop-blur-sm p-6 overflow-hidden group hover:border-accent/50 transition-all duration-300 card-hover-glow animate-fade-in-up">
      {/* Neon border glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <div className="relative z-10">
        {/* Header with name and level */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Crown className="w-5 h-5 text-accent" />
              {playerName}
            </h2>
            <p className="text-xs text-muted-foreground mt-1">LEVEL {level}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-accent">{level}</p>
            <p className="text-xs text-muted-foreground">LEVEL</p>
          </div>
        </div>

        {/* XP Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-foreground/70">EXPERIENCE</span>
            <span className="text-xs text-accent font-mono">{xp} / {maxXp}</span>
          </div>
          <div className="w-full bg-card border border-border rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent via-secondary to-accent rounded-full transition-all duration-300 animate-pulse-subtle"
              style={{
                width: `${xpPercent}%`,
                boxShadow: '0 0 12px rgba(34, 211, 238, 0.8), 0 0 24px rgba(34, 211, 238, 0.4)',
              }}
            />
          </div>
        </div>

        {/* Health Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-foreground/70 flex items-center gap-1">
              <Heart className="w-3 h-3" />
              HEALTH
            </span>
            <span className="text-xs text-destructive font-mono">{health} / {maxHealth}</span>
          </div>
          <div className="w-full bg-card border border-border rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-destructive rounded-full transition-all duration-300"
              style={{ width: `${(health / maxHealth) * 100}%` }}
            />
          </div>
        </div>

        {/* Streak */}
        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground/70 flex items-center gap-1">
              <Zap className="w-3 h-3 text-secondary" />
              STREAK
            </span>
            <span className="text-sm font-bold text-secondary">{streak} DAYS</span>
          </div>
        </div>
      </div>
    </div>
  )
}
