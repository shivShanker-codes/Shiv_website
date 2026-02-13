// FILE: FOLDERNEW/src/pages/Events.tsx
import { motion } from 'framer-motion'
import EventCard from '@/components/EventCard'

const events = [
  {
    id: 1,
    title: 'Tech Talk: AI in 2025',
    date: 'Feb 15, 4:00 PM',
    venue: 'Main Auditorium',
    society: 'Tech Society',
    capacity: 200,
    registered: 178,
    status: 'upcoming' as const,
  },
  {
    id: 2,
    title: 'Dance Workshop',
    date: 'Feb 16, 10:00 AM',
    venue: 'Dance Studio',
    society: 'Cultural Club',
    capacity: 50,
    registered: 50,
    status: 'sold-out' as const,
  },
  {
    id: 3,
    title: 'Coding Competition',
    date: 'Feb 18, 9:00 AM',
    venue: 'CS Lab',
    society: 'Tech Society',
    capacity: 80,
    registered: 62,
    status: 'upcoming' as const,
  },
  {
    id: 4,
    title: 'Photography Exhibition',
    date: 'Feb 14, 2:00 PM',
    venue: 'Art Gallery',
    society: 'Photography Club',
    capacity: 100,
    registered: 45,
    status: 'ongoing' as const,
  },
  {
    id: 5,
    title: 'Music Night',
    date: 'Feb 20, 6:00 PM',
    venue: 'Open Ground',
    society: 'Music Society',
    capacity: 300,
    registered: 234,
    status: 'upcoming' as const,
  },
  {
    id: 6,
    title: 'Literary Meet',
    date: 'Feb 22, 3:00 PM',
    venue: 'Library Hall',
    society: 'Literary Society',
    capacity: 60,
    registered: 28,
    status: 'upcoming' as const,
  },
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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Events
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Browse and register for upcoming society events.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {events.map((event) => (
          <motion.div key={event.id} variants={item}>
            <EventCard
              title={event.title}
              date={event.date}
              venue={event.venue}
              society={event.society}
              capacity={event.capacity}
              registered={event.registered}
              status={event.status}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
