// FILE: src/components/StatCard.tsx
import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import GlassCard from './GlassCard'
import clsx from 'clsx'

interface StatCardProps {
  title: string
  value: number
  suffix?: string
  icon: React.ReactNode
  trend?: { value: number; positive: boolean }
  accent?: 'cyan' | 'purple'
}

export default function StatCard({ title, value, suffix = '', icon, trend, accent = 'cyan' }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const spring = useSpring(0, { stiffness: 75, damping: 15 })

  useEffect(() => {
    spring.set(value)
  }, [value, spring])

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplayValue(Math.round(latest))
    })
    return () => unsubscribe()
  }, [spring])

  return (
    <GlassCard hover={false}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start justify-between"
      >
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className={clsx(
            'mt-1 text-3xl font-bold',
            accent === 'cyan' && 'text-neon-cyan',
            accent === 'purple' && 'text-neon-purple'
          )}>
            {displayValue}{suffix}
          </p>
          {trend && (
            <p className={clsx(
              'mt-2 text-sm font-medium',
              trend.positive ? 'text-emerald-500' : 'text-rose-500'
            )}>
              {trend.positive ? '+' : ''}{trend.value}% from last month
            </p>
          )}
        </div>
        <div className={clsx(
          'rounded-3xl p-3',
          accent === 'cyan' && 'bg-neon-cyan/20 text-neon-cyan',
          accent === 'purple' && 'bg-neon-purple/20 text-neon-purple'
        )}>
          {icon}
        </div>
      </motion.div>
    </GlassCard>
  )
}
