'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = theme === 'dark'

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg bg-muted hover:bg-muted/80 text-muted-foreground hover:text-accent transition-all duration-300 group overflow-hidden"
      aria-label="Toggle theme"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/20 group-hover:to-accent/10 transition-all duration-300" />
      
      {/* Icon container */}
      <div className="relative flex items-center justify-center">
        {isDark ? (
          <Sun className="w-5 h-5 animate-spin-slow text-yellow-400" />
        ) : (
          <Moon className="w-5 h-5 animate-pulse-subtle text-blue-400" />
        )}
      </div>
    </button>
  )
}
