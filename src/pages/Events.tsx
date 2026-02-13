// FILE: src/pages/Events.tsx
import { motion } from 'framer-motion'
import EventCard from '@/components/EventCard'

const events = [
  { id: 1, title: 'Hackathon 2025', date: 'Feb 15, 9:00 AM', venue: 'Main Auditorium', capacity: 100, registered: 87, status: 'upcoming' as const, society: 'Coding Club' },
  { id: 2, title: 'Annual Fest - Day 1', date: 'Feb 14, 6:00 PM', venue: 'Central Ground', capacity: 500, registered: 500, status: 'live' as const, society: 'Cultural Council' },
  { id: 3, title: 'Cricket Finals', date: 'Feb 12, 3:00 PM', venue: 'Sports Complex', capacity: 200, registered: 200, status: 'ended' as const, society: 'Sports Council' },
  { id: 4, title: 'Photography Workshop', date: 'Feb 18, 2:00 PM', venue: 'Media Lab', capacity: 30, registered: 24, status: 'upcoming' as const, society: 'Photography Club' },
  { id: 5, title: 'Robotics Competition', date: 'Feb 20, 10:00 AM', venue: 'Tech Block', capacity: 50, registered: 45, status: 'upcoming' as const, society: 'Robotics Club' },
  { id: 6, title: 'Dance Battle', date: 'Feb 22, 5:00 PM', venue: 'Open Stage', capacity: 150, registered: 98, status: 'upcoming' as const, society: 'Dance Crew' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function Events() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Events</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Discover and register for upcoming events.</p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {events.map((event) => (
          <motion.div key={event.id} variants={item}>
            <EventCard
              title={event.title}
              date={event.date}
              venue={event.venue}
              capacity={event.capacity}
              registered={event.registered}
              status={event.status}
              society={event.society}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
