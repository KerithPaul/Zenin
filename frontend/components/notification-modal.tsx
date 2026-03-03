'use client'

import { useState } from 'react'
import { Bell, X } from 'lucide-react'

interface NotificationModalProps {
  title: string
  message: string
  onAccept?: () => void
  onDecline?: () => void
  icon?: React.ReactNode
}

export function NotificationModal({
  title,
  message,
  onAccept,
  onDecline,
  icon,
}: NotificationModalProps) {
  const [isOpen, setIsOpen] = useState(true)

  if (!isOpen) return null

  const handleAccept = () => {
    onAccept?.()
    setIsOpen(false)
  }

  const handleDecline = () => {
    onDecline?.()
    setIsOpen(false)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg mx-4 animate-fade-in-up">
        {/* Neon glow container */}
        <div className="relative rounded-xl overflow-hidden">
          {/* Outer neon glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 rounded-xl blur-lg opacity-75 animate-pulse-subtle" />
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-xl opacity-50" />

          {/* Inner content */}
          <div className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 rounded-xl border border-cyan-400/30 p-8 backdrop-blur-xl">
            {/* Circuit pattern background */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
            </div>

            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-cyan-300 hover:text-cyan-100 transition-colors duration-200 hover:bg-cyan-500/10 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="relative z-10 text-center space-y-6">
              {/* Header with icon */}
              <div className="flex items-center justify-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/20 border border-cyan-400/50">
                  {icon ? icon : <Bell className="w-5 h-5 text-cyan-400" />}
                </div>
                <h2 className="text-lg font-bold uppercase tracking-widest text-cyan-300">
                  {title}
                </h2>
              </div>

              {/* Message */}
              <p className="text-cyan-100/90 font-light leading-relaxed text-base">
                {message}
              </p>

              {/* Action buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleDecline}
                  className="flex-1 px-6 py-3 rounded-lg border-2 border-cyan-400/50 text-cyan-300 font-semibold uppercase tracking-wide text-sm transition-all duration-300 hover:bg-cyan-500/10 hover:border-cyan-300 hover:text-cyan-100 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] active:scale-95"
                >
                  Decline
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 font-bold uppercase tracking-wide text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] active:scale-95 hover:brightness-110"
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
