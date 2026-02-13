// FILE: FOLDERNEW/src/components/BottomNav.tsx
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, Users, Calendar, Sparkles } from 'lucide-react'

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/societies', icon: Users, label: 'Societies' },
  { path: '/events', icon: Calendar, label: 'Events' },
  { path: '/ai', icon: Sparkles, label: 'AI' },
]

export default function BottomNav() {
  const location = useLocation()

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className={`
        fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around
        backdrop-blur-xl border-t border-white/20
        bg-white/10 dark:bg-black/10
        h-16 px-4 safe-area-pb
      `}
    >
      {navItems.map(({ path, icon: Icon, label }) => {
        const isActive = location.pathname === path
        return (
          <Link key={path} to={path} className="flex flex-1 justify-center">
            <motion.div
              className={`
                flex flex-col items-center gap-1 rounded-2xl px-4 py-2
                ${isActive
                  ? 'text-neon-cyan'
                  : 'text-slate-500 dark:text-slate-400'
                }
              `}
              whileTap={{ scale: 0.9 }}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-xs font-medium">{label}</span>
            </motion.div>
          </Link>
        )
      })}
    </motion.nav>
  )
}
