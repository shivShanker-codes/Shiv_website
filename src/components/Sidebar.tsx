// FILE: src/components/Sidebar.tsx
import { useSidebar } from '@/context/SidebarContext'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, Users, Calendar, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/societies', icon: Users, label: 'Societies' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/ai', icon: Sparkles, label: 'AI' },
]

export default function Sidebar() {
  const { collapsed, setCollapsed } = useSidebar()

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden lg:flex flex-col fixed left-0 top-0 h-screen z-40
          backdrop-blur-xl border-r border-white/20 dark:border-white/10
          bg-white/10 dark:bg-black/10"
        initial={false}
        animate={{ width: collapsed ? 80 : 256 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="flex flex-col h-full py-6">
          <div className={clsx('flex items-center px-6', collapsed ? 'justify-center' : 'justify-between')}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent"
              >
                SocietyHub
              </motion.span>
            )}
          </div>
          <nav className="mt-8 flex-1 px-4 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-4 rounded-3xl px-4 py-3 transition-all duration-200',
                    isActive
                      ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-white/10 dark:hover:bg-black/10 hover:text-neon-cyan',
                    collapsed && 'justify-center px-0'
                  )
                }
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>
            ))}
          </nav>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="mx-4 mt-4 flex items-center justify-center gap-2 rounded-3xl py-3
              text-slate-500 hover:text-neon-cyan hover:bg-white/10 dark:hover:bg-black/10
              transition-all duration-200"
          >
            {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            {!collapsed && <span className="text-sm">Collapse</span>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50
        backdrop-blur-xl border-t border-white/20 dark:border-white/10
        bg-white/10 dark:bg-black/10 safe-area-pb">
        <div className="flex items-center justify-around py-2 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex flex-col items-center gap-1 rounded-3xl px-6 py-2 transition-all duration-200',
                  isActive
                    ? 'text-neon-cyan'
                    : 'text-slate-500 dark:text-slate-400'
                )
              }
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  )
}
