'use client'

import { MainLayout } from '@/components/main-layout'
import { GlowingCard } from '@/components/glowing-card'
import { Award, Trophy, Star } from 'lucide-react'
import { useState } from 'react'

const achievements = [
  { name: 'First Blood', emoji: '⚡', description: 'Complete your first workout', earned: true, earnedDate: 'Jan 15' },
  { name: 'Week Warrior', emoji: '🔥', description: '7-day workout streak', earned: true, earnedDate: 'Feb 1' },
  { name: 'Cardio Master', emoji: '🏃', description: 'Complete 25 cardio sessions', earned: true, earnedDate: 'Feb 10' },
  { name: 'Iron Grip', emoji: '💪', description: 'Deadlift your bodyweight', earned: true, earnedDate: 'Feb 18' },
  { name: 'Strength Champion', emoji: '🏆', description: 'Complete 50 strength workouts', earned: false, progress: 32 },
  { name: 'Endurance Master', emoji: '🐎', description: '30-day workout streak', earned: false, progress: 14 },
  { name: 'Flexibility Ninja', emoji: '🥋', description: 'Complete 20 yoga sessions', earned: false, progress: 8 },
  { name: 'Beast Mode', emoji: '👹', description: 'Complete 100 total workouts', earned: false, progress: 67 },
  { name: 'Nutrition Guardian', emoji: '🥗', description: 'Log food for 30 consecutive days', earned: false, progress: 12 },
  { name: 'Marathon Legend', emoji: '🏅', description: 'Complete 1000km of running', earned: false, progress: 284 },
  { name: 'Level 50', emoji: '👑', description: 'Reach level 50', earned: false, progress: 12 },
  { name: 'Unstoppable Force', emoji: '⚔️', description: '100-day workout streak', earned: false, progress: 14 },
]

export default function InventoryPage() {
  const [tab, setTab] = useState<'all' | 'earned' | 'locked'>('all')

  const filteredAchievements = 
    tab === 'earned' ? achievements.filter(a => a.earned) :
    tab === 'locked' ? achievements.filter(a => !a.earned) :
    achievements

  const earnedCount = achievements.filter(a => a.earned).length
  const totalCount = achievements.length

  return (
    <MainLayout>
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Trophy className="w-8 h-8 text-accent" />
            Achievements & Badges
          </h1>
          <p className="text-muted-foreground">Unlock badges by completing challenges</p>
        </div>

        {/* Progress Overview */}
        <GlowingCard variant="filled" className="mb-8 p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-muted-foreground mb-2">ACHIEVEMENTS EARNED</p>
              <p className="text-3xl font-bold text-accent">{earnedCount}</p>
              <p className="text-xs text-muted-foreground mt-1">of {totalCount}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">COMPLETION</p>
              <p className="text-3xl font-bold text-secondary">{Math.round((earnedCount / totalCount) * 100)}%</p>
              <p className="text-xs text-muted-foreground mt-1">Progress</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">BADGES</p>
              <p className="text-3xl font-bold text-orange-400">{earnedCount}</p>
              <p className="text-xs text-muted-foreground mt-1">Collected</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">LOCKED</p>
              <p className="text-3xl font-bold text-purple-400">{totalCount - earnedCount}</p>
              <p className="text-xs text-muted-foreground mt-1">Remaining</p>
            </div>
          </div>
        </GlowingCard>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-card border border-border rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-secondary rounded-full transition-all"
              style={{ width: `${(earnedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-2 border-b border-border">
          {(['all', 'earned', 'locked'] as const).map((tabName) => (
            <button
              key={tabName}
              onClick={() => setTab(tabName)}
              className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors ${
                tab === tabName
                  ? 'border-accent text-accent'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tabName.charAt(0).toUpperCase() + tabName.slice(1)}
            </button>
          ))}
        </div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAchievements.map((achievement, index) => (
            <GlowingCard
              key={index}
              variant="bordered"
              glow={achievement.earned ? 'cyan' : 'purple'}
              className={!achievement.earned ? 'opacity-70' : ''}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-4xl">{achievement.emoji}</div>
                  {achievement.earned && (
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  )}
                </div>
                <h3 className="font-bold text-foreground text-lg mb-1">{achievement.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{achievement.description}</p>

                {achievement.earned ? (
                  <div className="text-xs text-secondary font-semibold">
                    EARNED {achievement.earnedDate}
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-muted-foreground">PROGRESS</span>
                      <span className="text-xs font-mono text-accent">{achievement.progress}%</span>
                    </div>
                    <div className="w-full bg-card border border-border rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-secondary rounded-full transition-all"
                        style={{ width: `${achievement.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </GlowingCard>
          ))}
        </div>

        {filteredAchievements.length === 0 && (
          <div className="text-center py-12">
            <Award className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">No achievements to display</p>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
