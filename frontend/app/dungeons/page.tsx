'use client'

import { MainLayout } from '@/components/main-layout'
import { DungeonCard } from '@/components/dungeon-card'
import { Sword, Users } from 'lucide-react'
import { useState } from 'react'

const allDungeons = [
  {
    name: 'Morning Cardio Clash',
    description: '30-minute intense cardio session with interval training',
    difficulty: 'intermediate' as const,
    duration: '30 min',
    reward: 250,
    participantCount: 1247,
  },
  {
    name: 'Strength Beast Mode',
    description: 'Full body weightlifting challenge - squats, bench, deadlifts',
    difficulty: 'advanced' as const,
    duration: '45 min',
    reward: 500,
    participantCount: 847,
  },
  {
    name: 'Yoga Sanctuary',
    description: 'Relaxing flexibility and balance workout for all levels',
    difficulty: 'beginner' as const,
    duration: '20 min',
    reward: 100,
    participantCount: 2134,
  },
  {
    name: 'HIIT Inferno',
    description: 'High intensity interval training - push your limits',
    difficulty: 'advanced' as const,
    duration: '25 min',
    reward: 400,
    participantCount: 956,
  },
  {
    name: 'Core Crusher',
    description: 'Intense core and ab workout for maximum gains',
    difficulty: 'intermediate' as const,
    duration: '35 min',
    reward: 300,
    participantCount: 1523,
  },
  {
    name: 'Beginner Bootcamp',
    description: 'Perfect starting point for your fitness journey',
    difficulty: 'beginner' as const,
    duration: '15 min',
    reward: 75,
    participantCount: 3421,
  },
  {
    name: 'Endurance Gauntlet',
    description: 'Long-distance running challenge for ultra-marathoners',
    difficulty: 'epic' as const,
    duration: '90 min',
    reward: 1500,
    participantCount: 234,
  },
  {
    name: 'Mixed Martial Arts',
    description: 'Combat conditioning - boxing, wrestling, and grappling',
    difficulty: 'advanced' as const,
    duration: '50 min',
    reward: 600,
    participantCount: 687,
  },
  {
    name: 'CrossFit Challenge',
    description: 'Functional fitness workout combining strength and cardio',
    difficulty: 'intermediate' as const,
    duration: '40 min',
    reward: 350,
    participantCount: 1089,
  },
]

export default function DungeonsPage() {
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced' | 'epic'>('all')

  const filteredDungeons = filter === 'all' 
    ? allDungeons 
    : allDungeons.filter(d => d.difficulty === filter)

  return (
    <MainLayout>
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Sword className="w-8 h-8 text-secondary" />
            Battle Dungeons
          </h1>
          <p className="text-muted-foreground">Enter the arena and conquer epic workout challenges</p>
        </div>

        {/* Stats */}
        <div className="mb-8 p-4 bg-card/40 border border-border rounded-lg flex items-center gap-4">
          <Users className="w-5 h-5 text-accent" />
          <div>
            <p className="text-sm text-muted-foreground">Total Adventurers Online</p>
            <p className="text-xl font-bold text-foreground">{allDungeons.reduce((sum, d) => sum + d.participantCount, 0).toLocaleString()}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {(['all', 'beginner', 'intermediate', 'advanced', 'epic'] as const).map((difficulty) => (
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

        {/* Dungeon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDungeons.map((dungeon, index) => (
            <DungeonCard key={index} {...dungeon} />
          ))}
        </div>

        {filteredDungeons.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No dungeons found for this difficulty level</p>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
