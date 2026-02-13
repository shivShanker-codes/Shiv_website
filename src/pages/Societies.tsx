// FILE: src/pages/Societies.tsx
import { motion } from 'framer-motion'
import SocietyCard from '@/components/SocietyCard'

const societies = [
  { id: 1, name: 'Coding Club', description: 'Learn programming, compete in hackathons, and build projects.', members: 156, category: 'Tech' },
  { id: 2, name: 'Drama Society', description: 'Theatre, improv, and performance arts for creative minds.', members: 89, category: 'Cultural' },
  { id: 3, name: 'Photography Club', description: 'Capture moments, learn composition, and host exhibitions.', members: 124, category: 'Creative' },
  { id: 4, name: 'Sports Council', description: 'Organize tournaments, cricket, football, and fitness events.', members: 234, category: 'Sports' },
  { id: 5, name: 'Music Society', description: 'Bands, vocals, classical and contemporary music.', members: 78, category: 'Cultural' },
  { id: 6, name: 'Robotics Club', description: 'Build robots, compete in national competitions.', members: 67, category: 'Tech' },
  { id: 7, name: 'Literary Society', description: 'Debates, creative writing, and book discussions.', members: 92, category: 'Academic' },
  { id: 8, name: 'Dance Crew', description: 'Hip-hop, classical, contemporary dance performances.', members: 112, category: 'Cultural' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function Societies() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Societies</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Explore and join college societies.</p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {societies.map((society, i) => (
          <motion.div key={society.id} variants={item}>
            <SocietyCard
              name={society.name}
              description={society.description}
              members={society.members}
              category={society.category}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
