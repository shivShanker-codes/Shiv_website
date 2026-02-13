// FILE: src/components/ThemeToggle.tsx
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import clsx from 'clsx'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      className={clsx(
        'relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-3xl',
        'backdrop-blur-xl border border-white/20 dark:border-white/10',
        'bg-white/10 dark:bg-black/10',
        'hover:shadow-glow-cyan hover:border-neon-cyan/50',
        'transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neon-cyan/50'
      )}
      aria-label="Toggle theme"
    >
      <div className="relative h-5 w-5">
        {/* Sun - rotates & sets when going to dark */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          animate={{
            rotate: isDark ? 90 : 0,
            y: isDark ? 24 : 0,
            opacity: isDark ? 0 : 1,
            scale: isDark ? 0.5 : 1,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <Sun className="h-5 w-5 text-amber-500" />
        </motion.div>
        {/* Moon - rises when going to dark */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          animate={{
            y: isDark ? 0 : -24,
            opacity: isDark ? 1 : 0,
            scale: isDark ? 1 : 0.5,
            rotate: isDark ? 0 : -90,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <Moon className="h-5 w-5 text-indigo-400 dark:text-slate-300" />
        </motion.div>
      </div>
    </button>
  )
}
