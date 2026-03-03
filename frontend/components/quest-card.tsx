'use client'

import { ReactNode } from 'react'
import { GlowingCard } from './glowing-card'
import { Zap, CheckCircle2, Clock, Award } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuestCardProps {
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard' | 'legendary'
  reward: number
  xpReward: number
  icon: ReactNode
  progress?: number
  maxProgress?: number
  status?: 'available' | 'in-progress' | 'completed'
  timeRemaining?: string
  onAccept?: () => void
  onContinue?: () => void
}

const difficultyClasses = {
  easy: 'bg-secondary/20 text-secondary border-secondary/30',
  medium: 'bg-accent/20 text-accent border-accent/30',
  hard: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  legendary: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
}

const difficultyGlow = {
  easy: 'lime' as const,
  medium: 'cyan' as const,
  hard: 'red' as const,
  legendary: 'purple' as const,
}

export function QuestCard({
  title,
  description,
  difficulty,
  reward,
  xpReward,
  icon,
  progress = 0,
  maxProgress = 100,
  status = 'available',
  timeRemaining,
  onAccept,
  onContinue,
}: QuestCardProps) {
  const progressPercent = maxProgress > 0 ? (progress / maxProgress) * 100 : 0
  const isCompleted = status === 'completed'

  return (
    <GlowingCard glow={difficultyGlow[difficulty]} variant="bordered">
      <div className="p-6 card-hover-glow animate-fade-in-up">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                {icon}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground text-lg">{title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            </div>
          </div>
          <div
            className={cn(
              'px-3 py-1 rounded-full text-xs font-semibold border',
              difficultyClasses[difficulty]
            )}
          >
            {difficulty.toUpperCase()}
          </div>
        </div>

        {/* Progress bar if in progress */}
        {status === 'in-progress' && maxProgress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-muted-foreground">PROGRESS</span>
              <span className="text-xs font-mono text-accent">{progress} / {maxProgress}</span>
            </div>
            <div className="w-full bg-card border border-border rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent to-secondary rounded-full transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Rewards and meta info */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-secondary" />
            <div>
              <p className="text-xs text-muted-foreground">XP</p>
              <p className="font-bold text-secondary">{xpReward}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">GOLD</p>
              <p className="font-bold text-accent">{reward}</p>
            </div>
          </div>
          {timeRemaining && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-400" />
              <div>
                <p className="text-xs text-muted-foreground">TIME</p>
                <p className="font-bold text-orange-400">{timeRemaining}</p>
              </div>
            </div>
          )}
        </div>

        {/* Action button */}
        <button
          onClick={() => {
            if (status === 'in-progress' && onContinue) {
              onContinue()
            } else if (status === 'available' && onAccept) {
              onAccept()
            }
          }}
          disabled={isCompleted}
          className={cn(
            'w-full mt-4 py-3 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 uppercase',
            isCompleted
              ? 'bg-secondary/20 text-secondary border border-secondary/30 cursor-default opacity-70'
              : 'bg-gradient-to-r from-cyan-500/30 to-blue-500/30 hover:from-cyan-500/50 hover:to-blue-500/50 text-cyan-300 border border-cyan-400/50 hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.5),0_0_40px_rgba(34,211,238,0.2)]'
          )}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              COMPLETED
            </>
          ) : status === 'in-progress' ? (
            <>
              <Zap className="w-4 h-4" />
              CONTINUE QUEST
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              ACCEPT QUEST
            </>
          )}
        </button>
      </div>
    </GlowingCard>
  )
}
