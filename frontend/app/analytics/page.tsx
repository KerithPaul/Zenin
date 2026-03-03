'use client'

import { MainLayout } from '@/components/main-layout'
import { GlowingCard } from '@/components/glowing-card'
import { TrendingUp, Calendar, Users, Award } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const weeklyData = [
  { day: 'Mon', workouts: 2, calories: 550, xp: 180 },
  { day: 'Tue', workouts: 1, calories: 380, xp: 120 },
  { day: 'Wed', workouts: 3, calories: 920, xp: 310 },
  { day: 'Thu', workouts: 2, calories: 620, xp: 210 },
  { day: 'Fri', workouts: 2, calories: 580, xp: 195 },
  { day: 'Sat', workouts: 3, calories: 890, xp: 300 },
  { day: 'Sun', workouts: 1, calories: 410, xp: 140 },
]

const monthlyData = [
  { week: 'Week 1', level: 8, quests: 5, achievements: 2 },
  { week: 'Week 2', level: 9, quests: 7, achievements: 3 },
  { week: 'Week 3', level: 10, quests: 6, achievements: 2 },
  { week: 'Week 4', level: 12, quests: 8, achievements: 4 },
]

export default function AnalyticsPage() {
  return (
    <MainLayout>
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-accent" />
            Performance Analytics
          </h1>
          <p className="text-muted-foreground">Track your progress and celebrate your wins</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <GlowingCard variant="filled">
            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-2">THIS WEEK</p>
              <p className="text-3xl font-bold text-accent">14</p>
              <p className="text-xs text-muted-foreground mt-2">Workouts completed</p>
            </div>
          </GlowingCard>
          <GlowingCard variant="filled">
            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-2">CALORIES BURNED</p>
              <p className="text-3xl font-bold text-secondary">4,350</p>
              <p className="text-xs text-muted-foreground mt-2">This week</p>
            </div>
          </GlowingCard>
          <GlowingCard variant="filled">
            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-2">CURRENT STREAK</p>
              <p className="text-3xl font-bold text-orange-400">14</p>
              <p className="text-xs text-muted-foreground mt-2">Days</p>
            </div>
          </GlowingCard>
          <GlowingCard variant="filled">
            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-2">TOTAL LEVEL</p>
              <p className="text-3xl font-bold text-purple-400">12</p>
              <p className="text-xs text-muted-foreground mt-2">Current</p>
            </div>
          </GlowingCard>
        </div>

        {/* Weekly Activity */}
        <GlowingCard variant="filled" className="mb-8">
          <div className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" />
              Weekly Overview
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
                <XAxis dataKey="day" stroke="rgba(200,200,200,0.5)" />
                <YAxis stroke="rgba(200,200,200,0.5)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(15,20,25,0.9)',
                    border: '1px solid rgba(34,211,238,0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="workouts" fill="rgb(34, 211, 238)" name="Workouts" />
                <Bar dataKey="calories" fill="rgb(132, 204, 22)" name="Calories" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlowingCard>

        {/* XP Progress */}
        <GlowingCard variant="filled" className="mb-8">
          <div className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-secondary" />
              Experience Gain
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
                <XAxis dataKey="day" stroke="rgba(200,200,200,0.5)" />
                <YAxis stroke="rgba(200,200,200,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15,20,25,0.9)',
                    border: '1px solid rgba(132,204,22,0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="xp" 
                  stroke="rgb(132, 204, 22)" 
                  name="XP Earned"
                  strokeWidth={2}
                  dot={{ fill: 'rgb(132, 204, 22)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlowingCard>

        {/* Monthly Progress */}
        <GlowingCard variant="filled" className="mb-8">
          <div className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Monthly Progression</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
                <XAxis dataKey="week" stroke="rgba(200,200,200,0.5)" />
                <YAxis stroke="rgba(200,200,200,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15,20,25,0.9)',
                    border: '1px solid rgba(34,211,238,0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="level" 
                  stroke="rgb(34, 211, 238)" 
                  name="Level"
                  strokeWidth={2}
                  dot={{ fill: 'rgb(34, 211, 238)', r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="quests" 
                  stroke="rgb(132, 204, 22)" 
                  name="Quests"
                  strokeWidth={2}
                  dot={{ fill: 'rgb(132, 204, 22)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlowingCard>

        {/* Best Achievements This Month */}
        <div>
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" />
            Personal Records
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Longest Workout', value: '2h 14m', date: 'Feb 18' },
              { title: 'Most Calories (Single)', value: '1,240 kcal', date: 'Feb 20' },
              { title: 'XP in One Day', value: '1,850 XP', date: 'Feb 10' },
              { title: 'Fastest 5K', value: '22:34', date: 'Feb 15' },
            ].map((record, index) => (
              <GlowingCard key={index} variant="bordered">
                <div className="p-4">
                  <p className="text-sm text-muted-foreground mb-2">{record.title}</p>
                  <p className="text-2xl font-bold text-accent mb-2">{record.value}</p>
                  <p className="text-xs text-muted-foreground">{record.date}</p>
                </div>
              </GlowingCard>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
