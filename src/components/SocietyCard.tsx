// FILE: src/components/SocietyCard.tsx
import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Users } from 'lucide-react'

interface SocietyCardProps {
  name: string
  description: string
  members: number
  category: string
  image?: string
}

export default function SocietyCard({ name, description, members, category }: SocietyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 30 })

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
    setIsHovering(false)
  }

  const handleMouseEnter = () => setIsHovering(true)

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
      className="cursor-pointer"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.03, y: -8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="rounded-3xl backdrop-blur-xl border border-white/20 dark:border-white/10
          bg-white/10 dark:bg-black/10 overflow-hidden
          shadow-soft dark:shadow-soft-dark
          hover:shadow-glow-cyan hover:border-neon-cyan/30
          transition-shadow duration-300"
      >
        <div className="p-6" style={{ transform: 'translateZ(20px)' }}>
          <div className="flex items-start justify-between mb-4">
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-neon-cyan/20 text-neon-cyan">
              {category}
            </span>
            <div className="flex items-center gap-1 text-slate-500 text-sm">
              <Users className="h-4 w-4" />
              <span>{members}</span>
            </div>
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{description}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
