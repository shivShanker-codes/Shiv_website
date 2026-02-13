// FILE: src/components/EventCard.tsx
import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'

type EventStatus = 'upcoming' | 'live' | 'ended'

interface EventCardProps {
  title: string
  date: string
  venue: string
  capacity: number
  registered: number
  status: EventStatus
  society: string
}

const statusConfig: Record<EventStatus, { label: string; pulse: boolean; color: string }> = {
  upcoming: { label: 'Upcoming', pulse: false, color: 'bg-amber-500/20 text-amber-600 dark:text-amber-400' },
  live: { label: 'Live', pulse: true, color: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
  ended: { label: 'Ended', pulse: false, color: 'bg-slate-500/20 text-slate-600 dark:text-slate-400' },
}

export default function EventCard({ title, date, venue, capacity, registered, status, society }: EventCardProps) {
  const config = statusConfig[status]
  const fillPercent = Math.min((registered / capacity) * 100, 100)

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="rounded-3xl backdrop-blur-xl border border-white/20 dark:border-white/10
        bg-white/10 dark:bg-black/10 overflow-hidden
        shadow-soft dark:shadow-soft-dark
        hover:shadow-glow-purple hover:border-neon-purple/30
        transition-shadow duration-300 group cursor-pointer"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <span className="text-xs font-medium text-slate-500">{society}</span>
          <span
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${config.color} ${
              config.pulse ? 'animate-pulse-slow' : ''
            }`}
          >
            {config.pulse && (
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
            )}
            {config.label}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-neon-purple transition-colors">
          {title}
        </h3>

        <div className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-neon-purple" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-neon-purple" />
            <span>{venue}</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Capacity</span>
            <span className="font-medium text-neon-purple">{registered}/{capacity}</span>
          </div>
          <div className="h-2 rounded-full bg-white/20 dark:bg-black/20 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
              initial={{ width: 0 }}
              animate={{ width: `${fillPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
