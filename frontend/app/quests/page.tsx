'use client'

import { MainLayout } from '@/components/main-layout'
import { QuestCard } from '@/components/quest-card'
import { Target } from 'lucide-react'
import { useState } from 'react'

const allQuests = [
  {
    title: 'Daily Push-Up Challenge',
    description: 'Complete 50 push-ups today',
    difficulty: 'easy' as const,
    reward: 150,
    xpReward: 200,
    icon: <span className="text-lg">⚡</span>,
    progress: 35,
    maxProgress: 50,
    status: 'in-progress' as const,
  },
  {
    title: 'Weekly Running Goal',
    description: 'Run 25km this week',
    difficulty: 'hard' as const,
    reward: 500,
    xpReward: 750,
    icon: <span className="text-lg">🔥</span>,
    progress: 18,
    maxProgress: 25,
    status: 'in-progress' as const,
  },
  {
    title: 'Protein King',
    description: 'Consume 100g protein daily for 7 days',
    difficulty: 'medium' as const,
    reward: 300,
    xpReward: 400,
    icon: <span className="text-lg">💪</span>,
    status: 'available' as const,
  },
  {
    title: 'Meditation Master',
    description: 'Complete 10 meditation sessions',
    difficulty: 'easy' as const,
    reward: 200,
    xpReward: 300,
    icon: <span className="text-lg">🧘</span>,
    status: 'available' as const,
  },
  {
    title: 'Iron Grip',
    description: 'Deadlift your bodyweight 10 times',
    difficulty: 'legendary' as const,
    reward: 1000,
    xpReward: 1500,
    icon: <span className="text-lg">💎</span>,
    status: 'available' as const,
  },
  {
    title: 'Cardio Veteran',
    description: 'Complete 50 cardio sessions total',
    difficulty: 'medium' as const,
    reward: 400,
    xpReward: 600,
    icon: <span className="text-lg">❤️</span>,
    status: 'available' as const,
  },
  {
    title: 'Flexibility Ninja',
    description: 'Complete 20 yoga sessions',
    difficulty: 'easy' as const,
    reward: 250,
    xpReward: 350,
    icon: <span className="text-lg">🥋</span>,
    status: 'available' as const,
  },
  {
    title: 'Beast Mode Unlocked',
    description: 'Complete 100 total workouts',
    difficulty: 'legendary' as const,
    reward: 2000,
    xpReward: 3000,
    icon: <span className="text-lg">👹</span>,
    status: 'available' as const,
  },
]

export default function QuestsPage() {
  const [filter, setFilter] = useState<'all' | 'easy' | 'medium' | 'hard' | 'legendary'>('all')

  const filteredQuests = filter === 'all' 
    ? allQuests 
    : allQuests.filter(q => q.difficulty === filter)

  return (
    <MainLayout>
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Target className="w-8 h-8 text-accent" />
            Quest Board
          </h1>
          <p className="text-muted-foreground">Choose your challenges and earn rewards</p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {(['all', 'easy', 'medium', 'hard', 'legendary'] as const).map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => setFilter(difficulty)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                filter === difficulty
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card border border-border text-foreground hover:border-accent/50'
              }`}
            >
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </button>
          ))}
        </div>

        {/* Quest Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuests.map((quest, index) => (
            <QuestCard key={index} {...quest} />
          ))}
        </div>

        {filteredQuests.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No quests found for this difficulty level</p>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
