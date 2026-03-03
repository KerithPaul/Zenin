'use client'

import { MainLayout } from '@/components/main-layout'
import { GlowingCard } from '@/components/glowing-card'
import { Apple, Droplet, Flame, Target } from 'lucide-react'

const macros = [
  { name: 'Protein', current: 85, target: 150, unit: 'g', color: 'cyan', icon: '🍗' },
  { name: 'Carbs', current: 220, target: 300, unit: 'g', color: 'lime', icon: '🍞' },
  { name: 'Fat', current: 65, target: 80, unit: 'g', color: 'orange', icon: '🥑' },
  { name: 'Calories', current: 1850, target: 2200, unit: 'kcal', color: 'purple', icon: '🔥' },
]

const foodLog = [
  { time: '8:00 AM', meal: 'Oatmeal with Berries', calories: 320, protein: 8 },
  { time: '10:30 AM', meal: 'Protein Shake', calories: 250, protein: 25 },
  { time: '1:00 PM', meal: 'Grilled Chicken & Rice', calories: 650, protein: 45 },
  { time: '4:00 PM', meal: 'Greek Yogurt', calories: 180, protein: 12 },
  { time: '7:30 PM', meal: 'Salmon with Broccoli', calories: 450, protein: 35 },
]

export default function DietPage() {
  return (
    <MainLayout>
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Apple className="w-8 h-8 text-accent" />
            Nutrition Tracker
          </h1>
          <p className="text-muted-foreground">Fuel your body for performance</p>
        </div>

        {/* Daily Summary */}
        <GlowingCard variant="filled" className="mb-8 p-6">
          <div className="mb-6">
            <p className="text-sm text-muted-foreground mb-2">TODAY'S INTAKE</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-accent">1,850</span>
              <span className="text-muted-foreground">/ 2,200 kcal</span>
            </div>
          </div>
          <div className="w-full bg-card border border-border rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-secondary rounded-full transition-all"
              style={{ width: `${(1850 / 2200) * 100}%` }}
            />
          </div>
        </GlowingCard>

        {/* Macros Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">Macronutrients</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {macros.map((macro, index) => {
              const percent = (macro.current / macro.target) * 100
              return (
                <GlowingCard key={index} variant="bordered">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-semibold text-muted-foreground uppercase">{macro.name}</p>
                      <span className="text-xl">{macro.icon}</span>
                    </div>
                    <div className="mb-3">
                      <p className="text-2xl font-bold text-accent">{macro.current}</p>
                      <p className="text-xs text-muted-foreground">{macro.unit} / {macro.target}</p>
                    </div>
                    <div className="w-full bg-card border border-border rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                        style={{ width: `${Math.min(percent, 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{percent.toFixed(0)}% of target</p>
                  </div>
                </GlowingCard>
              )
            })}
          </div>
        </div>

        {/* Food Log */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">Today's Food Log</h2>
          <GlowingCard variant="bordered">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">TIME</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">MEAL</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground">CALORIES</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground">PROTEIN</th>
                  </tr>
                </thead>
                <tbody>
                  {foodLog.map((log, index) => (
                    <tr key={index} className="border-b border-border last:border-0 hover:bg-card/50 transition-colors">
                      <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{log.time}</td>
                      <td className="px-4 py-3 text-sm text-foreground">{log.meal}</td>
                      <td className="px-4 py-3 text-sm text-right font-mono">
                        <span className="text-accent">{log.calories}</span>
                        <span className="text-muted-foreground ml-1">kcal</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-right font-mono">
                        <span className="text-secondary">{log.protein}</span>
                        <span className="text-muted-foreground ml-1">g</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlowingCard>
        </div>

        {/* Recommendations */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">Nutrition Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlowingCard variant="filled">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-5 h-5 text-accent" />
                  <p className="font-semibold text-foreground">Daily Calorie Target</p>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Based on your activity level and goals</p>
                <p className="text-2xl font-bold text-accent">2,200 kcal</p>
              </div>
            </GlowingCard>
            <GlowingCard variant="filled">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Droplet className="w-5 h-5 text-accent" />
                  <p className="font-semibold text-foreground">Water Intake</p>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Stay hydrated for optimal performance</p>
                <p className="text-2xl font-bold text-secondary">3.7L / Day</p>
              </div>
            </GlowingCard>
          </div>
        </div>

        {/* Add Food Button */}
        <div className="flex gap-4 justify-center">
          <button className="px-6 py-3 bg-accent/20 hover:bg-accent/30 text-accent border border-accent/30 hover:border-accent/50 rounded-lg font-semibold transition-all hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]">
            + Add Food
          </button>
          <button className="px-6 py-3 bg-secondary/20 hover:bg-secondary/30 text-secondary border border-secondary/30 hover:border-secondary/50 rounded-lg font-semibold transition-all">
            View Recipes
          </button>
        </div>
      </div>
    </MainLayout>
  )
}
