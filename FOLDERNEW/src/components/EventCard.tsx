// FILE: FOLDERNEW/src/components/EventCard.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Users } from 'lucide-react'
import clsx from 'clsx'

interface EventCardProps {
  title: string
  date: string
  venue: string
  society: string
  capacity: number
  registered: number
  status: 'upcoming' | 'ongoing' | 'sold-out'
}

export default function EventCard({
  title,
  date,
  venue,
  society,
  capacity,
  registered,
  status,
}: EventCardProps) {
  const [barWidth, setBarWidth] = useState(0)
  const percent = Math.min((registered / capacity) * 100, 100)

  useEffect(() => {
    const timer = setTimeout(() => setBarWidth(percent), 100)
    return () => clearTimeout(timer)
  }, [percent])

  const statusConfig = {
    upcoming: {
      label: 'Upcoming',
      className:
        'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 animate-pulse-slow',
    },
    ongoing: {
      label: 'Live',
      className: 'bg-green-500/20 text-green-400 border-green-500/40 animate-pulse',
    },
    'sold-out': {
      label: 'Sold Out',
      className: 'bg-red-500/20 text-red-400 border-red-500/40',
    },
  }

  const config = statusConfig[status]

  return (
    <motion.div
      className={clsx(
        'rounded-3xl backdrop-blur-xl border p-6',
        'bg-white/10 dark:bg-black/10 border-white/20',
        'hover:border-neon-cyan/40 hover:shadow-glow-cyan',
        'transition-all duration-300 cursor-pointer',
      )}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {society}
          </span>
          <h3 className="mt-2 text-lg font-bold text-slate-800 dark:text-white truncate">
            {title}
          </h3>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <Calendar className="h-4 w-4 shrink-0 text-neon-cyan" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <MapPin className="h-4 w-4 shrink-0 text-neon-purple" />
              <span className="truncate">{venue}</span>
            </div>
          </div>
        </div>
        <motion.span
          className={clsx(
            'shrink-0 rounded-xl border px-3 py-1 text-xs font-semibold',
            config.className,
          )}
        >
          {config.label}
        </motion.span>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Users className="h-4 w-4" />
            Capacity
          </span>
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {registered}/{capacity}
          </span>
        </div>
        <div className="h-2 rounded-full bg-white/20 dark:bg-black/20 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
            initial={{ width: 0 }}
            animate={{ width: `${barWidth}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
