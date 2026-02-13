// FILE: FOLDERNEW/src/components/Navbar.tsx
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, Menu } from 'lucide-react'
import clsx from 'clsx'
import ThemeToggle from './ThemeToggle'

interface NavbarProps {
  sidebarCollapsed: boolean
  onMenuClick?: () => void
  isMobile: boolean
}

export default function Navbar({
  sidebarCollapsed,
  onMenuClick,
  isMobile,
}: NavbarProps) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false)
      }
    }
    if (profileOpen) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [profileOpen])

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={clsx(
        'fixed top-0 right-0 z-30 flex h-16 items-center gap-4 px-6',
        'backdrop-blur-xl border-b border-white/20',
        'bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark',
        sidebarCollapsed ? 'left-[88px]' : 'left-[280px]',
        isMobile && 'left-0',
      )}
    >
      {isMobile && (
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-2xl hover:bg-white/20 dark:hover:bg-black/20"
        >
          <Menu className="h-5 w-5" />
        </button>
      )}

      {!isMobile && (
        <Link
          to="/"
          className="font-bold text-xl text-slate-800 dark:text-white hidden sm:block"
        >
          SocietyHub
        </Link>
      )}

      <div className="flex-1 max-w-md">
        <div
          className={clsx(
            'flex items-center gap-2 rounded-2xl px-4 py-2.5',
            'bg-white/50 dark:bg-black/30 border border-white/20',
            'transition-all duration-300',
            searchFocused && 'ring-2 ring-neon-cyan/50 shadow-glow-cyan',
          )}
        >
          <Search className="h-5 w-5 text-slate-500 dark:text-slate-400" />
          <input
            type="search"
            placeholder="Search societies, events..."
            className="flex-1 bg-transparent text-slate-800 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          type="button"
          className={clsx(
            'relative flex h-12 w-12 items-center justify-center rounded-3xl',
            'backdrop-blur-xl border border-white/20',
            'bg-white/10 dark:bg-black/10',
            'hover:shadow-glow-cyan',
          )}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-neon-cyan animate-pulse-slow" />
        </motion.button>

        <ThemeToggle />

        <div className="relative" ref={profileRef}>
          <motion.button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className={clsx(
              'flex items-center gap-2 rounded-2xl pl-2 pr-3 py-2',
              'backdrop-blur-xl border border-white/20',
              'bg-white/10 dark:bg-black/10',
              'hover:shadow-soft',
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white font-semibold text-sm">
              U
            </div>
            <ChevronDown
              className={clsx(
                'h-4 w-4 text-slate-600 dark:text-slate-400 transition-transform',
                profileOpen && 'rotate-180',
              )}
            />
          </motion.button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute right-0 top-full mt-2 w-48 rounded-2xl backdrop-blur-xl border border-white/20 bg-white/90 dark:bg-slate-900/90 p-2 shadow-soft-dark"
              >
                <div className="px-3 py-2 border-b border-white/20">
                  <p className="font-medium text-slate-800 dark:text-white">
                    User Name
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    user@college.edu
                  </p>
                </div>
                <Link
                  to="/"
                  className="block rounded-xl px-3 py-2 text-sm hover:bg-white/20 dark:hover:bg-black/20"
                  onClick={() => setProfileOpen(false)}
                >
                  Profile
                </Link>
                <button
                  type="button"
                  className="w-full rounded-xl px-3 py-2 text-left text-sm text-red-500 hover:bg-red-500/10"
                  onClick={() => setProfileOpen(false)}
                >
                  Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  )
}
