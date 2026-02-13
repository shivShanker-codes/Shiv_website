// FILE: FOLDERNEW/src/components/StatCard.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import GlassCard from './GlassCard'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  suffix?: string
  color?: 'cyan' | 'purple'
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  suffix = '',
  color = 'cyan',
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 1500
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutExpo(progress)
      setDisplayValue(Math.floor(value * eased))

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }

    requestAnimationFrame(animate)
  }, [value])

  const glowClass =
    color === 'cyan' ? 'hover:shadow-glow-cyan' : 'hover:shadow-glow-purple'
  const accentClass = color === 'cyan' ? 'text-neon-cyan' : 'text-neon-purple'

  return (
    <GlassCard className={glowClass}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <motion.p
            className={`text-3xl font-bold ${accentClass}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {displayValue.toLocaleString()}
            {suffix}
          </motion.p>
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 dark:bg-black/20 ${accentClass}`}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </GlassCard>
  )
}
