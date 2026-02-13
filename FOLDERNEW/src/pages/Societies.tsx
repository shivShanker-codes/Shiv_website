// FILE: FOLDERNEW/src/pages/Societies.tsx
import { motion } from 'framer-motion'
import SocietyCard from '@/components/SocietyCard'

const societies = [
  {
    id: 1,
    name: 'Tech Society',
    description:
      'Explore cutting-edge technology, coding workshops, hackathons, and industry talks.',
    members: 342,
    category: 'Technology',
  },
  {
    id: 2,
    name: 'Cultural Club',
    description:
      'Celebrate diversity through dance, music, drama, and cultural festivals.',
    members: 256,
    category: 'Cultural',
  },
  {
    id: 3,
    name: 'Sports Association',
    description:
      'Competitive sports, fitness events, and intramural tournaments.',
    members: 189,
    category: 'Sports',
  },
  {
    id: 4,
    name: 'Literary Society',
    description:
      'Creative writing, poetry slams, debate, and book clubs.',
    members: 124,
    category: 'Literary',
  },
  {
    id: 5,
    name: 'Photography Club',
    description:
      'Capture moments through lenses, exhibitions, and photo walks.',
    members: 98,
    category: 'Arts',
  },
  {
    id: 6,
    name: 'Music Society',
    description:
      'Bands, orchestras, choir, and live performances throughout the year.',
    members: 167,
    category: 'Arts',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function Societies() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Societies
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Discover and join student societies across campus.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {societies.map((society) => (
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
