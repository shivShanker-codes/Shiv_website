// FILE: FOLDERNEW/src/components/ThemeToggle.tsx
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import clsx from 'clsx'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className={clsx(
        'relative flex h-12 w-12 items-center justify-center rounded-3xl',
        'backdrop-blur-xl border border-white/20',
        'bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark',
        'hover:shadow-glow-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50',
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div className="relative h-6 w-6 overflow-hidden">
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 90 : 0,
            opacity: isDark ? 0 : 1,
            y: isDark ? -24 : 0,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Sun className="h-6 w-6 text-amber-400" strokeWidth={2} />
        </motion.div>
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 0 : -90,
            opacity: isDark ? 1 : 0,
            y: isDark ? 0 : 24,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Moon className="h-6 w-6 text-neon-cyan" strokeWidth={2} />
        </motion.div>
      </div>
    </motion.button>
  )
}
