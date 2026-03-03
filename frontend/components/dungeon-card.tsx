'use client'

import { GlowingCard } from './glowing-card'
import { Skull, Users, Clock, Award } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DungeonCardProps {
  name: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'epic'
  duration: string
  reward: number
  participantCount: number
  imageUrl?: string
  onEnter?: () => void
}

const difficultyConfig = {
  beginner: {
    color: 'bg-secondary/20 text-secondary border-secondary/30',
    label: 'BEGINNER',
    icon: '🟢',
  },
  intermediate: {
    color: 'bg-accent/20 text-accent border-accent/30',
    label: 'INTERMEDIATE',
    icon: '🔵',
  },
  advanced: {
    color: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    label: 'ADVANCED',
    icon: '🟠',
  },
  epic: {
    color: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    label: 'EPIC',
    icon: '🔴',
  },
}

export function DungeonCard({
  name,
  description,
  difficulty,
  duration,
  reward,
  participantCount,
  imageUrl,
  onEnter,
}: DungeonCardProps) {
  const config = difficultyConfig[difficulty]

  return (
    <GlowingCard variant="filled" glow="cyan" interactive>
      <div className="overflow-hidden card-hover animate-fade-in-up">
        {/* Image placeholder */}
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-40 object-cover"
          />
        ) : (
          <div className="w-full h-40 bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center">
            <Skull className="w-12 h-12 text-accent/40" />
          </div>
        )}

        <div className="p-4">
          {/* Difficulty badge */}
          <div className={cn('w-fit px-3 py-1 rounded-full text-xs font-bold mb-3 border', config.color)}>
            {config.label}
          </div>

          {/* Title and description */}
          <h3 className="font-bold text-lg text-foreground mb-2">{name}</h3>
          <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{description}</p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-t border-border pt-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-400" />
              <div>
                <p className="text-xs text-muted-foreground">TIME</p>
                <p className="text-sm font-bold text-foreground">{duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">REWARD</p>
                <p className="text-sm font-bold text-accent">{reward}</p>
              </div>
            </div>
          </div>

          {/* Participant count */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
            <Users className="w-3 h-3" />
            <span>{participantCount} adventurers</span>
          </div>

          {/* Action button */}
          <button 
            onClick={onEnter}
            className="w-full py-3 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 hover:from-cyan-500/50 hover:to-blue-500/50 text-cyan-300 border border-cyan-400/50 hover:border-cyan-300 rounded-lg font-bold text-sm transition-all uppercase hover:shadow-[0_0_20px_rgba(34,211,238,0.5),0_0_40px_rgba(34,211,238,0.2)] active:scale-95"
          >
            ENTER DUNGEON
          </button>
        </div>
      </div>
    </GlowingCard>
  )
}
