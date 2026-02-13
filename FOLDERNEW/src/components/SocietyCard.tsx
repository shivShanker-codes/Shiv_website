// FILE: FOLDERNEW/src/components/SocietyCard.tsx
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Users } from 'lucide-react'

interface SocietyCardProps {
  name: string
  description: string
  members: number
  category: string
}

export default function SocietyCard({
  name,
  description,
  members,
  category,
}: SocietyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="rounded-3xl backdrop-blur-xl border border-white/20 bg-white/10 dark:bg-black/10 p-6 cursor-pointer"
      whileHover={{ scale: 1.03, y: -8, boxShadow: '0 0 40px rgba(0, 245, 255, 0.3)' }}
      transition={{ duration: 0.2 }}
    >
      <div style={{ transform: 'translateZ(20px)' }} className="relative">
        <span className="inline-block rounded-xl bg-neon-cyan/20 dark:bg-neon-cyan/10 px-3 py-1 text-xs font-medium text-neon-cyan">
          {category}
        </span>
        <h3 className="mt-4 text-xl font-bold text-slate-800 dark:text-white">
          {name}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
          {description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Users className="h-4 w-4" />
          <span className="text-sm font-medium">{members} members</span>
        </div>
      </div>
    </motion.div>
  )
}
