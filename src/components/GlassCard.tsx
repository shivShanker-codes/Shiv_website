// FILE: src/components/GlassCard.tsx
import { motion } from 'framer-motion'
import clsx from 'clsx'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

export default function GlassCard({ children, className, hover = true, onClick }: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={clsx(
        'rounded-3xl backdrop-blur-xl border border-white/20 dark:border-white/10',
        'bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark',
        'p-6',
        hover && 'cursor-pointer',
        className
      )}
      whileHover={hover ? { scale: 1.03, y: -4, boxShadow: '0 0 30px rgba(0, 245, 255, 0.2), 0 0 60px rgba(168, 85, 247, 0.1)' } : undefined}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
