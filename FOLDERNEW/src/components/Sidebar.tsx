// FILE: FOLDERNEW/src/components/Sidebar.tsx
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Calendar,
  Sparkles,
  ChevronLeft,
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/societies', icon: Users, label: 'Societies' },
  { path: '/events', icon: Calendar, label: 'Events' },
  { path: '/ai', icon: Sparkles, label: 'AI Recommendations' },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  isMobile: boolean
}

export default function Sidebar({ collapsed, onToggle, isMobile }: SidebarProps) {
  const location = useLocation()

  if (isMobile) return null

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 88 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={clsx(
        'fixed left-0 top-0 z-40 flex h-screen flex-col',
        'backdrop-blur-xl border-r border-white/20',
        'bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark',
      )}
    >
      <div className="flex h-16 items-center justify-between px-4">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-semibold text-lg text-slate-800 dark:text-white"
            >
              SocietyHub
            </motion.span>
          )}
        </AnimatePresence>
        <motion.button
          type="button"
          onClick={onToggle}
          className={clsx(
            'flex h-10 w-10 items-center justify-center rounded-2xl',
            'hover:bg-white/20 dark:hover:bg-black/20',
            'text-slate-600 dark:text-slate-400',
            collapsed && 'mx-auto',
          )}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft
            className={clsx('h-5 w-5 transition-transform', collapsed && 'rotate-180')}
          />
        </motion.button>
      </div>

      <nav className="flex flex-1 flex-col gap-2 p-4">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path
          return (
            <Link key={path} to={path}>
              <motion.div
                className={clsx(
                  'flex items-center gap-3 rounded-2xl px-4 py-3',
                  isActive
                    ? 'bg-neon-cyan/20 dark:bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-white/20 dark:hover:bg-black/20',
                )}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-medium"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          )
        })}
      </nav>
    </motion.aside>
  )
}
