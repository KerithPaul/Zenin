'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/main-layout'
import { PlayerStatusCard } from '@/components/player-status-card'
import { StatsPanel, StatItem } from '@/components/stats-panel'
import { QuestCard } from '@/components/quest-card'
import { DungeonCard } from '@/components/dungeon-card'
import { GlowingCard } from '@/components/glowing-card'
import { NotificationModal } from '@/components/notification-modal'
import { Flame, Target, Award, TrendingUp, Zap, Heart, Sword, Bell } from 'lucide-react'

const mockDungeons = [
  {
    name: 'Morning Cardio Clash',
    description: '30-minute intense cardio session',
    difficulty: 'intermediate' as const,
    duration: '30 min',
    reward: 250,
    participantCount: 1247,
  },
  {
    name: 'Strength Beast Mode',
    description: 'Full body weightlifting challenge',
    difficulty: 'advanced' as const,
    duration: '45 min',
    reward: 500,
    participantCount: 847,
  },
  {
    name: 'Yoga Sanctuary',
    description: 'Relaxing flexibility and balance',
    difficulty: 'beginner' as const,
    duration: '20 min',
    reward: 100,
    participantCount: 2134,
  },
]

const mockQuests = [
  {
    title: 'Daily Push-Up Challenge',
    description: 'Complete 50 push-ups today',
    difficulty: 'easy' as const,
    reward: 150,
    xpReward: 200,
    icon: <Zap className="w-5 h-5 text-secondary" />,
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
    icon: <Flame className="w-5 h-5 text-orange-400" />,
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
    icon: <Heart className="w-5 h-5 text-destructive" />,
    status: 'available' as const,
  },
]

export default function Dashboard() {
  const [notification, setNotification] = useState<{ title: string; message: string } | null>(null)
  const [stats, setStats] = useState({
    totalWorkouts: 45,
    caloriesBurned: 8450,
    personalRecords: 12,
    weeklyProgress: 87,
  })

  const handleQuestAccept = (questTitle: string) => {
    setNotification({
      title: 'QUEST ACCEPTED',
      message: `You have accepted the quest: ${questTitle}. Complete the objectives to earn rewards!`,
    })
    setStats(prev => ({ ...prev, totalWorkouts: prev.totalWorkouts + 1 }))
  }

  const handleQuestContinue = (questTitle: string) => {
    setNotification({
      title: 'QUEST CONTINUED',
      message: `Resumed your progress on ${questTitle}. Keep pushing!`,
    })
  }

  const handleDungeonEnter = (dungeonName: string) => {
    setNotification({
      title: 'ENTERING DUNGEON',
      message: `You are about to enter ${dungeonName}. Prepare yourself, adventurer!`,
    })
  }

  return (
    <MainLayout>
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            Welcome back, <span className="text-accent animate-bounce-subtle">Warrior</span>
          </h1>
          <p className="text-muted-foreground">Your fitness journey continues. Time to level up!</p>
        </div>

        {/* Player Status Section */}
        <div className="mb-12">
          <PlayerStatusCard
            playerName="Champion"
            level={12}
            xp={7650}
            maxXp={10000}
            health={85}
            maxHealth={100}
            streak={14}
          />
        </div>

        {/* Quick Stats Grid */}
        <div className="mb-12">
          <StatsPanel
            title="Your Stats"
            stats={[
              {
                label: 'Total Workouts',
                value: '127',
                color: 'cyan',
                icon: <Sword className="w-4 h-4" />,
              },
              {
                label: 'Calories Burned',
                value: '24.5K',
                color: 'lime',
                icon: <Flame className="w-4 h-4" />,
              },
              {
                label: 'Personal Records',
                value: '8',
                color: 'purple',
                icon: <Award className="w-4 h-4" />,
              },
              {
                label: 'This Week',
                value: '5.2K',
                color: 'orange',
                icon: <TrendingUp className="w-4 h-4" />,
              },
            ]}
          />
        </div>

        {/* Active Quests */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Target className="w-6 h-6 text-accent" />
              Active Quests
            </h2>
            <a href="/quests" className="text-accent hover:text-accent/80 text-sm font-semibold transition-colors">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockQuests.map((quest, index) => (
              <QuestCard 
                key={index} 
                {...quest}
                onAccept={() => handleQuestAccept(quest.title)}
                onContinue={() => handleQuestContinue(quest.title)}
              />
            ))}
          </div>
        </div>

        {/* Available Dungeons */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Sword className="w-6 h-6 text-secondary" />
              Battle Dungeons
            </h2>
            <a href="/dungeons" className="text-accent hover:text-accent/80 text-sm font-semibold transition-colors">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockDungeons.map((dungeon, index) => (
              <DungeonCard 
                key={index} 
                {...dungeon}
                onEnter={() => handleDungeonEnter(dungeon.name)}
              />
            ))}
          </div>
        </div>

        {/* Achievements Preview */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Award className="w-6 h-6 text-accent" />
              Recent Achievements
            </h2>
            <a href="/inventory" className="text-accent hover:text-accent/80 text-sm font-semibold transition-colors">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'First Blood', emoji: '⚡', earned: true },
              { name: 'Week Warrior', emoji: '🔥', earned: true },
              { name: 'Strength Champion', emoji: '💪', earned: false },
              { name: 'Endurance Master', emoji: '🏃', earned: false },
            ].map((achievement, index) => (
              <GlowingCard
                key={index}
                variant="bordered"
                glow={achievement.earned ? 'cyan' : 'purple'}
                className={achievement.earned ? '' : 'opacity-50'}
              >
                <div className="p-4 text-center">
                  <div className="text-3xl mb-2">{achievement.emoji}</div>
                  <p className="text-sm font-semibold text-foreground">{achievement.name}</p>
                  {!achievement.earned && (
                    <p className="text-xs text-muted-foreground mt-2">LOCKED</p>
                  )}
                </div>
              </GlowingCard>
            ))}
          </div>
        </div>

        {/* Notification Modal */}
        {notification && (
          <NotificationModal
            title={notification.title}
            message={notification.message}
            icon={<Bell className="w-5 h-5 text-cyan-400" />}
            onAccept={() => setNotification(null)}
            onDecline={() => setNotification(null)}
          />
        )}
      </div>
    </MainLayout>
  )
}
